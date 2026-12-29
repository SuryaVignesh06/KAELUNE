import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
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
      <img className="landscape" src={import.meta.env.BASE_URL + 'meadow.webp'} alt="" fetchPriority="high" />
      <div className="flock" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <svg key={i} viewBox="0 0 40 18"><path d="M1 4Q15 3 20 13Q24 4 39 1Q26 6 21 17H19Q12 7 1 4Z" /></svg>
        ))}
      </div>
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
