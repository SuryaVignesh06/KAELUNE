// Coordinates match the lower 300 pixels of the 1672px meadow painting.
// Root positions stay fixed. A travelling gust bends the tip of each stem.
export function makeGrassScene(ctx: CanvasRenderingContext2D) {
  const { width, height } = ctx.canvas;
  let seed = 7123;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const shades = ['#478335','#648e2b','#8ba935','#b6cc43','#dfdf61','#f4ee96'];
  const plants = Array.from({ length: 490 }, () => {
    const x = random()*width;
    const edge = Math.abs(x/width * 2 - 1);
    const depth = random();
    const y = 316 - (1-depth)*(65 + 157*edge**1.6);
    const size = (18 + 58*edge + depth*35)*(.47+.62*random());
    const kind = random();
    return {
      x, y, size, depth,
      lean: random()-.18, phase: random()*6.28,
      color: shades[Math.floor(random()*shades.length)],
      flower: kind < .047 && edge > .38,
      seedHead: kind > .89 && edge > .36,
    };
  }).sort((a,b)=>a.y-b.y);

  function daisy(x: number, y: number, size: number, angle: number) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(angle);
    ctx.scale(size,size*.65);
    for (let i=0;i<9;i++) {
      ctx.rotate(Math.PI*2/9);
      ctx.fillStyle = i%3 ? '#fffdeb' : '#e0e4d2';
      ctx.beginPath();
      ctx.ellipse(6,0,5.5,2.25,0,0,Math.PI*2);
      ctx.fill();
    }
    ctx.fillStyle = '#f9b32e';
    ctx.beginPath();
    ctx.arc(0,0,3.7,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  return (time: number) => {
    ctx.clearRect(0,0,width,height);
    for (const {x,y,size,depth,lean,phase,color,flower,seedHead} of plants) {
      const wave = time*2.1 - x*.013 - y*.009;
      const breeze = .19*Math.sin(wave) + .09*Math.sin(wave*.47) + .045*Math.sin(time*4.8+phase);
      const bend = lean + breeze;
      const tip = x + size*bend;
      const top = y - size*(1-.24*bend*bend);
      const middle = x + (tip-x)*.24;
      const rise = y - size*.72;
      const thickness = flower || seedHead ? 1.3 : 1+size*.046;
      ctx.globalAlpha = .58+depth*.38;
      ctx.fillStyle = flower || seedHead ? '#72902e' : color;
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.quadraticCurveTo(middle-thickness*1.45,rise,tip,top);
      ctx.quadraticCurveTo(middle+thickness*1.45,rise,x,y);
      ctx.fill();
      if (flower) daisy(tip,top,.44+depth*.62,bend*.67-.32);
      if (seedHead) {
        ctx.fillStyle = '#fff4bb';
        ctx.beginPath();
        ctx.ellipse(tip,top,1.8,size*.115,Math.atan2(tip-middle,rise-top),0,Math.PI*2);
        ctx.fill();
      }
    }

    // Loose leaves catch the wind briefly, roll edge-on and settle back.
    for (let i=0;i<9;i++) {
      const p = (time/(5+i%4) + i*.381) % 1;
      const lift = Math.sin(p*Math.PI);
      const x = (i*599 % width) + 240*p - 70;
      const y = 278 - 100*Math.abs(x/width*2-1) - lift*(92+23*(i%3)) + 10*Math.sin(p*15);
      ctx.save();
      ctx.globalAlpha = lift*.95;
      ctx.translate(x,y);
      ctx.rotate(-.7 + .85*Math.sin(9*p+i));
      ctx.scale(.7+.22*(i%3),Math.sin(13*p+i));
      ctx.fillStyle = i%2 ? '#97b83e' : '#c8d752';
      ctx.beginPath();
      ctx.moveTo(-10,0);
      ctx.quadraticCurveTo(-2,-9,10,0);
      ctx.quadraticCurveTo(0,7,-10,0);
      ctx.fill();
      ctx.fillStyle = '#688e36';
      ctx.fillRect(-9,0,14,1);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  };
}
