import { ArrowUpRight, Check, LockKeyhole, Mic, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/company';
import { SakhiMascot } from './SakhiMascot';
import { Emblem } from './BrandMark';

export function VoiceWave() {
  return <div className="voice-print" aria-hidden="true">
    {Array.from({length:38},(_,i)=><i key={i} style={{
      height:(15+80*Math.abs(Math.sin(i*.25)*Math.cos(i*1.3)))+'%',
      animationDelay:-i*.091+'s'
    }}/>)}
  </div>;
}

export function ProductArt({sakhi}:{sakhi:boolean}) {
  return <div aria-hidden="true" className={'product-sketch '+(sakhi?'voice-sketch':'folder-sketch')}>
    {sakhi ? <>
      <div className="voice-widget">
        <div><SakhiMascot size="23%" color="white" listening/>Hey Sakhi</div>
        <VoiceWave/>
      </div>
      <div className="paper-tag"><Mic/> Voice note</div>
      <div className="paper-tag"><Check/> Review on Thursday</div>
    </> : <>
      <div className="folder"><div className="folder-back"/><div className="sheet"/><div className="sheet"><b>FinIntel</b><i/><i/><i/></div>
        <div className="folder-front"><Emblem/><LockKeyhole/></div>
      </div>
      <div className="paper-tag"><Sparkles/> Coming soon</div>
    </>}
  </div>;
}

export function ProductCards(){
  return <div className="product-catalog">
    {PRODUCTS.map(product=><Link to={product.href} key={product.slug} id={product.isTeaser ? product.slug : undefined}>
      <ProductArt sakhi={!product.isTeaser}/>
      <div className="catalog-copy">
        <div><h3>{product.name}{product.featured && <small className="beta-badge">Beta</small>}</h3><ArrowUpRight/></div>
        <p>{product.description}</p>
        <span>{product.availability}</span>
      </div>
    </Link>)}
  </div>;
}
