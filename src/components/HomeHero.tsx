import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { MeadowView } from './MeadowView';
import { SakhiMascot } from './SakhiMascot';

export function HomeHero() {
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = hero.current!;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const measure = () => {
      frame = 0;
      const y = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / section.offsetHeight));
      section.style.setProperty('--progress', String(media.matches ? 0 : y));
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', queue, { passive: true });
    media.addEventListener('change', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      media.removeEventListener('change', queue);
    };
  }, []);

  return (
    <section className="meadow meadow-clean" ref={hero}>
      <MeadowView />
      <div className="meadow-copy">
        <div className="launch-line">KAELUNE · Built in India</div>
        <h1>We build AI for<br /><em>real-world problems.</em></h1>
        <p className="hero-quote">AI should feel simple.</p>
        <div className="hero-actions">
          <Link className="glass-button primary-preview" to="/products/sakhi">
            <SakhiMascot color="#ffffff" size={18} animated={false} />
            Try Sakhi Beta<ArrowUpRight />
          </Link>
          <Link className="glass-button" to="/#what-is-kaelune">
            What is KAELUNE<ArrowDown />
          </Link>
        </div>
      </div>
    </section>
  );
}
