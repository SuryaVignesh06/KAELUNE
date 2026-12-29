import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Action } from './Action';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const { pathname, key } = useLocation();
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setExpanded(false);
    ref.current?.classList.remove('away');
  }, [key]);
  useEffect(() => {
    if (!expanded) return;
    const closeOutside = (event: Event) => {
      if (!ref.current?.contains(event.target as Node)) setExpanded(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(false);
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
  }, [expanded]);
  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(last - y) < 6 && y > 100) return;
      ref.current?.classList.toggle('away', y > last && y > 100);
      last = y;
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className="site-bar" ref={ref}>
      <Link to="/" aria-label="KAELUNE home"><BrandMark /></Link>
      <button ref={toggle} type="button" className="section-toggle" aria-controls="section-nav"
        aria-label={expanded ? 'Close menu' : 'Open menu'} aria-expanded={expanded}
        onClick={() => setExpanded(open => !open)}>
        {expanded ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav id="section-nav" aria-label="Sections">
        <Link to="/#why-sakhi">Why Sakhi</Link>
        <Link to="/#features">Features</Link>
        <Link to="/#faq">FAQ</Link>
      </nav>
      <Action to="/products/sakhi#demo" label={pathname === '/products/sakhi' ? 'Try a task' : 'Try the preview'} />
    </header>
  );
}
