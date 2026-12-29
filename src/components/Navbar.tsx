import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { getPrimaryNav } from '../data/navigation';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const { key, pathname } = useLocation();
  const [expanded, setExpanded] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);

  const navItems = getPrimaryNav();

  useEffect(() => {
    setExpanded(false);
    setOpenMenu(null);
  }, [key]);

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    const closeOutside = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) {
        setExpanded(false);
        setOpenMenu(null);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(false);
        setOpenMenu(null);
        toggle.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  const handleEnter = (label: string) => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpenMenu(label);
  };

  const handleLeave = () => {
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  };

  return (
    <header className="site-bar" ref={ref}>
      <Link to="/" aria-label="KAELUNE home"><BrandMark /></Link>

      <button
        ref={toggle}
        type="button"
        className="section-toggle"
        aria-controls="section-nav"
        aria-label={expanded ? 'Close menu' : 'Open menu'}
        aria-expanded={expanded}
        onClick={() => { setOpenMenu(null); setExpanded((open) => !open); }}
      >
        {expanded ? <X size={20} /> : <Menu size={20} />}
      </button>

      <nav id="section-nav" aria-label="Primary">
        {navItems.map((item) => {
          if (!item.items) {
            return (
              <Link
                key={item.label}
                to={item.to}
                className={pathname === item.to ? 'is-current' : undefined}
              >
                {item.label}
              </Link>
            );
          }

          const isOpen = openMenu === item.label;
          const isCurrent =
            item.label === 'Products'
              ? pathname.startsWith('/products')
              : pathname === item.to.split('#')[0];

          return (
            <div
              key={item.label}
              className="nav-dropdown-wrap"
              data-open={isOpen}
              onMouseEnter={() => { if (matchMedia('(min-width:741px) and (hover:hover)').matches) handleEnter(item.label); }}
              onMouseLeave={() => { if (matchMedia('(min-width:741px) and (hover:hover)').matches) handleLeave(); }}
            >
              <div className="nav-dropdown-trigger-row">
                <Link
                  to={item.to}
                  className={isCurrent ? 'is-current' : undefined}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onFocus={() => { if (!expanded) handleEnter(item.label); }}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  className="nav-caret-btn"
                  aria-label={`${isOpen ? 'Close' : 'Open'} ${item.label} menu`}
                  aria-expanded={isOpen}
                  onClick={() => setOpenMenu(isOpen ? null : item.label)}
                >
                  <ChevronDown size={14} strokeWidth={2} />
                </button>
              </div>

              <div className="nav-dropdown-panel" role="menu" aria-label={item.label}>
                {item.items.map((sub) => (
                  <Link
                    key={sub.to}
                    to={sub.to}
                    role="menuitem"
                    className="nav-dropdown-link"
                    onClick={() => {
                      setOpenMenu(null);
                      setExpanded(false);
                    }}
                  >
                    <span className="nav-dropdown-title">
                      <span>{sub.label}</span>
                      {sub.badge && <small>{sub.badge}</small>}
                    </span>
                    <span className="nav-dropdown-desc">{sub.description}</span>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </nav>

      <Link className="glass-button" to="/products/sakhi">
        Sakhi Beta <ArrowUpRight />
      </Link>
    </header>
  );
}
