import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Action({ to, label }: { to: string; label: string }) {
  return (
    <Link className="round-action" to={to} aria-label={label}>
      <span className="action-arrow"><ArrowUpRight size={17} strokeWidth={2.2} /></span>
      <span className="action-text" aria-hidden="true">
        {[...label].map((letter, i) => (
          <span key={i} data-letter={letter} style={{ transitionDelay: i * 14 + 'ms' }}>
            {letter === ' ' ? '\u00a0' : letter}
          </span>
        ))}
      </span>
    </Link>
  );
}
