import { useEffect, useRef, type CSSProperties } from 'react';

const FRICTION_CARDS = [
  { col: 1, row: 1, color: '#a8bea4', title: 'Chat threads', sub: 'Requests buried in replies', meta: 'Always on' },
  { col: 3, row: 1, color: '#abc4d6', title: 'Voice memos', sub: 'Ideas never turned to notes', meta: 'Unorganised' },
  { col: 2, row: 2, color: '#d7f45c', title: 'Notes apps', sub: 'Decisions lost in folders', meta: 'Scattered' },
  { col: 4, row: 2, color: '#e99670', title: 'Reminders', sub: 'Overlapping deadlines', meta: 'Manual' },
  { col: 1, row: 3, color: '#bfe2fa', title: 'Email inbox', sub: 'Follow-ups left in drafts', meta: 'Delayed' },
  { col: 3, row: 3, color: '#efc285', title: 'Browser tabs', sub: 'Constant context switching', meta: 'Draining' },
];

export function WhyExistsGrid() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add('is-shown');
      },
      { threshold: 0.16 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="why-sakhi" className="why-grid-section" aria-labelledby="why-sakhi-title">
      <div className="why-grid-head">
        <span className="loopsii-hand">Why KAELUNE exists</span>
        <h2 id="why-sakhi-title">Your work gets scattered.</h2>
      </div>

      <div className="why-matrix">
        <div className="why-matrix-cards">
          {FRICTION_CARDS.map((card, idx) => (
            <article
              key={card.title}
              className="why-card"
              style={
                {
                  '--col': card.col,
                  '--row': card.row,
                  '--delay': `${idx * 105}ms`,
                } as CSSProperties
              }
            >
              <span className="why-card-dot" style={{ backgroundColor: card.color }} aria-hidden="true" />
              <strong>{card.title}</strong>
              <p>{card.sub}</p>
              <small>{card.meta}</small>
            </article>
          ))}
        </div>

        <div className="why-matrix-stats">
          <div className="why-stat why-stat-anchor">
            <strong>One call can leave work in six places.</strong>
            <p>We’re building Sakhi to bring the decisions and open questions together, so you can pick up where you left off.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
