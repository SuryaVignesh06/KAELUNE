import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import { Action } from './Action';
import { BrandMark } from './BrandMark';
import { Reveal } from './Reveal';

function PixelCompanion() {
  return (
    <svg viewBox="0 0 34 46" aria-hidden="true" shapeRendering="crispEdges">
      <path fill="#afbfaa" d="M8 4h15v1h3v2h2v13h-2v2h-3v1H8v-1H5v-2H4V7h2V5h2zM13 23h6v4h-6zM11 27h12v2h2v8h-2v3H11v-2H9v-9h2zM7 30h2v8H7zM11 40h5v4H9v-2h2zM19 40h5v2h2v2h-7z"/>
      <path fill="#edac8d" d="M13 6h14v1h2v2h1v10h-1v2h-2v1H12v-1h-2v-2H9V9h1V7h3zM13 26h7v2h-7zM14 31h6v4h-6z"/>
      <path fill="#8ba8bd" d="M14 8h12v1h2v10h-2v1H13v-1h-2V9h3z"/>
      <path className="pixel-eyes" fill="#eff4ff" d="M14 13h4v2h-4zm8 0h4v2h-4z"/>
      <path fill="#f6e7bb" d="M4 10h3v8H4v-1H2v-6h2zm13 21h2v2h-2z"/>
      <path className="pixel-wave" fill="#9fb3a1" d="M24 29h4v-2h2v-5h3v8h-2v2h-7z"/>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="closing" data-surface="light">
      <PixelCompanion />
      <Reveal className="closing-wrap">
        <div className="closing-panel">
          <Link to="/" aria-label="KAELUNE home"><BrandMark /></Link>
          <h2>See Sakhi at work.</h2>
          <p className="hand">Sample tasks, no account needed.</p>
          <Action label="Try the preview" to="/products/sakhi#demo" />
        </div>
        <div className="closing-links">
          <div>
            <Link to="/products">Products</Link>
            <Link to="/innovation/technology">Technology</Link>
            <Link to="/innovation/responsible-ai">Responsible AI</Link>
            <Link to="/support">Help</Link>
          </div>
          <div>
            <Link to="/about">About</Link>
            <Link to="/insights">Insights</Link>
            <Link to="/contact">Contact</Link>
            {SITE_CONFIG.formEndpoint && <Link to="/contact/access">Early access</Link>}
            {SITE_CONFIG.linkedinUrl && <a href={SITE_CONFIG.linkedinUrl}>LinkedIn</a>}
            {SITE_CONFIG.githubUrl && <a href={SITE_CONFIG.githubUrl}>GitHub</a>}
          </div>
          <div>
            <Link to="/legal/privacy">Privacy policy</Link>
            <Link to="/legal/terms">Terms of use</Link>
            <span>© {new Date().getFullYear()} {SITE_CONFIG.legalName || 'KAELUNE'}</span>
          </div>
        </div>
      </Reveal>
      <PixelCompanion />
    </footer>
  );
}
