import { smooth, useScene } from '../hooks/useScene';

// 0 is an open tile. The route crosses the board from one opening to the other.
const map = [
  '1011111111111',
  '1000001000001',
  '1011101011101',
  '1000100010101',
  '1110111110101',
  '1000100000101',
  '1011101011101',
  '1000001010001',
  '1011111010111',
  '1000100010001',
  '1110111110101',
  '1000000000101',
  '1111111111101',
];
const path = [[1,0],[1,1],[5,1],[5,3],[7,3],[7,1],[11,1],[11,7],[9,7],[9,9],[11,9],[11,12]];
const route = path.flatMap(([x,y],i) => {
  if (!i) return [[x,y]];
  const [a,b] = path[i-1];
  return Array.from({length:Math.abs(x-a)+Math.abs(y-b)},(_,n) =>
    [a+(n+1)*Math.sign(x-a),b+(n+1)*Math.sign(y-b)]);
});

function drawMaze(root: HTMLElement, p: number) {
  const canvas = root.querySelector('canvas')!;
  const context = canvas.getContext('2d');
  if (!context) return;
  const ctx = context;
  const w = Math.min(1800,Math.round(canvas.clientWidth * devicePixelRatio));
  if (!w) return;
  if (canvas.width !== w) {canvas.width = w; canvas.height = Math.round(w*.86);}
  ctx.setTransform(w/1000,0,0,w/1000,0,0);
  ctx.clearRect(0,0,1000,860);
  const angle = .47 + p*.6;
  const c = Math.cos(angle), s = Math.sin(angle);
  const tilt = .72 + Math.sin(p*Math.PI)*.08;
  function point(x:number,y:number,z:number) {
    return [500 + (x*c-y*s)*50,430 + ((x*s+y*c)*tilt-z)*50] as const;
  }
  function block(x:number,y:number,r:number,base:number,top:number,colors:string[]) {
    const a=point(x-r,y-r,top), b=point(x+r,y-r,top), d=point(x-r,y+r,top), e=point(x+r,y+r,top);
    const foot=point(x+r,y+r,base);
    [[a,b,e,d],[d,e,foot,point(x-r,y+r,base)],[b,point(x+r,y-r,base),foot,e]].forEach((face,i)=>{
      ctx.beginPath();
      for (const v of face) ctx.lineTo(...v);
      ctx.closePath();
      ctx.fillStyle=ctx.strokeStyle=colors[i];
      ctx.fill(); ctx.lineWidth=.9; ctx.stroke();
    });
  }
  block(0,0,6.7,-.7,0,['#c8d8e2','#6792b2','#42668a']);
  const step = smooth((p-.04)/.86)*(route.length-1);
  const k = Math.floor(step);
  const [a,b] = route[k], [u,v] = route[k+1] || route[k];
  const x = a+(u-a)*(step-k)-6, y=b+(v-b)*(step-k)-6;
  const tiles = map.flatMap((row,j)=>[...row].map((cell,i)=>({x:i-6,y:j-6,wall:cell==='1'})));
  for (let i=0; i<=k; i++) {
    const [tx,ty]=route[i];
    block(tx-6,ty-6,.47,0,.025,['#d7f45c','#bbc858','#9ca747']);
  }
  const ball = {x,y,wall:false};
  [...tiles.filter(t=>t.wall),ball].sort((l,r)=>(l.x-r.x)*s+(l.y-r.y)*c).forEach(tile=>{
    if (tile.wall) {
      block(tile.x,tile.y,.495,0,.57+.24*smooth((tile.x+tile.y+12)/24),['#fffdf7','#b6cee4','#87a7c8']);
    } else {
      const [cx,cy]=point(x,y,.49);
      const paint=ctx.createRadialGradient(cx-8,cy-10,1,cx,cy,22);
      paint.addColorStop(0,'#ffc683');paint.addColorStop(.48,'#ff874d');paint.addColorStop(1,'#bc471f');
      ctx.fillStyle=paint;
      ctx.beginPath();ctx.arc(cx,cy,22,0,Math.PI*2);ctx.fill();
    }
  });
}

export function Maze() {
  const ref=useScene(drawMaze);
  return <section className="maze" ref={ref} id="maze">
    <div className="maze-stage">
      <div>
        <span className="loopsii-hand">Our approach</span>
        <h2>Find the next<br/><em>clear step.</em></h2>
        <p>A call ends with a dozen ideas. Which ones need a reply? Which ones can wait? That’s where we started with Sakhi.</p>
        <div className="maze-path" aria-hidden="true"><i/></div>
      </div>
      <canvas width="1000" height="860" aria-hidden="true"/>
    </div>
  </section>;
}
