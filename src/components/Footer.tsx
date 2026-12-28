import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import { getFooterColumns } from '../data/navigation';
import { BrandMark } from './BrandMark';
import { Button } from './Button';

interface FooterProps {
  showFinalCta?: boolean;
}

export function Footer({ showFinalCta = true }: FooterProps) {
  const year = new Date().getFullYear();
  const columns = getFooterColumns();

  return (
    <footer data-surface="dark" className="band band-top-rule">
      <div className="container">
        {showFinalCta && (
          <div className="footer-cta-block">
            <div style={{ maxWidth: '620px' }}>
              <h2 className="t-h1-page">Explore Sakhi.</h2>
              <p className="t-lead" style={{ marginTop: '20px', maxWidth: '520px' }}>
                See how Sakhi handles four sample tasks, from planning a morning to drafting a message.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <Button to="/products/sakhi#demo" variant="primary" withArrow>
                Try the preview
              </Button>
              <Button to="/contact" variant="secondary">
                Get in touch
              </Button>
            </div>
          </div>
        )}

        <div className="footer-grid-6">
          <Link to="/" aria-label="KAELUNE home" className="footer-brand">
            <BrandMark />
          </Link>
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="footer-col-title">{column.title}</h2>
              <ul className="footer-link-list">
                {column.links.map((item) => (
                  <li key={`${column.title}-${item.label}`}>
                    {item.external ? (
                      <a
                        href={item.to}
                        className="footer-link"
                        target={item.to.startsWith('http') ? '_blank' : undefined}
                        rel={item.to.startsWith('http') ? 'noreferrer' : undefined}
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link to={item.to} className="footer-link">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-meta-bar">
          <Link to="/products/sakhi">Sakhi · In development</Link>
          <span>
            © {year} {SITE_CONFIG.legalName || 'KAELUNE'}. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
