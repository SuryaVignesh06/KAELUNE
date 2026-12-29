import { ArrowUpRight, TrainFront } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/company';
import { SakhiMascot } from './SakhiMascot';
import { Emblem } from './BrandMark';

export function Roadmap(){
  return <section className="roadmap" id="roadmap">
    <div className="studio-heading">
      <span>Product roadmap</span><h2>What’s coming next.</h2>
      <p>These are our current launch targets. Dates may change as we test each product.</p>
    </div>
    <div className="route-track">
      <div className="route-line" aria-hidden="true"><TrainFront/></div>
      {PRODUCTS.map((product,i)=><Link key={product.slug} to={product.href}>
        <div className="ticket-stamp">{i===0?<SakhiMascot size={37}/>:<Emblem/>}</div>
        <div>
          <span>{product.availability}</span>
          <h3>{product.name} <ArrowUpRight/></h3>
          <p>{i===0?'Desktop release planned. Try the browser preview today with sample tasks and notes.':'In development for chartered accountants. We plan to share the full product at launch.'}</p>
        </div>
      </Link>)}
    </div>
  </section>;
}
