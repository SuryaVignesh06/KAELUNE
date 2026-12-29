import { Lock } from 'lucide-react';
import { Emblem } from './BrandMark';

/**
 * Intentionally minimal teaser card for FinIntel.
 * Reveals no internal features, screens, checklists, or workflows prior to launch.
 */
export function CrmTeaser({ compact = false }: { compact?: boolean }) {
  return (
    <div className={'crm-teaser' + (compact ? ' compact' : '')} aria-hidden="true">
      <div className="crm-teaser-top">
        <span className="crm-teaser-pill">
          <Lock size={12} strokeWidth={1.8} />
          Coming soon
        </span>
        <span className="crm-teaser-date">End of Feb 2027</span>
      </div>
      <div className="crm-teaser-body">
        <div className="crm-teaser-emblem">
          <Emblem />
        </div>
        <strong>FinIntel</strong>
        <span>Details revealed at launch.</span>
      </div>
    </div>
  );
}
