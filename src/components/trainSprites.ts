// The sprites use the same integer grid as the scenery. Scanline fills keep
// outlines, cuffs and single-pixel highlights crisp as the poses change.
type Brush = CanvasRenderingContext2D;

function pixelTools(g: Brush) {
  function box(color: string, x: number, y: number, w = 1, h = 1) {
    g.fillStyle = color;
    g.fillRect(x, y, w, h);
  }
  function line(color: string, x: number, y: number, ...points: number[]) {
    for (let i = 0; i < points.length; i += 2) {
      const dx = points[i] - x, dy = points[i + 1] - y;
      const steps = Math.max(Math.abs(dx), Math.abs(dy));
      for (let s = 0; s < steps; s++) {
        box(color, x + Math.round(dx * s / steps), y + Math.round(dy * s / steps));
      }
      x += dx;
      y += dy;
    }
    box(color, x, y);
  }
  function fill(color: string, ...points: number[]) {
    const rows = points.filter((_, i) => i % 2);
    const end = Math.max(...rows);
    for (let y = Math.min(...rows); y < end; y++) {
      const edges: number[] = [];
      for (let i = 0, j = points.length - 2; i < points.length; j = i, i += 2) {
        const a = points[i+1], b = points[j+1];
        if ((y < a) === (y < b)) continue;
        edges.push(Math.round(points[i] + (y+.5-a) * (points[j]-points[i]) / (b-a)));
      }
      edges.sort((a,b) => a-b);
      for (let i = 0; i < edges.length; i += 2) box(color, edges[i], y, edges[i+1]-edges[i]);
    }
  }
  return { box, line, fill };
}

const ink = '#171e32', rim = '#ffe4a0', cream = '#fff1cb';
const commuters = [
  { hair: '#222339', glint: '#3c405b', skin: '#f8b47e', shade: '#c77554', mid: '#398899', dark: '#24506a', lit: '#7dc1b0' },
  { hair: '#402435', glint: '#783e46', skin: '#ed9765', shade: '#ad5141', mid: '#df6444', dark: '#933340', lit: '#ffa354' },
];

function profile(g: Brush, right: boolean, closed: boolean) {
  const { box, line, fill } = pixelTools(g);
  const { hair, glint, skin, shade } = commuters[+right];
  if (right) {
    // Loose ponytail behind the headphones.
    fill(ink, 58,109,41,94,31,94,21,104,18,130,9,153,3,157,15,155,10,161,27,151,39,123,55,119);
    fill(hair, 46,107,36,97,26,102,22,127,16,150,30,131,28,140);
    fill(glint, 20,125,24,105,31,99,39,100,29,104);
    line(rim, 22,103,30,95,38,95,45,101);
    fill('#f7b452',39,100,46,98,51,107,43,111);
  }
  // Cheek, jaw, nose and reflected light from the screen.
  fill(ink, 64,131,72,94,101,98,112,115,110,128,115,139,110,141,108,153,103,157,89,155,72,146);
  fill(skin, 68,132,75,96,101,100,110,116,108,129,113,138,108,139,106,152,103,155,92,153,78,142);
  fill(shade, 79,131,88,145,102,154,91,153,74,143);
  fill('#ffce8b', 104,120,109,119,107,130,112,138,106,137);
  line(rim,109,122,108,129,113,138,110,138);
  line('#863d3d',101,144,107,145);
  box(shade,93,135,6,2);
  line(hair,94,120,99,119,105,122);
  line(ink,96,127,100,126,105,128);
  if (!closed) {
    box(ink,100,127,4,6);
    box('#855445',101,131,2);
    box(cream,102,128);
  }
  if (right) {
    fill(ink, 71,147,52,142,41,130,37,109,42,94,55,83,78,79,96,84,108,97,116,117,103,114,91,108,85,105,88,122,83,116,78,139);
    fill(hair, 69,145,53,139,42,122,39,108,45,94,61,84,78,81,96,87,105,97,114,115,97,107,87,99,84,105,81,126);
    fill(glint, 44,110,52,95,71,85,94,91,74,89,59,95,51,109,52,102);
    line(rim,66,82,78,80,95,85,106,96,114,112);
    line('#c86b46',90,92,99,97,105,104);
    line(hair,89,106,91,115,90,123);
    // Enamel earcups and a gold earring.
    line(ink,56,128,58,103,65,86,75,80,86,79,95,84);
    fill('#e9b75e',60,128,60,105,67,89,78,81,86,81,75,87,69,101,68,130);
    line(cream,65,114,68,99,75,87,82,83);
    fill(ink,54,125,61,117,73,117,82,125,82,139,75,147,62,147,54,139);
    fill('#c58644',57,126,63,119,72,119,79,125,79,139,74,144,63,144,57,138);
    box(rim,62,124,11,15);
    box('#ffe19a',60,127,15,8);
    box(cream,63,125,5,2);
    box(rim,80,146,3,4);
  } else {
    fill(ink, 63,151,51,143,48,135,41,138,44,128,36,131,39,113,32,118,37,103,47,95,39,94,58,87,55,80,72,84,84,77,83,82,101,85,115,97,119,111,111,107,113,119,101,111,93,115,87,110,81,127,76,136);
    fill(hair, 58,142,48,127,44,130,46,110,38,114,45,104,55,97,49,95,65,88,61,84,77,88,95,85,108,95,116,107,105,102,110,113,101,107,94,111,86,106,78,123,70,134);
    fill(glint, 45,111,52,102,67,95,64,91,85,91,76,94,84,97,64,99,54,111,56,104);
    line('#636281',56,100,65,96,77,96);
    line(rim,81,82,100,86,112,96,118,107);
    fill('#ae6b53',94,86,104,90,113,101,101,94,106,101);
    fill(skin,67,130,71,126,76,127,79,136,76,142,71,141);
    line(shade,69,132,73,130,75,135,73,137);
    line(ink,78,127,97,123,112,125,110,136,106,138,98,136,94,124);
    line(ink,79,128,96,124,112,126);
    line('#ffe7bc',107,127,105,133);
    fill('#6b4340',88,149,99,153,107,151,103,156,95,155);
  }
}

function legs(g: Brush, right: boolean) {
  const { box, line, fill } = pixelTools(g);
  const { shade, mid } = commuters[+right];
  // Sneakers and the folded denim over each ankle.
  for (const far of [true,false]) {
    g.save();
    if (far) g.translate(23,-10);
    box(shade,113,312,18,27);
    fill(ink,109,329,124,332,132,328,148,339,161,343,166,351,165,356,106,356,105,344);
    fill(cream,110,331,121,334,131,330,148,341,161,345,164,353,108,353);
    fill(far ? '#596076' : mid,109,340,120,343,130,336,147,345,137,348,109,348);
    box('#a3a696',108,349,55,2);
    for (let i=0; i<3; i++) line(ink,133+4*i,333+3*i,129+4*i,337+3*i);
    if (far) g.globalAlpha = .85;
    fill(ink,34,227,120,224,134,232,138,244,136,321,106,324,100,266,57,270,39,265,29,253);
    fill(far ? '#2b3449' : '#354463',33,230,119,227,131,233,135,244,133,317,109,319,104,262,57,267,41,263,32,252);
    fill('#222c46',37,244,75,254,114,252,105,256,119,263,121,313,109,315,104,262,53,265,38,258);
    fill('#516486',60,244,117,234,129,237,132,247,120,240,96,245,99,241);
    line(rim,125,231,134,239,135,250,134,314);
    fill('#728298',105,315,137,311,138,320,106,323);
    line('#b4b99f',108,316,137,312);
    g.restore();
  }

}

function torso(g: Brush, right: boolean) {
  const { box, line, fill } = pixelTools(g);
  const { skin, shade, mid, dark, lit } = commuters[+right];
  box(shade,65,136,19,36);
  fill(skin,80,143,84,145,85,165,75,158);
  fill(ink,30,241,33,193,43,165,59,149,81,155,94,172,100,198,95,222,102,236,69,244);
  fill(mid,33,237,36,191,46,165,60,151,79,156,92,173,98,195,92,223,98,234,68,240);
  fill(dark,33,236,36,193,45,176,43,206,72,218,49,218,65,226,42,223,51,230);
  fill(lit,63,153,81,157,90,173,101,202,89,187,85,171,72,164);
  if (!right) {
    fill(ink,46,174,29,165,36,153,58,148,78,156);
    fill(dark,48,171,32,164,38,155,58,151,71,156);
    line(lit,33,162,43,155,58,152,71,156);
    line(cream,80,166,86,190,85,196);
    box(cream,84,192,3,6);
  } else {
    fill('#ffe19b',55,154,62,149,85,158,91,167,75,163);
    line(cream,62,149,84,157,90,164);
    for (let i=0;i<4;i++) line(lit,39,191+i*8,89,196+i*8);
  }
  // Upper sleeves pivot with the shoulders, meeting the forearm at the elbow.
  for (const far of [true,false]) {
    g.save();
    if (far) g.translate(17,-3);
    fill(ink,48,179,62,171,74,178,83,207,74,225,62,229,51,223);
    fill(far ? dark : mid,51,179,62,173,72,179,81,209,72,223,62,226,54,221);
    fill(dark,51,181,56,185,65,208,76,211,60,211,68,216,57,215,67,223,62,226,54,221);
    fill(lit,58,175,66,174,74,183,79,202,69,184);
    line(rim,69,176,75,184,83,208);
    g.restore();
  }
}

function laptop(g: Brush) {
  const { box, line, fill } = pixelTools(g);
  box(ink,77,231,89,6);
  box('#8eabb5',79,232,84,2);
  box('#d0ece1',82,232,71);
  for (let i=0;i<14;i++) box(ink,90+i*5,229,4,2);
  fill(ink,157,233,176,175,184,175,185,178,166,237);
  line(cream,176,176,158,232);
  line('#9ad7da',177,176,159,231);
  line('#718fa1',183,178,165,234);

}

function sleeve(g: Brush, right: boolean) {
  const { box, line, fill } = pixelTools(g);
  const { mid, dark, lit } = commuters[+right];
  fill(ink,56,214,66,204,81,206,114,216,113,228,62,229,55,224);
  fill(mid,58,215,66,206,81,208,110,217,110,226,62,226,57,222);
  fill(dark,59,218,68,221,95,225,62,226,57,222);
  line(rim,76,206,105,214);
  line(dark,81,206,73,207,69,209);
  box(lit,98,214,9,13);
  box(dark,100,216,1,9);
  box(dark,104,216,1,9);
  box(ink,107,215,5,13);
  box('#a4c7be',108,217,3,4);
}

function sprite(w: number, h: number, paint: (g: Brush) => void) {
  const img = document.createElement('canvas');
  img.width = w;
  img.height = h;
  paint(img.getContext('2d')!);
  return img;
}

// Smoothly enter, hold and leave a pose over a range of animation frames.
function pose(t: number, start: number, end: number, ramp: number) {
  const u = Math.max(0, Math.min(1,(t-start)/ramp,(end-t)/ramp));
  return u*u*(3-2*u);
}

function makePassenger(right: boolean, alternate = false) {
  const jeans = sprite(192, 360, g => legs(g, right));
  const body = sprite(124, 248, g => torso(g, right));
  const arm = sprite(116, 232, g => sleeve(g, right));
  const computer = sprite(188, 240, laptop);
  const pointing = sprite(40,22,g=>{
    const { fill, line } = pixelTools(g);
    const { skin, shade } = commuters[+right];
    fill(ink,0,5,13,3,37,5,39,9,23,10,20,18,9,19,0,16);
    fill(skin,0,7,14,5,36,6,37,8,21,9,19,16,9,17,0,15);
    line(rim,4,6,14,5,35,6);
    line(shade,11,11,20,12);
    line(shade,12,14,19,15);
  });
  const faces = [false, true].map(blink => sprite(124, 164, g => profile(g, right, blink)));
  const hands = [0, 1, 3].map(lift => sprite(32, 20, g => {
    const { fill, line } = pixelTools(g);
    const { skin, shade } = commuters[+right];
    fill(ink,0,6,12,5-lift,21,7-lift,31,15-lift,30,18-lift,21,16-lift,14,18-lift,0,16);
    fill(skin,0,7,12,6-lift,20,8-lift,30,15-lift,29,17-lift,21,14-lift,14,16-lift,0,15);
    line(shade,13,11-lift,21,16-lift);
    line(shade,19,11-lift,25,15-lift);
    line(rim,0,7,12,6-lift,20,8-lift,28,14-lift);
  }));
  if (alternate) {
    // A second outfit palette for the pair across the aisle.
    const outfit = commuters[+right];
    const colors = [outfit.mid, outfit.dark, outfit.lit, outfit.hair, outfit.glint];
    const next = right ? ['#7e80b6','#494779','#b8b8e7','#222038','#413e65']
      : ['#e09b39','#864436','#ffdf82','#493038','#9d5a43'];
    for (const sheet of [jeans, body, arm, ...faces]) {
      const ctx = sheet.getContext('2d')!;
      const pixels = ctx.getImageData(0,0,sheet.width,sheet.height);
      const rgb = colors.map(c=>parseInt(c.slice(1),16));
      const data = pixels.data;
      for (let i=0; i<data.length; i+=4) {
        const index = rgb.indexOf((data[i]<<16) + (data[i+1]<<8) + data[i+2]);
        if (index < 0) continue;
        const replacement = parseInt(next[index].slice(1),16);
        data[i] = replacement >> 16;
        data[i+1] = (replacement >> 8) & 255;
        data[i+2] = replacement & 255;
      }
      ctx.putImageData(pixels,0,0);
    }
    for (const face of faces) {
      const { fill, line, box } = pixelTools(face.getContext('2d')!);
      if (right) {
        fill(ink,39,108,18,100,12,84,17,73,32,70,45,77,51,100);
        fill('#413e65',38,101,20,97,16,81,30,74,42,80);
        line(rim,18,75,30,71,42,76);
      } else {
        fill('#933340',34,108,37,89,47,76,58,72,84,71,98,78,110,98,113,105);
        box('#dd6341',32,99,82,11);
        line(rim,49,75,82,71,97,77,110,96);
        line('#ffaf5a',37,102,111,102);
      }
    }
  }
  return (g: Brush, tick: number) => {
    const t = tick % 126;
    const phase = tick + (right ? 23 : 0) + (alternate ? 8 : 0);
    const gesture = right ? 0 : pose(t,39,66,8);
    const listening = right ? pose(t,46,70,7) : pose(t,54,100,9);
    const review = right ? pose(t,65,82,6) : 0;
    const approval = pose(t,right ? 77 : 84,right ? 101 : 105,6);
    const gaze = Math.max(gesture,listening,approval);
    const nod = approval * Math.sin((t-(right ? 77 : 84))*.59);
    const typing = gaze < .2 && review < .45 && phase%34 < 27;
    const lean = .045 + .05*review - .11*gaze + .012*Math.sin(phase*.12);

    g.drawImage(jeans,0,0);
    g.save();
    g.translate(65,231);
    g.rotate(lean);
    g.translate(-65,-231);
    g.drawImage(body,0,0);
    g.translate(74,146);
    g.rotate(.09 - gaze*.24 + nod*.15);
    g.drawImage(faces[phase%61 < 2 ? 1 : 0],-74,-146);
    g.restore();
    g.drawImage(computer,0,0);
    for (const far of [true,false]) {
      g.save();
      // Keep the wrists over the keys until the speaker raises their hand.
      const raise = far ? 0 : gesture;
      g.translate(far ? 84 : 67, far ? 213 : 216);
      g.rotate(-raise*.78 + (typing ? .035*Math.sin(phase*1.8+(far ? 3 : 0)) : -.045));
      g.translate(-67,-216);
      g.drawImage(arm,0,0);
      const lift = typing ? [0,1,2,1,0,0,1][(phase + (far ? 3 : 0)) % 7] : 1;
      g.drawImage(raise > .35 ? pointing : hands[lift],112,212);
      g.restore();
    }
  };
}

// A sleeping tabby on a luggage case. The tail occasionally flicks.
function makeCat() {
  const luggage = sprite(94, 64, g => {
    const { fill, box, line } = pixelTools(g);
    fill(ink,4,32,9,28,81,28,89,35,89,60,85,64,4,64,1,59,1,36);
    box('#824338',4,34,82,26);
    box('#ac5c3c',4,33,82,8);
    box('#4b2b32',6,43,80,3);
    for (const x of [17,67]) {
      box('#402d33',x,32,6,29);
      box('#daa75a',x-1,42,8,7);
      box('#5f3931',x+1,44,4,3);
    }
    line('#eaa253',5,33,84,33);
    box(ink,36,46,16,5);
  });
  const cat = sprite(84, 34, g => {
    const { fill, box, line } = pixelTools(g);
    fill(ink,1,28,7,14,17,7,29,5,43,8,54,15,55,3,65,11,73,10,80,6,78,24,71,30,39,32,7,31);
    fill('#cc6232',4,27,9,15,20,8,31,7,43,10,55,18,56,6,64,13,74,12,78,9,76,23,69,29,14,29);
    fill('#f5a342',11,16,20,9,30,8,44,12,49,19,37,16,16,19);
    fill('#ffcc72',55,16,57,8,64,13,74,12,77,11,76,22,72,27,58,27);
    fill(cream,54,21,62,24,66,21,70,24,76,21,71,28,49,30);
    line(ink,57,20,60,21,62,20);
    line(ink,69,20,71,21,74,20);
    box(ink,65,23,2);
    for (const x of [20,28,36]) line('#904331',x,10,x+2,15);
    line(rim,11,13,19,8,28,6,41,9);
  });
  return (g: Brush, frame: number) => {
    const { line } = pixelTools(g);
    const swing = Math.round(4*Math.sin(frame*.29));
    g.drawImage(luggage, 4, 307);
    g.save();
    const cycle = frame % 180;
    g.globalAlpha = Math.min(1, Math.max(0, (138-cycle)/27) + Math.max(0, (cycle-153)/27));
    g.drawImage(cat, 8, 307 + Math.round(Math.sin(frame*.16)));
    for (let i=0; i<7; i++) {
      line(i === 0 ? rim : i === 6 ? ink : '#ea8a42', 19,329+i, 9,336+i, 8,352+i, 15+swing,357+i, 24+swing,356+i);
    }
    g.restore();
  };
}

// Teammates face each other. Their chat moves from typing to review and approval.
function worktable(g: Brush, x: number, tick: number) {
  const { box, line, fill } = pixelTools(g);
  box(ink,x-6,271,12,75);
  box('#7d8b88',x-4,276,3,60);
  box(ink,x-28,342,56,6);
  box('#96503a',x-52,271,104,8);
  box('#e19755',x-52,271,104,3);
  box(ink,x-52,279,104,2);

  const phase = tick % 126;
  if (phase >= 112) return;
  const reviewing = phase > 48;
  const dx = x + (reviewing ? 19 : -19);
  const y = 121 + Math.round(2*Math.sin(tick/9)) + Math.max(0, 6-phase);
  const tail = reviewing ? 1 : -1;
  const color = phase > 78 ? '#dafa9d' : '#fff9e5';
  fill(ink,dx-23,y+4,dx-19,y,dx+19,y,dx+23,y+4,dx+23,y+25,dx+19,y+29,dx-19,y+29,dx-23,y+25);
  box(color,dx-21,y+4,42,21);
  box(color,dx-18,y+2,36,25);
  fill(color,dx,y+25,dx+tail*16,y+24,dx+tail*16,y+35);
  if (phase > 78) {
    for (let i=0;i<3;i++) line('#28514a',dx-8,y+13+i,dx-2,y+19+i,dx+9,y+8+i);
  } else if (reviewing) {
    for (let i=0;i<3;i++) box('#427284',dx-11,y+8+i*5, i===2 ? 14 : 23,2);
  } else {
    for (let i=0;i<3;i++) box(ink,dx-10+8*i,y+12-Math.round(3*Math.sin(tick*.5-i)),4,4);
  }
}

export function makePixelSprites() {
  const passengers = [makePassenger(false), makePassenger(true,true), makePassenger(false,true), makePassenger(true)];
  const cat = makeCat();
  return (g: Brush, seconds: number) => {
    const frame = Math.floor(seconds * 15);
    const { line } = pixelTools(g);
    for (const x of [44,135,585,676]) {
      const cx = x + Math.round(3*Math.sin(seconds*2+x*.015));
      for (let i=-2; i<=2; i++) {
        const color = i === -1 ? '#ccd6a4' : i === 0 ? '#6c896d' : ink;
        line(color,x+i,0,cx+i,39,cx+10+i,55,cx+8+i,59);
        line(color,cx+i,39,cx-10+i,55,cx-8+i,59);
        line(color,cx-8,59+i,cx+8,59+i);
      }
    }
    for (const [i,x] of [99,621].entries()) {
      const tick = frame + i*61;
      worktable(g,x,tick);
      for (const seat of [0,1]) {
        g.save();
        const direction = seat ? -1 : 1;
        g.translate(x-direction*107,135);
        g.scale(direction*.58,.58);
        passengers[i*2+seat](g,tick);
        g.restore();
      }
    }
    g.save();
    g.translate(7,122);
    g.scale(.67,.67);
    cat(g,frame);
    g.restore();
  };
}
