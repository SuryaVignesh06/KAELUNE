import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { CalendarDays, ClipboardCheck, Clock, FileText, ListChecks, Mail, MessageCircle, Pencil } from 'lucide-react';
import { Emblem } from './BrandMark';
import { Reveal } from './Reveal';

const topics = ['notes', 'plans', 'meetings', 'drafts'];
const icons = [CalendarDays, FileText, ListChecks, Clock, Mail, ClipboardCheck, MessageCircle, Pencil];
const patterns = [
  'sgl tcqdnsa',
  ' odatbsqggl',
  'gbttlpcsd a',
];
const colors = ['sky','sage','coral','lime','sand','sage','lime','coral','sand','blue','lime','sand','lime','sky','coral','sky','coral','sky','sage','sage','lime','blue','sage','lemon','sand','sage','coral','sage','lemon','sky','lime','coral','lemon'];

function TileField({ phase }: { phase: number }) {
  return (
    <div className="tile-field" aria-hidden="true">
      <div className="tile-window">
        {patterns.map((row,y) => (
          <div className="tile-row" key={y}>
            {[...row].map((_, x) => {
              const i = y*11 + x;
              const symbol = i === 16;
              const pos = (x + phase * (y === 1 ? 9 : 2)) % 11;
              const type = symbol ? 'o' : patterns[(y + phase) % 3][pos];
              return (
                <div className="tile" key={i} style={{'--order': (i * 7) % 13} as CSSProperties}>
                  <div className={`shape shape-${type.trim()}`}
                    style={{ backgroundColor: symbol ? 'var(--coral)' : `var(--${colors[(pos + 11*y + 3*phase) % colors.length]})` }}>
                    {symbol && <Emblem />}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <span className="axis axis-a">Notes</span>
      <span className="axis axis-b">Planning</span>
      <span className="axis axis-c">Learning</span>
      <span className="axis axis-d">Communication</span>
    </div>
  );
}

export function HomeHero() {
  const [phase, setPhase] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLDivElement>(null);
  const [opening] = useState(() => !location.hash && window.scrollY < 10);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const timer = setInterval(() => {
      if (!media.matches && !document.hidden && window.scrollY < innerHeight) {
        setPhase(p => (p + 1) % 12);
      }
    }, 3300);
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!ref.current || !intro.current) return;
      const progress = Math.min(1, Math.max(0, -ref.current.getBoundingClientRect().top / ref.current.offsetHeight));
      ref.current.style.setProperty('--travel', String(media.matches ? 0 : progress));
      intro.current.style.setProperty('--arrival', String(media.matches ? 1 : Math.min(1, progress * 1.4)));
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    media.addEventListener('change', request);
    return () => {
      clearInterval(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      media.removeEventListener('change', request);
    };
  }, []);

  return (
    <>
      {opening && <div className="curtain" aria-hidden="true"><div><Emblem /></div></div>}
      <header className="opening" ref={ref}>
        <div className="hero-words">
          <h1>
            <span className="sr-only">Sakhi, an AI assistant for your notes, plans, meetings and drafts.</span>
            <span aria-hidden="true">One AI for<br />your{' '}
              <span className="rotating-word" key={phase}>
                {[...topics[phase % topics.length]].map((letter,i) =>
                  <span key={i} style={{animationDelay: i * 38 + 'ms'}}>{letter}</span>)}
              </span>
            </span>
          </h1>
          <p>Meet Sakhi, an AI assistant in development at KAELUNE. Turn rough notes into a plan or a draft you can review.</p>
        </div>
        <div className="hero-drawing"><TileField phase={phase} /></div>
      </header>
      <section id="why-sakhi" className="graph-paper introduction" ref={intro}>
        <p className="hand">What is Sakhi?</p>
        <Reveal><h2>Sakhi helps you find the decisions, deadlines and open questions in your meeting notes, then drafts a follow-up for your team.</h2></Reveal>
        <div className="orbit-line">
          <div className="orbit" aria-hidden="true">
            <div className="orbit-center"><Emblem /></div>
            {icons.map((Icon,i) => (
              <span key={i} style={{'--angle': i * 45 + 'deg', '--tile-color': `var(--${colors[i]})`} as CSSProperties}>
                <Icon size={16} strokeWidth={2.6} />
              </span>
            ))}
          </div>
          <Reveal><p>You check the details, make changes and decide what to share. See how it works with a sample meeting below.</p></Reveal>
        </div>
      </section>
    </>
  );
}
