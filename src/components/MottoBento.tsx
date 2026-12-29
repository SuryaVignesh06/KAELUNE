import { useEffect, useRef } from 'react';

const MOTTO_CARDS = [
  {
    color: '#c9e5f7',
    title: 'Listen in plain words',
    body: 'Drop rough thoughts or speak naturally—no rigid prompt syntax required.',
    motif: 'discs',
  },
  {
    color: '#abc4d6',
    title: 'One calm desktop island',
    body: 'Stays tucked away while you focus and wakes the moment you call “Hey Sakhi”.',
    motif: 'star',
  },
  {
    color: '#ef9a73',
    title: 'Separate fact from guess',
    body: 'Decisions stay clear and open questions remain marked instead of guessed over.',
    motif: 'rule',
  },
  {
    color: '#ccf05d',
    title: 'Approve before it leaves',
    body: 'Every draft stays paused for your review and copies only when you decide.',
    motif: 'arcs',
  },
  {
    color: '#b7cbb4',
    title: 'Keep context focused',
    body: 'Carry only what the active task needs rather than noisy, endless history.',
    motif: 'nested',
  },
  {
    color: '#f0ca91',
    title: 'Ship when it’s ready',
    body: 'Sakhi opens by the end of Jan 2027. CA CRM launches by the end of Feb 2027.',
    motif: 'bars',
  },
];

function CardMotif({ motif }: { motif: string }) {
  if (motif === 'discs') {
    return (
      <div className="motif-discs" aria-hidden="true">
        <i /><i /><i /><i /><i />
      </div>
    );
  }
  if (motif === 'star') {
    return (
      <svg className="motif-star" viewBox="0 0 100 100" aria-hidden="true">
        <path
          fill="#0a0a0a"
          d="M42 6h16v30l26-15 8 14-26 15 26 15-8 14-26-15v30H42V64L16 79 8 65l26-15L8 35l8-14 26 15V6Z"
        />
      </svg>
    );
  }
  if (motif === 'rule') {
    return (
      <div className="motif-rule" aria-hidden="true">
        <span />
      </div>
    );
  }
  if (motif === 'arcs') {
    return (
      <div className="motif-arcs" aria-hidden="true">
        <i /><i /><i />
      </div>
    );
  }
  if (motif === 'nested') {
    return (
      <div className="motif-nested" aria-hidden="true">
        <i /><i /><i />
      </div>
    );
  }
  return (
    <div className="motif-bars" aria-hidden="true">
      <i /><i /><i /><i />
    </div>
  );
}

export function MottoBento() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle('is-active', entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="our-motto" className="motto-section" aria-labelledby="motto-title">
      <div className="motto-header">
        <span className="loopsii-hand">Our main principles</span>
        <h2 id="motto-title">Everything calm software needs, without the noise.</h2>
      </div>

      <div className="motto-layout">
        <div className="motto-sticky">
          <span className="motto-pill">HOW WE BUILD</span>
          <h3>Turn scattered days into clear next steps.</h3>
          <p>
            Start with ordinary friction, shape it into a structure you can verify, and keep human
            judgment in charge of every final step.
          </p>
        </div>

        <div className="motto-grid">
          {MOTTO_CARDS.map((card) => (
            <article
              key={card.title}
              className="motto-card"
              style={{ backgroundColor: card.color }}
            >
              <div>
                <h4>{card.title}</h4>
                <p>{card.body}</p>
              </div>
              <CardMotif motif={card.motif} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
