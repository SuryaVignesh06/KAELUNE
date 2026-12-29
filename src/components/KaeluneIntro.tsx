import type { CSSProperties } from 'react';
import { smooth, useScene } from '../hooks/useScene';
import {
  CalendarDays,
  Check,
  Clock,
  FileText,
  MessageSquare,
  Mic,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Emblem } from './BrandMark';

const ORBIT_ITEMS = [
  { icon: MessageSquare, color: '#d7f45c', shape: 'circle', label: 'Clarity' },
  { icon: Clock, color: '#a8bea4', shape: 'square', label: 'Time' },
  { icon: Mic, color: '#bfe2fa', shape: 'square-flat', label: 'Voice' },
  { icon: CalendarDays, color: '#efc285', shape: 'diamond', label: 'Planning' },
  { icon: Check, color: '#d7f45c', shape: 'circle', label: 'Follow-through' },
  { icon: FileText, color: '#abc4d6', shape: 'circle', label: 'Notes' },
  { icon: ShieldCheck, color: '#bfe2fa', shape: 'square-flat', label: 'Control' },
  { icon: Sparkles, color: '#efc285', shape: 'diamond', label: 'AI' },
];

function openOrbit(el: HTMLElement, p: number) {
  el.style.setProperty('--orbit-p', String(p));
  el.style.setProperty('--open', String(smooth((p-.08)/.78)));
}

export function KaeluneIntro() {
  const ref = useScene(openOrbit);
  return (
    <section ref={ref} id="what-is-kaelune" className="kaelune-intro" aria-labelledby="what-is-kaelune-title">
      <div className="loopsii-intro-grid">
        <span className="loopsii-hand">What is KAELUNE?</span>
        <h2 id="what-is-kaelune-title">
          KAELUNE is an AI company based in India. We build tools that turn scattered notes, requests and decisions into a plan you can act on.
        </h2>

        <div className="loopsii-orbit-stage" aria-hidden="true">
          <div className="loopsii-orbit-ring" aria-hidden="true">
            {ORBIT_ITEMS.map((item, i) => {
              const Icon = item.icon;
              const angle = i * 45 - 90;
              return (
                <div
                  key={item.label}
                  className={`loopsii-sat loopsii-sat-${item.shape}`}
                  style={
                    {
                      '--angle': `${angle}deg`,
                      '--sat-bg': item.color,
                    } as CSSProperties
                  }
                >
                  <div className="loopsii-sat-inner">
                    <Icon size={20} strokeWidth={1.85} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="loopsii-core kaelune-core" aria-hidden="true">
            <Emblem />
          </div>
        </div>

        <p className="loopsii-side-note">
          Start with the words you already have. See what needs doing, check the details and decide what happens next.
        </p>
      </div>
    </section>
  );
}
