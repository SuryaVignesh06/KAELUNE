import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef, useState, type CSSProperties } from 'react';

const areas = [
  ['Product design', 'Make the next step clear.', 'We start with questions people ask during a busy day. What matters right now? What needs review? We put the answers next to the task so you can act on them.', 'var(--sky)'],
  ['AI development', 'Keep the source in sight.', 'We’re exploring ways to turn rough meeting notes into a useful draft. A key test for Sakhi is whether a reader can tell a confirmed decision from an open question.', 'var(--coral)'],
  ['Engineering', 'Build for interruptions.', 'A call can interrupt a task at any time. In our Sakhi preview, you can close the widget, return to the same view and find the tasks you checked off still marked as done.', 'var(--mint)'],
  ['Restraint', 'Quiet software endures.', 'Every screen earns its place. Instead of flooding your desk with alerts and extra dashboards, our tools stay tucked away until a decision genuinely needs you.', 'var(--sand)'],
  ['Product testing', 'Leave room for corrections.', 'We look at what happens when plans shift or wording needs work. Every draft stays editable and paused until you explicitly approve it.', 'var(--sage)'],
];

function Portrait({ index }: { index: number }) {
  const skin = ['#b96540', '#dc9465', '#a95938', '#d68355', '#9c513e'][index];
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" fill="#141923">
      <rect width="100" height="100" fill={areas[index][3]} />
      {index % 2 === 0 ? (
        <><ellipse cx="49" cy="48" rx="31" ry="36" />{index === 0 && <circle cx="29" cy="17" r="15" />}</>
      ) : (
        <path d="M25 49Q11 11 37 13Q54 -2 78 17Q85 36 73 49Z" />
      )}
      <path d="M7 102Q10 75 50 74Q90 75 93 102" fill={index % 2 ? '#193d40' : '#fffdf5'} />
      <path fill={skin} d="M41 62V77Q50 91 59 77V62Z" />
      <g className="face">
        <path fill={skin} d="M28 36Q26 19 50 18T72 36V43C83 36 84 55 72 54Q68 72 51 72T28 54C16 56 17 38 28 43Z" />
        <path d={['M25 47Q42 39 50 21Q60 38 75 42L71 19L44 12L26 24Z', 'M24 43L35 30Q56 42 77 25L60 10L30 14Z', 'M23 47L31 28L40 35L50 26L59 33L68 26L76 48L75 20L41 10L26 24Z', 'M22 41Q35 35 37 22Q53 37 75 34L70 16L28 16Z', 'M24 49Q29 36 39 34Q68 38 71 18L43 9L25 25Z'][index]} />
        <g className="eyes"><ellipse cx="42" cy="45" rx="2" ry="3" /><ellipse cx="62" cy="45" rx="2" ry="3" /></g>
        <g stroke="#141923" strokeWidth="1.7" strokeLinecap="round" fill="none">
          <path d="M52 46L55 53L51 54M46 59Q51 64 58 58" />
          {index % 2 === 1 && <><circle cx="41" cy="45" r="9" /><circle cx="63" cy="45" r="9" /><path d="M50 45H54" /></>}
        </g>
      </g>
    </svg>
  );
}

export function Team() {
  const [active, setActive] = useState(0);
  const start = useRef<number | null>(null);
  const move = (n: number) => setActive((i) => (i + n + areas.length) % areas.length);
  return (
    <section
      id="team"
      className="team-section"
      aria-label="Our team"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') move(-1);
        if (e.key === 'ArrowRight') move(1);
      }}
    >
      <div className="studio-heading">
        <span>Our team</span>
        <h2>Building AI in India.</h2>
        <p>We’re KAELUNE—focused on calm, practical software designed for real working days.</p>
      </div>
      <div
        className="team-track"
        onPointerDown={(e) => { start.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={(e) => {
          if (start.current !== null && Math.abs(start.current - e.clientX) > 38) move(start.current > e.clientX ? 1 : -1);
          start.current = null;
        }}
      >
        <div className="team-guides" aria-hidden="true"><i /><i /><i /><i /></div>
        {areas.map(([label, heading, text], i) => {
          const radius = Math.floor(areas.length / 2);
          const offset = (i - active + areas.length + radius) % areas.length - radius;
          return (
            <article key={label} className="team-note" aria-hidden={!!offset} style={{ '--offset': offset } as CSSProperties}>
              <div className="team-paper">
                <div className="team-photo"><Portrait index={i} /></div>
                <div><h3>{heading}</h3><p>{text}</p></div>
              </div>
              <div className="team-sign"><strong>{label}</strong><small>KAELUNE</small></div>
            </article>
          );
        })}
      </div>
      <div className="team-controls">
        <button aria-label="Previous team card" onClick={() => move(-1)}><ArrowLeft /></button>
        <div aria-live="polite" aria-atomic="true">
          <span key={active}>0{active + 1}</span> / {String(areas.length).padStart(2, '0')}
          <span className="sr-only"> {areas[active][0]}</span>
        </div>
        <button aria-label="Next team card" onClick={() => move(1)}><ArrowRight /></button>
      </div>
    </section>
  );
}
