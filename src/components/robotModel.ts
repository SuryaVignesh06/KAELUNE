import { Geometry, Mesh, Program, Transform, type OGLRenderingContext } from 'ogl';

// A rounded rectangular extrusion with independent corner and edge radii.
// The same profile builds the housing, display, shoulders and machined rings.
function casing(gl: OGLRenderingContext, width: number, height: number, depth: number, radius: number, bevel: number) {
  const positions: number[] = [], normals: number[] = [], indices: number[] = [];
  const arc = 18, steps = 7, ring = 4 * (arc + 1);
  for (let layer = 0; layer <= steps * 2 + 1; layer++) {
    const back = layer <= steps;
    const slope = ((back ? layer - steps : layer - steps - 1) / steps) * Math.PI / 2;
    const side = Math.cos(slope);
    const r = radius - bevel * (1 - side);
    const z = (back ? -1 : 1) * (depth / 2 - bevel) + bevel * Math.sin(slope);
    for (let i = 0; i < ring; i++) {
      const corner = Math.floor(i / (arc + 1));
      const a = (corner + (i % (arc + 1)) / arc) * Math.PI / 2;
      const x = (corner === 1 || corner === 2 ? -1 : 1) * (width / 2 - radius);
      const y = (corner >= 2 ? -1 : 1) * (height / 2 - radius);
      positions.push(x + r * Math.cos(a), y + r * Math.sin(a), z);
      normals.push(side * Math.cos(a), side * Math.sin(a), Math.sin(slope));
      if (layer) {
        const p = layer * ring + i, q = layer * ring + (i + 1) % ring;
        indices.push(p - ring, q - ring, p, p, q - ring, q);
      }
    }
  }
  const front = (2 * steps + 1) * ring;
  for (let i = 1; i < ring - 1; i++) {
    indices.push(0, i + 1, i, front, front + i, front + i + 1);
  }
  return new Geometry(gl, {
    position: { size: 3, data: new Float32Array(positions) },
    normal: { size: 3, data: new Float32Array(normals) },
    index: { data: new Uint16Array(indices) },
  });
}

const vertex = `
  attribute vec3 normal, position;
  uniform mat4 modelViewMatrix, projectionMatrix, modelMatrix;
  uniform mat3 normalMatrix;
  varying vec3 n, p, world;
  void main(){
    p = position;
    n = normalMatrix * normal;
    world = (modelMatrix * vec4(p, 1.)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }
`;

const fragment = `
  precision highp float;
  varying vec3 n, p, world;
  uniform float material;
  uniform vec4 expression; // eye position, eyelid opening, smile
  float band(float d, float width) { return exp(-d*d / width); }
  void main(){
    vec3 N = normalize(n);
    vec3 R = reflect(vec3(0., 0., -1.), N);
    float rim = pow(1. - max(0., N.z), 3.);
    float key = dot(N, normalize(vec3(-.5,.85,.7)));
    float shine = band(R.y-.78,.027) * .4 + band(R.x+.85,.012) * .22 + band(R.x-.93,.018)*.3;
    float ambient = .755 + .18 * key + .06 * N.y;
    vec3 c = vec3(1.,.985,.984) * ambient + shine * .36 + rim * .08;
    if(material == 1.) {
      c = vec3(1., .37 + .09 * key, .018) * (.96 + key * .1) + vec3(.28,.45,.22) * shine + rim * .22;
      c += vec3(.08,.034,.01) * smoothstep(-.75,.65,p.y);
    } else if(material == 2.) {
      c = vec3(.97,.965,1.) * (.46 + .33*sin(R.x*9.+R.y*6.) + .22*R.y + shine + rim*.5);
    } else if(material == 3.) {
      c = vec3(.07,.062,.075) + shine * .32 + rim * .13;
    } else if(material == 4.) {
      vec2 uv = p.xy;
      float dots = 1. - smoothstep(.07,.19,length(fract(uv*23.)-.5));
      c = vec3(.046,.041,.057) + dots*.052 + rim*.16;
      c += .045*band(uv.y-.43,.17);
      // Reflections travel across the glass when the head turns.
      float reflection = uv.y - .22 * uv.x - .21 * R.x + R.y*.22;
      c += (.09 + .22*band(reflection-.58,.002))*smoothstep(.54,.57,reflection)
           * (1.-smoothstep(-.57,.35,uv.x));
      vec2 eye = uv - expression.xy;
      eye.x = abs(eye.x) - .36;
      eye.y += expression.w * (4. * eye.x * eye.x - .015);
      float d = length(vec2(max(abs(eye.x)-.069,0.), eye.y)) - .057 * expression.z;
      c += vec3(1.,.99,.95) * ((1.-smoothstep(-.006,.006,d)) + .37*exp(-max(0.,d)*16.));
    }
    if(world.y < -.66) {
      // Contact shadow under the head and around the collar.
      float shadow = smoothstep(-1.44,-.58,world.y) * band(world.x,1.14);
      c *= 1. - .35 * shadow;
    }
    gl_FragColor = vec4(c,1.);
  }
`;

export function buildRobot(gl: OGLRenderingContext, headOnly: boolean) {
  const root = new Transform();
  const head = new Transform();
  head.setParent(root);
  head.position.y = headOnly ? 0 : .44;
  const expression = new Float32Array([0,0,1,0]);
  const programs = [0,1,2,3,4].map(material => new Program(gl, {
    vertex, fragment, uniforms: { material: { value: material }, expression: { value: expression } },
  }));
  const [white, orange, steel, black, glass] = programs;
  const parts = new Map<string, Geometry>();

  function add(parent: Transform, program: Program, size: [number,number,number,number,number], x: number, y: number, z: number) {
    const key = size.join(',');
    const geometry = parts.get(key) ?? casing(gl, ...size);
    parts.set(key, geometry);
    const part = new Mesh(gl, {geometry, program});
    part.setParent(parent);
    part.position.set(x,y,z);
    return part;
  }

  add(head, white, [2.64,2.11,1.52,.52,.31], 0,0,0);
  add(head, steel, [2.65,2.12,.04,.52,.012], 0,0,-.29);
  add(head, white, [2.658,2.128,.48,.52,.026], 0,0,-.02);
  add(head, white, [2.64,2.11,.53,.51,.17], 0,0,.42);
  add(head, steel, [2.58,2.05,.24,.46,.075], 0,0,.64);
  add(head, orange, [2.56,2.03,.27,.46,.116], 0,0,.706);
  add(head, steel, [2.14,1.61,.13,.33,.057], 0,0,.806);
  add(head, black, [2.066,1.536,.095,.298,.042], 0,0,.84);
  add(head, glass, [2.025,1.495,.11,.28,.053], 0,0,.843);

  for (const side of [-1,1]) {
    const ear = (mat: Program, diameter: number, length: number, x: number, edge: number) => {
      add(head,mat,[diameter,diameter,length,diameter/2,edge],x*side,0,0).rotation.y = side*Math.PI/2;
    };
    ear(black, .9, .085, 1.33, .03);
    ear(steel, .91, .12, 1.38, .04);
    ear(white, .89, .16, 1.43, .066);
    ear(orange, .68, .09, 1.49, .042);
    ear(steel, .52, .06, 1.515, .026);
    ear(white, .48, .09, 1.54, .044);
    for (let i=0; i<3; i++) {
      add(head,black,[.265,.034,.016,.017,.006],side*1.332,-.57-i*.072,.026).rotation.y = side*Math.PI/2;
    }
    if (!headOnly) {
      add(root,steel,[.55,1.13,1.18,.26,.23],side*1.14,-1.65,0);
      add(root,white,[.72,1.32,1.23,.36,.33],side*1.29,-1.66,0).rotation.z = side*.19;
      add(root,orange,[.22,1.08,1.18,.105,.08],side*1.07,-1.67,0);
    }
  }
  if (!headOnly) {
    add(root,white,[2.23,1.5,1.57,.58,.49],0,-1.68,0);
    const collar = (mat: Program, d: number, h: number, y: number) => {
      add(root,mat,[d,d,h,d/2,.025],0,y,0).rotation.x = -Math.PI/2;
    };
    collar(steel,.72,.81,-.72);
    collar(black,.74,.05,-.724);
    collar(steel,.79,.078,-.772);
    collar(orange,.97,.132,-.852);
    collar(black,1.22,.12,-.947);
  }

  return { root, head, expression, dispose() {
    parts.forEach(geometry => geometry.remove());
    programs.forEach(program => program.remove());
  }};
}
