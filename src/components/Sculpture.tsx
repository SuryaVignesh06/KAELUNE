import { useEffect, useRef } from 'react';
import { Camera, Mesh, Path, Program, Renderer, Tube, Vec3 } from 'ogl';

// Three continuous curves for the rotating objects in the viewfinder.
function sample(t: number, shape: number) {
  const { sin, cos } = Math;
  if (shape === 0) return new Vec3(sin(t) + 2 * sin(2*t), cos(t) - 2 * cos(2*t), -sin(3*t));
  if (shape === 1) return new Vec3(2.35 * cos(t), 2.35 * sin(t), 1.35 * cos(4*t));
  return new Vec3(2.6 * cos(t), 1.55 * sin(2*t), 1.55 * sin(t));
}

function makePath(index: number) {
  const path = new Path();
  const dt = Math.PI / 24;
  path.moveTo(sample(0, index));
  for (let i = 1; i <= 48; i++) {
    const t = i * dt;
    // Interpolate the samples with smooth tangents to avoid faceted reflections.
    const start = sample(t - dt, index);
    const end = sample(t, index);
    const a = start.clone().add(end.clone().sub(sample(t - 2 * dt, index)).scale(1 / 6));
    const b = end.clone().sub(sample(t + dt, index).sub(start).scale(1 / 6));
    path.bezierCurveTo(a, b, end);
  }
  return path;
}

const vertex = `
  attribute vec3 position, normal;
  uniform mat4 modelViewMatrix, projectionMatrix;
  uniform mat3 normalMatrix;
  varying vec3 vNormal;
  varying float depth;
  void main() {
    vec4 p = modelViewMatrix * vec4(position, 1.);
    depth = p.z + 10.;
    vNormal = normalMatrix * normal;
    gl_Position = projectionMatrix * p;
  }
`;

// Soft studio reflections and a bright rim on satin silver.
const fragment = `
  precision highp float;
  varying vec3 vNormal;
  varying float depth;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 r = reflect(vec3(0.,0.,-1.), n);
    float key = dot(n, normalize(vec3(-.5,.9,.7)));
    float shine = smoothstep(.35,.95, r.y) * .28 + smoothstep(.85,.98, -r.x) * .32;
    float fill = .19 * smoothstep(.4, .92, -r.y);
    float rim = .45 * pow(1. - abs(n.z), 3.);
    float light = (.56 + .35 * key + fill + shine + rim) * (.87 + depth * .072);
    gl_FragColor = vec4(vec3(.99,.99,1.) * light, 1.);
  }
`;

export function Sculpture({ index }: { index: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !canvas.getContext('webgl2', { antialias: true, alpha: false })) return;
    const renderer = new Renderer({ canvas, antialias: true, width: 480, height: 480 });
    const { gl } = renderer;
    gl.clearColor(.07, .07, .07, 1);
    const camera = new Camera(gl, { left: -4.55, right: 4.55, top: 4.55, bottom: -4.55 });
    camera.position.z = 10;
    const geometry = new Tube(gl, {
      path: makePath(index), radius: [0.72, 0.62, 0.94][index],
      tubularSegments: 288, radialSegments: 48, closed: true,
    });
    const program = new Program(gl, { vertex, fragment, cullFace: null });
    const mesh = new Mesh(gl, { geometry, program });
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;
    let t = 0;
    let last = 0;
    const draw = (now: number) => {
      if (now - last >= 32 || last === 0) {
        t += Math.min(now - last, 50) / 1000;
        last = now;
        mesh.rotation.set(.3 * Math.cos(.55*t), .45 * Math.sin(.7*t), t * .24 + .32);
        renderer.render({ scene: mesh, camera });
      }
      if (visible && !motion.matches) frame = requestAnimationFrame(draw);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (visible) draw(performance.now());
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(canvas);
    motion.addEventListener('change', update);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', update);
      cancelAnimationFrame(frame);
      geometry.remove();
      program.remove();
    };
  }, [index]);

  return (
    <>
      <svg className="fallback-knot" viewBox="0 0 100 100" fill="none" stroke="#ddd" strokeWidth="13">
        {[0,120,240].map((angle) => <ellipse key={angle} cx="50" cy="39" rx="17" ry="26" transform={`rotate(${angle} 50 50)`} />)}
      </svg>
      <canvas ref={ref} />
    </>
  );
}

