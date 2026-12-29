// Logical carriage dimensions. Render each unit as three pixels so the scenery
// can move in fine increments without blurring the painted details.
export const SCALE = 3;
export const W = 480, H = 270;
type Brush = CanvasRenderingContext2D;
type Paint = string | CanvasGradient;

function tools(g: Brush) {
  function wash(y: number, end: number, ...colors: string[]) {
    const ramp = g.createLinearGradient(0, y, 0, end);
    colors.forEach((color, i) => ramp.addColorStop(i / (colors.length - 1), color));
    return ramp;
  }
  function rect(x: number, y: number, w: number, h: number, color: Paint, r = 0) {
    g.fillStyle = color;
    if (!r) return g.fillRect(x, y, w, h);
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  }
  function oval(x: number, y: number, rx: number, ry: number, color: Paint) {
    g.fillStyle = color;
    g.beginPath();
    g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    g.fill();
  }
  function path(d: string, color: Paint, width = 0) {
    const shape = new Path2D(d);
    if (width) {
      g.strokeStyle = color;
      g.lineWidth = width;
      g.stroke(shape);
    } else {
      g.fillStyle = color;
      g.fill(shape);
    }
  }
  return { wash, rect, oval, path };
}

// Cache each depth plane once. Only the offsets, straps and commuters animate.
function layer(height: number, draw: (g: Brush) => void) {
  const surface = document.createElement('canvas');
  surface.width = W * SCALE;
  surface.height = height * SCALE;
  const g = surface.getContext('2d')!;
  g.scale(SCALE, SCALE);
  draw(g);
  return surface;
}

function landscape() {
  // Seed the small marks so the view stays consistent on every page.
  let seed = 278;
  const rand = () => ((seed = seed * 16807 % 2147483647) / 2147483647);
  const clouds = layer(96, g => {
    const { rect, oval, wash } = tools(g);
    rect(0, 0, W, 96, wash(0, 96, '#529cdc', '#8acafa', '#d2ecf7', '#fff5d2'));
    for (const [x, y, size] of [[28, 73, 22], [118, 67, 36], [209, 75, 12], [312, 62, 25], [430, 77, 39]]) {
      for (let i = -22; i <= 22; i++) {
        const dx = size * i / 14;
        const r = size * (.12 + .38 * rand()) * (1 - Math.abs(i) / 29);
        const cy = y - size * Math.exp(-((dx / size) ** 2)) * .76 + rand() * 5;
        for (const sx of [x + dx, x + dx - W, x + dx + W]) {
          if (sx + r < 0 || sx - r > W) continue;
          oval(sx, cy - 1, r, r, '#fffeee');
          oval(sx - .8, cy + 1, r, r, wash(cy - r, cy + r, '#fffef3', '#edf7ff', '#badbf4'));
          oval(sx, y, r * 1.9, 3, '#f8ffff75');
        }
      }
    }
    for (let i = 0; i < 75; i++) rect(rand()*W, rand()*79, rand()*18, .35, '#ffffff65');
  });

  const hills = [0, 1, 2].map(j => layer(86, g => {
    const { rect, wash } = tools(g);
    const colors = [
      ['#6c9cbb', '#c2e0e3'], ['#4e8592', '#92bf9a'], ['#3d7161', '#9bb850']
    ][j];
    const paint = wash(0, 47, ...colors);
    for (let i = 0; i < W * SCALE; i++) {
      const a = Math.PI * 2 * i / (W * SCALE) + 1.7 * j;
      const ridge = 15 + 7*Math.sin(3*a) + 4*Math.sin(7*a) + Math.cos(22*a) + rand() * (j + 1);
      const x = i / SCALE;
      rect(x, ridge, 1/SCALE, 86 - ridge, paint);
      rect(x, ridge, 1/SCALE, 1 + rand() * 2, ['#c9e1e858','#9ec4ab80','#c8dd7580'][j]);
      for (let k = 0; k < 4; k++) {
        const y = ridge + k*5 + rand()*6;
        rect(x, y, rand()*2, rand()*1.3, k%2 ? '#12473d28' : '#fdffc529');
      }
    }
  }));

  const valley = layer(82, g => {
    const { rect, wash, path } = tools(g);
    for (let i = 0; i < 100; i++) {
      const x = rand() * (W-10) + 1, y = rand()*11+2, w = rand()*6+3;
      rect(x, y, w, 7, '#f4e6bd');
      rect(x, y, w/3, 7, '#87a594');
      rect(x-.5, y-1, w+1, 1.5, i%3 ? '#507888' : '#b46443');
      rect(x+w*.68, y+1, 1, 2, '#5c847f');
    }
    rect(0, 14, W, 68, wash(14, 72, '#a0bf50', '#eedf69', '#71983b'));
    for (let row = 0; row < 6; row++) {
      const y = 14 + row * 7;
      rect(0, y, W, 1, '#789b38');
      for (let x = -20; x < W; x += 64) {
        const offset = x + row * 3;
        path(`M${offset} ${y+1}h58l-12 5h-58Z`, row%2 ? '#c2d651' : '#f1ec86');
      }
    }
  });

  const hedge = layer(105, g => {
    const { rect, oval, wash, path } = tools(g);
    for (const [x, h] of [[45,48], [79,24], [177,30], [312,42], [418,23]]) {
      rect(x-2, 76-h, 4, h, '#354432');
      for (let j = 0; j < 42; j++) {
        const dx = (rand()-.5) * h * 1.5;
        const y = 81-h + (dx*dx)/h + (rand()-.5)*h*.66;
        const radius = rand()*7 + 5;
        oval(x+dx, y, radius, radius, wash(y-radius, y+radius, '#97bb4c','#3c753c','#205040'));
        for (let k = 0; k < 36; k++) {
          const offset = (rand()-.5)*radius*2;
          const top = y - Math.sqrt(radius**2 - offset**2);
          rect(x+dx+offset, top+rand()*6-1, rand()*2, rand()*1.5, rand()>.45 ? '#ccdf6a9c' : '#36743f93');
        }
      }
    }
    rect(0, 67, W, 38, wash(67, 98, '#aecf49', '#6b972d', '#3a672b'));
    for (let i = 0; i < 4200; i++) {
      const x = rand()*W, y = 68 + rand()*32;
      path(`M${x} ${y}l${rand()*5-2} ${-rand()*8}l.7 7Z`, ['#dcf47b99','#46763994','#a3c238c4'][i%3]);
      if (i%21 === 0) rect(x, y, 1.35, 1, i%2 ? '#fff4b1' : '#ffb085');
    }
  });
  return [
    { image:clouds, y:22, speed:1.2 },
    ...hills.map((image, j) => ({ image, y:76+j*17, speed:[3,6,11][j] })),
    { image:valley, y:131, speed:19 },
    { image:hedge, y:104, speed:68 },
  ];
}

function carriage(g: Brush) {
  const { rect, path, wash, oval } = tools(g);
  const metal = wash(0, 223, '#142c2e','#63704b','#344a3e','#82925a','#465839');
  rect(0, 0, W, 224, metal);
  for (const [x, w] of [[-101, 184], [97, 286], [397, 184]]) {
    rect(x-2, 22, w+4, 184, '#213329', 21);
    rect(x-1, 23, w+2, 183, wash(23,206,'#97a36b','#d9cc89','#fff4b2'), 20);
    rect(x, 24, w, 181, '#101f27', 19);
    rect(x+2, 26, w-4, 177, '#50615b', 18);
    rect(x+3, 27, w-6, 175, '#213239', 17);
    g.save();
    g.globalCompositeOperation = 'destination-out';
    rect(x+4, 28, w-8, 172, '#000', 16);
    g.restore();
    g.save();
    g.beginPath();
    g.roundRect(x+4, 28, w-8, 172, 16);
    g.clip();
    path(`M${x+62} 28h22l-100 180h-22Z M${x+91} 28h5l-100 180h-5Z`, '#ffffed19');
    rect(x, 28, w, 20, wash(28, 48, '#132e4738','#ffffff00'));
    if (x !== 97) rect(x, 102, w, 3, wash(102,105,'#efedb0','#526356','#16242c'));
    g.restore();
  }
  const chrome = wash(0,8,'#172730','#839990','#d2d3a6','#253936','#0e2027');
  rect(0, 0, W, 8, chrome);
  for (const x of [90, 390]) {
    rect(x-1, 8, .8, 211, '#1c3529');
    rect(x, 8, .5, 211, '#d5e79b91');
    for (const y of [16, 47, 173, 210]) {
      oval(x-4, y, 1.1, 1.1, '#132922');
      oval(x-4, y-.4, .65, .65, '#d8d997');
    }
  }
  for (const x of [124, 273]) {
    rect(x, 9, 83, 12, '#192c2f', 1.5);
    rect(x+1, 10, 81, 10, '#a6b394', 1);
    rect(x+6, 14.5, 70, .7, '#455a52');
    for (let i = 0; i < 11; i++) {
      oval(x+6+i*7, 14.8, 1.15, 1.15, i === 3 ? '#de7650' : '#334a45');
      rect(x+4+i*7, i%2 ? 11.8 : 17.4, i%3+2, .65, '#4a6555');
    }
  }
  rect(0, 218, W, 8, wash(218,226,'#1f2f32','#606b54','#172429','#0b1920'));
  rect(0, 226, W, 44, wash(226,270,'#142329','#455453','#243239'));
  path('M121 226H356L401 270H79Z', wash(226,270,'#b6ae74','#fff8c1','#9a9162'));
  for (let i = 0; i < 8; i++) rect(0, 226+i*5+i*i*.22, W, .45, '#16272e54');
  for (let x = -6; x <= 6; x++) path(`M${240+x*30} 226l${x*12} 44`, '#0a141f50', .4);
  for (const right of [false,true]) {
    g.save();
    if (right) { g.translate(W, 0); g.scale(-1, 1); }
    oval(49, 235, 78, 10, '#0a1725a3');
    rect(0, 184, 72, 49, '#111e26');
    rect(0, 197, 67, 30, wash(197,227,'#1a302d','#425341'));
    for (let x = 2; x < 66; x += 4) rect(x, 202, 1.5, 18, '#0e1a22');
    rect(-10, 111, 45, 72, '#152c29', 7);
    rect(-11, 112, 45, 68, wash(112,180,'#b8c574','#5b8352','#245344','#142c31'), 7);
    rect(-10, 171, 90, 24, '#192d2d', 9);
    rect(-10, 170, 89, 21, wash(170,191,'#b4c76d','#689552','#335838','#19302b'), 9);
    rect(0, 183, 77, .65, '#b1c078');
    for (let i = 0; i < 90; i++) rect(i*37%74, 175+i*17%13, 1.4, .6, '#e4e89733');
    g.restore();
  }
}

// Draw in profile, with separate pivots for the neck, wrists and ankles.
function passenger(g: Brush, right: boolean, t: number) {
  const { rect, path, wash, oval } = tools(g);
  g.save();
  if (right) { g.translate(W, 0); g.scale(-1,1); }
  const time = right ? t*.89 + 1.5 : t;
  const skin = right ? '#e9a378' : '#f0b685';
  const shade = right ? '#ae5e4b' : '#bc7656';
  const hair = right ? '#382332' : '#16202d';
  const light = right ? '#ffbf70' : '#86c1bd';
  const shirt = right ? '#d56a42' : '#418498';
  const dark = right ? '#8b3b37' : '#24536c';
  const pulse = Math.sin(time*1.8);
  const typing = time%6 < 4.4;

  for (const far of [true,false]) {
    g.save();
    if (far) g.translate(14, -6);
    const toe = far ? 0 : 1.4*Math.sin(time*2.4);
    oval(89, 237, 25, 3, '#0d1b2b91');
    rect(76, 208, 13, 19, shade);
    g.save();
    g.translate(81, 226);
    g.rotate(toe*.037);
    path('M-7 -5 Q0 -2 7 -6 L22 3 Q32 5 30 11 L-10 11Z', '#f9edce');
    path('M-9 1L-1 5L8 2L19 7H-9Z', '#bbbcab');
    path('M-10 8H30V11H-10Z', '#484e54');
    path('M8 -3l-4 3m8-1L9 2m7-1l-3 3', '#756a60', .9);
    g.restore();
    path('M24 153Q17 178 38 179L70 177L74 216L91 214L92 165Q91 153 80 153Z',
      far ? '#192336' : wash(153,218,'#52617a','#2a3c58','#18273c','#425474'));
    path('M34 164L76 172L84 207L84 173L90 168L81 170L68 165L75 170Z', '#131f3466');
    path('M73 215l20 -2l-.5 -5l-20 2Z', '#71808b');
    path('M89 158Q92 160 91 168L90 209', '#d7cd9a', .9);
    g.restore();
  }
  // Seated torso and collar, with folds at the waist and shoulder.
  path('M41 89L59 90L55 106L63 114L38 119Z', shade);
  path('M22 160Q19 136 27 117Q30 104 41 101L56 107Q66 119 66 134L64 148L68 157Q44 161 22 160Z',
    wash(100,161, light, shirt, dark));
  path('M21 159L33 151L24 152L35 131L51 140L60 146L46 147L60 157Z', dark);
  path('M35 106L40 100L56 105L62 116L51 109L47 114Z', light);
  path('M39 100L52 107L47 110L35 105Z', shirt);
  path('M57 107Q69 120 66 138', '#ffe7a6', 1);
  // Profile and hair turn together as the passenger looks down at the screen.
  g.save();
  g.translate(47, 99 + pulse*.5);
  g.rotate(.13 + .035*pulse + (typing ? .04 : -.025));
  g.translate(-47,-99);
  if (right) {
    path('M37 70Q17 57 13 84T5 115Q18 113 21 96L20 111Q33 92 24 80L33 79Z', hair);
    path('M14 91Q13 60 32 71', '#875247', 1.4);
    rect(23,69,6,11,'#e79653',2);
  }
  path('M41 89Q33 63 59 63Q71 63 71 78L70 84L75 91L71 92L70 95L69 97Q69 105 64 104L52 100L43 94Z',
    wash(66,104, shade, skin, skin, '#ffda9c'));
  path('M43 87L57 93L59 99L67 104L52 100L44 95Z', '#a557433f');
  path('M70 78L70 84L75 91L71 92M69 97Q69 105 64 104', '#ffe2a0', 1);
  path('M65 95Q67 96 70 95', '#80433c', .8);
  path('M60 80Q64 78 68 81L64 80L60 82Z', hair);
  path('M61 85Q64 83 68 85', '#40272d', 1);
  if (time%4.1 > .16) {
    oval(65.5, 86, 1.45, 2.1, hair);
    oval(66, 85.5, .45, .45, '#fff6ba');
  }
  path(right
    ? 'M41 100Q20 93 28 71Q34 54 55 58Q70 58 74 77Q59 73 54 68Q56 77 51 87L49 94L47 89Z'
    : 'M40 101Q30 99 30 90L26 93L28 84L23 86L27 74L22 76Q25 62 39 60L36 56L47 58L54 53L53 56Q78 54 75 71L71 68L73 77L64 73L58 77L53 75L51 89L47 85L45 96Z', hair);
  path('M31 75Q39 54 64 62Q48 59 39 73L42 65Z', right ? '#644047' : '#344156');
  path('M43 59Q65 52 73 67L64 61L69 66L57 60Z', '#fbc78b99');
  oval(47,89,4.2,5.5, skin);
  path('M44 89Q46 85 49 90L47 92', shade, 1.1);
  if (right) {
    oval(47,94,1.5,1.7,'#fff7b1');
    path('M53 70Q58 79 54 90', hair, .7);
  } else {
    path('M49 85L60 84L72 83L71 89Q63 93 61 89L60 84', '#22303b', 1.2);
    path('M69 84l-4 6', '#ffffff8a', .8);
    path('M55 98Q61 102 68 101Q69 106 63 105Z', '#644740');
  }
  g.restore();

  rect(50,155,59,3,'#243545',1);
  rect(50,155,57,1.7,'#b4cfce',1);
  for (let i = 0; i < 13; i++) rect(58+i*3.5,154,2.8,.9,'#203442');
  path('M106 157L118 119Q119 116 123 118L111 157Z', '#253b4e');
  path('M106 155L118 118L119 118L108 155Z', '#ddfff1');
  path('M122 119L111 155', '#f6d797', .75);
  for (const far of [true,false]) {
    const x = far ? 52 : 33;
    const dx = far ? 11 : 0;
    path(`M${x} 128l12 14l${31-x+dx+34} 3l-2 7l-39 1q-8 -1 -8 -10Z`, far ? shade : skin);
    g.save();
    g.translate(74+dx, 146);
    g.rotate(typing ? Math.sin(time*17+(far?0:Math.PI))*.135 : -.17);
    path('M-4 0Q2 -2 9 1L15 6Q15 8 12 7L8 5L10 8L5 7L0 6L-4 6Z', far ? '#d88b60' : skin);
    path('M0 0Q5 -1 9 1L15 6', '#ffe4a3', .8);
    g.restore();
    path(`M${x-3} 116q6 -10 14 0l8 22l-20 5l-2 -13Z`, far ? dark : shirt);
    path(`M${x-2} 139l20 -5l1 6l-20 5Z`, light);
    path(`M${x-3} 117l4 12l10 4l-12 -1Z`, dark);
  }
  path('M66 144L65 152', '#213842', 3.5);
  rect(64,145,4,3,'#91bcb2',.75);
  g.restore();
}

export function makeTrainScene(g: Brush) {
  const layers = landscape();
  const cabin = layer(H, carriage);
  g.imageSmoothingEnabled = false;
  return (t: number) => {
    for (const {image, y, speed} of layers) {
      const offset = Math.round(t * speed * SCALE) % image.width;
      g.drawImage(image, -offset, y * SCALE);
      if (offset) g.drawImage(image, image.width - offset, y * SCALE);
    }
    g.drawImage(cabin, 0, 0);
    g.save();
    g.scale(SCALE, SCALE);
    for (const x of [29, 90, 390, 451]) {
      g.save();
      g.translate(x, 0);
      g.rotate(.055*Math.sin(t*2 + x/60));
      g.lineJoin = 'round';
      for (const [color, width] of [['#0b1d26', 3.6], ['#8c9986', 2], ['#2a423d', 1]] as const) {
        const { path } = tools(g);
        path('M0 0V27L-6 37Q-7 40 -4 40H4Q7 40 6 37L0 27', color, width);
      }
      g.restore();
    }
    passenger(g, false, t);
    passenger(g, true, t);
    g.restore();
  };
}
