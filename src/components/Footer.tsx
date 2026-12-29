import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { PixelSeat } from './PixelSeat';
import { SITE_CONFIG } from '../config/site';
import { getFooterColumns } from '../data/navigation';
import { useReveal } from '../hooks/useReveal';

const pixels=Array.from({length:12},(_,y)=>Array.from({length:160},(_,x)=>
  (x*89+y*173+x*y*41+x*x*29)%197 < 2+y*y*1.52 ? 'M'+x+' '+y+'h1v1h-1z':'').join('')).join('');

export function Footer() {
  const {ref,visible}=useReveal<HTMLDivElement>();
  return (
    <footer className="site-footer" id="launch">
      <div className="pixel-break">
        <p>{['Useful','AI,','built','in','India.'].map(word=><span key={word}>{word}</span>)}</p>
        <svg viewBox="0 0 160 12" preserveAspectRatio="none" aria-hidden="true"><path d={pixels}/></svg>
      </div>
      <div className="pixel-stage" ref={ref} data-visible={visible}>
        <PixelSeat/><PixelSeat right/>
        <div className="footer-centre">
          <div className="footer-letter">
            <div className="letter-rule" aria-hidden="true"><i/><i/><i/><i/></div>
            <Link to="/" aria-label="KAELUNE home"><BrandMark/></Link>
            <h2>Talk to our team.</h2>
            <p>What would make your work easier?</p>
            <a className="contact-pill" href={'mailto:'+SITE_CONFIG.contactEmail+'?subject=KAELUNE%20product%20enquiry'}>
              <ArrowUpRight/><span>Contact us</span>
            </a>
          </div>
          <nav aria-label="Footer" className="footer-links">
            {getFooterColumns().map(column=>
              <div key={column.title}>
                <strong>{column.title}</strong>
                {column.links.map(item => item.external
                  ? <a key={item.to} href={item.to}>{item.label}</a>
                  : <Link key={item.to} to={item.to}>{item.label}</Link>)}
              </div>)}
          </nav>
          <div className="footer-base">
            <span>© {new Date().getFullYear()} {SITE_CONFIG.legalName || 'KAELUNE'}</span>
            <a href="#main-content">Back to top <ArrowUp size={15}/></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
