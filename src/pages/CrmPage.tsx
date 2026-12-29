import { ArrowLeft, ArrowUpRight, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Emblem } from '../components/BrandMark';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

/**
 * Dedicated FinIntel page intentionally keeps all internal workflows and features hidden
 * prior to launch at the end of February 2027.
 */
export function CrmPage() {
  useDocumentMeta(
    'FinIntel — For chartered accountants | KAELUNE',
    'FinIntel is in development at KAELUNE with a target launch in February 2027. Full details will be revealed at launch.'
  );

  return (
    <section className="crm-stealth-page" data-surface="dark">
      <div className="crm-stealth-grid" aria-hidden="true" />
      <div className="crm-stealth-rings" aria-hidden="true">
        <i /><i /><i />
      </div>

      <div className="crm-stealth-inner">
        <Link to="/products" className="crm-stealth-back">
          <ArrowLeft size={15} /> All products
        </Link>

        <div className="crm-stealth-badge">
          <Lock size={13} strokeWidth={1.8} />
          <span>Launch target · End of Feb 2027</span>
        </div>

        <div className="crm-stealth-emblem" aria-hidden="true">
          <Emblem />
        </div>

        <h1>FinIntel</h1>
        <p>
          We’re building FinIntel for chartered accountants in India. Our target is the end of February 2027, when we plan to share the full product.
        </p>

        <div className="crm-stealth-actions">
          <Link to="/contact" className="glass-button primary-preview">
            Ask to be notified <ArrowUpRight />
          </Link>
          <Link to="/products/sakhi" className="crm-stealth-secondary">
            Try Sakhi Beta <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
