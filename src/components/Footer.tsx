import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { TrainFooterScene } from './TrainFooterScene';
import { SITE_CONFIG } from '../config/site';
import { getFooterColumns } from '../data/navigation';

export function Footer() {
  const href = SITE_CONFIG.contactEmail
    ? 'mailto:' + SITE_CONFIG.contactEmail + '?subject=KAELUNE%20product%20enquiry'
    : '/contact';

  return (
    <footer className="train-footer" id="launch">
      <div className="train-stage">
        <TrainFooterScene/>
        <div className="train-letter">
          <Link to="/" aria-label="KAELUNE home"><BrandMark/></Link>
          <h2>Talk to our team.</h2>
          <p>What would make your work easier?</p>
          <a className="train-contact" href={href}><ArrowUpRight/><span>Contact us</span></a>
        </div>
        <nav aria-label="Footer" className="train-links">
          {getFooterColumns().map(column=>(
            <div key={column.title}>
              <strong>{column.title}</strong>
              {column.links.map(item=>item.external
                ? <a key={item.to} href={item.to} target="_blank" rel="noreferrer">{item.label}</a>
                : <Link key={item.to} to={item.to}>{item.label}</Link>)}
            </div>
          ))}
        </nav>
      </div>
      <div className="train-base">
        <span>© {new Date().getFullYear()} {SITE_CONFIG.legalName || 'KAELUNE'}</span>
        <a href="#main-content">Back to top <ArrowUp size={15}/></a>
      </div>
    </footer>
  );
}
