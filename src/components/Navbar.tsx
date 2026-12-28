import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import { getPrimaryNav } from '../data/navigation';
import { useSurfacePolarity } from '../hooks/useSurfacePolarity';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const location = useLocation();
  const { polarity: surface, scrolled } = useSurfacePolarity(location.pathname);
  const polarity = location.pathname === '/' && !scrolled ? 'light' : surface;
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  const navItems = getPrimaryNav();

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.key]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 780px)');
    const closeMenus = () => {
      setOpenMenu(null);
      setMobileOpen(false);
    };
    desktop.addEventListener('change', closeMenus);
    return () => desktop.removeEventListener('change', closeMenus);
  }, []);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActivePath = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to.split('#')[0]);

  return (
    <>
      <header
        ref={navRef}
        className={`nav-root ${scrolled || mobileOpen ? 'is-scrolled' : ''}`}
        data-nav-polarity={polarity}
      >
        <div className="nav-inner">
          <Link to="/" aria-label="KAELUNE home">
            <BrandMark />
          </Link>

          <nav className="nav-desktop-links" aria-label="Primary navigation">
            {navItems.map((item) => {
              if (!item.items) {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={`nav-link ${isActivePath(item.to) ? 'is-active' : ''}`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = openMenu === item.label;
              return (
                <div
                  key={item.label}
                  className="nav-item-wrap"
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null); }}
                  onPointerLeave={(e) => { if (e.pointerType === 'mouse') setOpenMenu(null); }}
                >
                  <button
                    type="button"
                    className={`nav-link ${isActivePath(item.to) ? 'is-active' : ''}`}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(isOpen ? null : item.label)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="nav-chevron" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                  <div className={`nav-popover ${isOpen ? 'is-open' : ''}`} role="menu" inert={!isOpen}>
                    {item.items.map((sub) => (
                      <Link
                        key={sub.to}
                        to={sub.to}
                        role="menuitem"
                        className="nav-popover-item"
                        onClick={() => setOpenMenu(null)}
                      >
                        <div className="nav-popover-title">
                          <span>{sub.label}</span>
                          {sub.badge && (
                            <span
                              className="t-mono-meta"
                              style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}
                            >
                              {sub.badge}
                            </span>
                          )}
                        </div>
                        <div className="nav-popover-desc">{sub.description}</div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="nav-actions">
            <Link to={SITE_CONFIG.formEndpoint ? '/contact/access' : '/products/sakhi'} className="nav-cta-pill">
              <span>{SITE_CONFIG.formEndpoint ? 'Get early access' : 'Explore Sakhi'}</span><ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="nav-mobile-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={18} strokeWidth={1.6} /> : <Menu size={18} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="nav-mobile-drawer" data-nav-polarity={polarity}>
          {navItems.map((item) => (
            <div key={item.label} className="nav-mobile-group">
              {item.items && <div className="nav-mobile-group-label">{item.label}</div>}
              {item.items ? (
                item.items.map((sub) => (
                  <Link key={sub.to} to={sub.to} className="nav-mobile-link">
                    <span>{sub.label}</span>
                    <ArrowRight size={16} strokeWidth={1.5} style={{ opacity: 0.55 }} aria-hidden="true" />
                  </Link>
                ))
              ) : (
                <Link to={item.to} className="nav-mobile-link">
                  <span>{item.label}</span>
                  <ArrowRight size={16} strokeWidth={1.5} style={{ opacity: 0.55 }} aria-hidden="true" />
                </Link>
              )}
            </div>
          ))}
          <div style={{ paddingTop: '8px' }}>
            <Link
              to="/products/sakhi"
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              Explore Sakhi
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
