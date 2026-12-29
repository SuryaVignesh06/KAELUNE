import { useCallback, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/company';
import { useScene } from '../hooks/useScene';
import { ProductArt } from './ProductCards';
import '../styles/productWheel.css';

const cards = [PRODUCTS[0], PRODUCTS[1], null, null];
const last = cards.length - 1;

export function Roadmap() {
  const [active, setActive] = useState(0);
  const touch = useRef<[number,number] | null>(null);
  const rotate = useCallback((root: HTMLElement, p: number) => {
    const pinned = root.offsetHeight > (root.firstElementChild as HTMLElement).offsetHeight + 1;
    if (!pinned) {
      root.style.removeProperty('--turn');
      return;
    }
    // Pause briefly at each stop and ease through the arc in between.
    const step = p * last;
    const fraction = Math.max(0, Math.min(1, (step % 1 - .16) / .68));
    root.style.setProperty('--turn', String(Math.floor(step) + fraction*fraction*(3-2*fraction)));
    setActive(Math.round(step));
  }, []);
  const ref = useScene(rotate);

  function select(index: number) {
    const root = ref.current!;
    const travel = root.offsetHeight - (root.firstElementChild as HTMLElement).offsetHeight;
    const next = Math.max(0, Math.min(last,index));
    if (travel > 1) {
      window.scrollTo({top: window.scrollY + root.getBoundingClientRect().top + travel*next/last, behavior:'smooth'});
    } else setActive(next);
  }

  return <section className="product-wheel" id="products" ref={ref} aria-label="Product roadmap"
    style={{'--selected':active} as React.CSSProperties}>
    <div className="wheel-stage" id="roadmap">
      <div className="wheel-title"><span>Product roadmap</span><h2>What we’re building.</h2></div>
      <div className="wheel-deck"
        onTouchStart={e=>{ touch.current=[e.touches[0].clientX,e.touches[0].clientY]; }}
        onTouchEnd={e=>{
          if (!touch.current) return;
          const dx=e.changedTouches[0].clientX-touch.current[0], dy=e.changedTouches[0].clientY-touch.current[1];
          touch.current=null;
          if (Math.abs(dx)>Math.max(42,Math.abs(dy)*1.5)) select(active-Math.sign(dx));
        }}>
        <div className="wheel-track" aria-hidden="true"/>
        {cards.map((product,i)=><article key={i} className="wheel-ticket" data-active={i===active}
          style={{'--index':i} as React.CSSProperties} aria-hidden={i!==active} onClick={()=>{ if (i!==active) select(i); }}>
          <div className="wheel-cover">
            <strong>0{i+1}</strong>
            {product && <ProductArt sakhi={i===0}/>}
            <span>{i===0?'Beta testing':i===1?'In development':'Up next'}</span>
          </div>
          <div className="wheel-info">
            {product ? <>
              <h3><Link tabIndex={i===active ? 0 : -1} to={product.href}>{product.name} <ArrowUpRight/></Link></h3>
              <p>{i===0?'Test the browser widget with sample tasks and replies.':'A workspace for chartered accountants in India.'}</p>
              <small>Desktop launch target · {i===0?'Jan':'Feb'} 2027</small>
            </> : <><h3>To be announced</h3><p>Product 0{i+1} · Details and timing to follow.</p></>}
          </div>
        </article>)}
      </div>
      <div className="wheel-controls" role="group" aria-label="Select product">
        <button type="button" aria-label="Previous product" aria-disabled={active===0} onClick={()=>select(active-1)}><ArrowLeft/></button>
        {cards.map((product,i)=><button type="button" key={i} aria-label={product?.name ?? 'Product 0'+(i+1)+' to be announced'} aria-pressed={active===i} onClick={()=>select(i)}>0{i+1}</button>)}
        <button type="button" aria-label="Next product" aria-disabled={active===last} onClick={()=>select(active+1)}><ArrowRight/></button>
      </div>
    </div>
  </section>;
}
