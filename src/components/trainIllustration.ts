import { birds, makePixelSprites } from './trainSprites';

// The carriage is composed on a 720 × 405 pixel grid. Only whole-pixel
// translations are allowed when compositing, including the distant hills.
export const SCALE = 1.5;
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
  surface.height = Math.ceil(height * SCALE);
  const g = surface.getContext('2d', { willReadFrequently: true })!;
  g.scale(SCALE, SCALE);
  draw(g);

  // Apply the same four-by-four ordered dither to every cached background
  // once. The pattern travels with each tile, so it never flickers.
  const tile = g.getImageData(0, 0, surface.width, surface.height);
  const pixels = tile.data;
  const bayer = [0,8,2,10, 12,4,14,6, 3,11,1,9, 15,7,13,5];
  for (let y = 0; y < surface.height; y++) {
    for (let x = 0; x < surface.width; x++) {
      const i = (y * surface.width + x) * 4;
      if (!pixels[i + 3]) continue;
      const threshold = (bayer[(x % 4) + (y % 4) * 4] - 7.5) * .75;
      for (let c = i; c < i + 3; c++) {
        pixels[c] = Math.round((pixels[c] + threshold) / 17) * 17;
      }
      // Keep the faint glass reflections, snap partially filled edges.
      if (pixels[i + 3] > 64) pixels[i + 3] = pixels[i + 3] > 127 ? 255 : 0;
    }
  }
  g.putImageData(tile, 0, 0);
  return surface;
}

function landscape() {
  // Seed the small marks so the view stays consistent on every page.
  let seed = 278;
  const rand = () => ((seed = seed * 16807 % 2147483647) / 2147483647);
  const clouds = layer(96, g => {
    const { rect, oval, wash } = tools(g);
    rect(0, 0, W, 96, wash(0, 96, '#548bd4', '#80c6ee', '#f9dfb6', '#ffda94'));
    for (const [x, y, size] of [[28, 73, 22], [118, 67, 36], [209, 75, 12], [312, 62, 25], [430, 77, 39]]) {
      for (let i = -22; i <= 22; i++) {
        const dx = size * i / 14;
        const r = size * (.12 + .38 * rand()) * (1 - Math.abs(i) / 29);
        const cy = y - size * Math.exp(-((dx / size) ** 2)) * .76 + rand() * 5;
        for (const sx of [x + dx, x + dx - W, x + dx + W]) {
          if (sx + r < 0 || sx - r > W) continue;
          oval(sx, cy - 1, r, r, '#fffeee');
          oval(sx - .8, cy + 1, r, r, wash(cy - r, cy + r, '#fffce5', '#ffedcc', '#e8b9b1'));
          oval(sx, y, r * 1.9, 3, '#f8ffff75');
        }
      }
    }
    for (let i = 0; i < 75; i++) rect(rand()*W, rand()*79, rand()*18, .35, '#ffffff65');
  });

  const hills = [0, 1, 2].map(j => layer(86, g => {
    const { rect, wash } = tools(g);
    const colors = [
      ['#7889bb', '#ebccd2'], ['#496e92', '#96c1aa'], ['#3d7161', '#9bb850']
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
    oval(68,234,74,7,'#09142ccf');
    for (const x of [-12,95]) {
      rect(x,190,49,39,'#182c33');
      rect(x+2,197,45,27,wash(197,224,'#1a302d','#425341'));
      for(let k=4;k<46;k+=4) rect(x+k,201,1.4,18,'#0e1a22');
      rect(x,148,49,43,'#13282d',6);
      rect(x+1,149,47,41,wash(149,190,'#b8c574','#5b8352','#245344','#142c31'),6);
      rect(x-2,188,53,12,'#18262b',5);
      rect(x-1,187,51,10,wash(187,197,'#b4c76d','#689552','#335838','#19302b'),4);
      rect(x,194,49,.8,'#b1c078');
    }
    g.restore();
  }
}

export function makeTrainScene(g: Brush) {
  const layers = landscape();
  const cabin = layer(H, carriage);
  const sprites = makePixelSprites();
  g.imageSmoothingEnabled = false;
  return (t: number) => {
    for (const { image, y, speed } of layers) {
      const offset = Math.round(t * speed * SCALE) % image.width;
      const top = Math.round(y * SCALE);
      g.drawImage(image, -offset, top);
      if (offset) g.drawImage(image, image.width - offset, top);
    }
    birds(g, t);
    g.drawImage(cabin, 0, 0);
    sprites(g, t);
  };
}
