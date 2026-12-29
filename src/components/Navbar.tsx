import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const { key } = useLocation();
  const [expanded, setExpanded] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setExpanded(false);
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

  return (
    <header className="site-bar" ref={ref}>
      <Link to="/" aria-label="KAELUNE home"><BrandMark /></Link>
      <button ref={toggle} type="button" className="section-toggle" aria-controls="section-nav"
        aria-label={expanded ? 'Close menu' : 'Open menu'} aria-expanded={expanded}
        onClick={() => setExpanded(open => !open)}>
        {expanded ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav id="section-nav" aria-label="Sections">
        <Link to="/products/ca-crm">CA CRM</Link>
        <Link to="/products/sakhi">Sakhi</Link>
        <Link to="/about">About</Link>
        <Link to="/#team">Team</Link>
        <Link to="/#faq">FAQ</Link>
      </nav>
      <Link className="glass-button" to="/products">Our products <ArrowUpRight/></Link>
    </header>
  );
}
