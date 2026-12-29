import { useEffect, useRef, type CSSProperties } from 'react';
import {
  CalendarDays,
  Check,
  Clock,
  FileText,
  MessageSquare,
  Mic,
  Send,
  Sparkles,
} from 'lucide-react';
import { SakhiMascot } from './SakhiMascot';

const ORBIT_ITEMS = [
  { icon: MessageSquare, color: '#d7f45c', shape: 'circle', label: 'Messages' },
  { icon: Clock, color: '#a8bea4', shape: 'square', label: 'Timing' },
  { icon: Mic, color: '#bfe2fa', shape: 'square-flat', label: 'Voice' },
  { icon: CalendarDays, color: '#efc285', shape: 'diamond', label: 'Schedule' },
  { icon: Check, color: '#d7f45c', shape: 'circle', label: 'Done' },
  { icon: FileText, color: '#abc4d6', shape: 'circle', label: 'Notes' },
  { icon: Sparkles, color: '#bfe2fa', shape: 'square-flat', label: 'Drafts' },
  { icon: Send, color: '#efc285', shape: 'diamond', label: 'Review' },
];

export function SakhiIntro() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;

    const update = () => {
      raf = 0;
      if (media.matches) {
        el.style.setProperty('--orbit-p', '0');
        return;
      }
      const rect = el.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      const p = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      el.style.setProperty('--orbit-p', p.toFixed(4));
    };

    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue, { passive: true });
    media.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      media.removeEventListener('change', update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="what-is-sakhi"
      className="loopsii-intro"
      aria-labelledby="what-is-sakhi-title"
    >
      <div className="loopsii-intro-grid">
        <span className="loopsii-hand">What is Sakhi</span>
        <h2 id="what-is-sakhi-title">
          Sakhi helps people organize tasks, notes and follow-ups in a compact desktop widget.
          There’s less to juggle and more room to do the work.
        </h2>

        <div className="loopsii-orbit-stage" aria-hidden="true">
          <div className="loopsii-orbit-ring">
            {ORBIT_ITEMS.map((item, i) => {
              const Icon = item.icon;
              const angle = i * 45 - 90;
              return (
                <div
                  key={item.label}
                  className={`loopsii-sat loopsii-sat-${item.shape}`}
                  style={{ '--angle': `${angle}deg`, '--sat-bg': item.color } as CSSProperties}
                >
                  <div className="loopsii-sat-inner">
                    <Icon size={20} strokeWidth={1.85} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="loopsii-core">
            <SakhiMascot color="#111111" size="50%" listening />
          </div>
        </div>

        <p className="loopsii-side-note">
          Every workday follows a familiar rhythm. Sakhi keeps the pieces connected, so you don’t
          have to hold every next step in your head.
        </p>
      </div>
    </section>
  );
}
