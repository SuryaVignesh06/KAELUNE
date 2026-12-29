import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Mail, MousePointer2, Sparkles } from 'lucide-react';

const stories = [
  {
    view: 0,
    color: 'var(--sage)',
    title: 'Pick up where you left off.',
    body: 'Check off the first item on Mira’s list. Hide the widget while you work, then open it to see what’s left.',
    points: ['A short list for today', 'Task times at a glance', 'Progress kept while the page is open'],
    action: 'Try the task list',
  },
  {
    view: 1,
    color: 'var(--sand)',
    title: 'Find the decision in the notes.',
    body: 'The morning check-in covered two priorities. Sakhi’s example separates what’s settled from who owns the next step.',
    points: ['A sample meeting summary', 'Decisions with names attached', 'A link to the follow-up draft'],
    action: 'Read the notes',
  },
  {
    view: 2,
    color: 'var(--sky)',
    title: 'Read the reply before it goes out.',
    body: 'Start with a short message for Rohan. Check the wording, then copy it if it’s useful. Nothing leaves the preview automatically.',
    points: ['Named recipient', 'A prepared draft', 'Copy only when you choose'],
    action: 'Review the draft',
  },
];

function WidgetArt({ view }: { view: number }) {
  if (view === 0) {
    return (
      <div className="mini-surface mini-planner">
        <b>Today <small>09:30</small></b>
        {['Confirm Thursday’s agenda', 'Review project notes', 'Follow up with Rohan'].map((line, i) => (
          <div className="mini-line" key={line}>
            <i>{!i && <Check />}</i>{line}<small>{['09:30', '11:00', '14:00'][i]}</small>
          </div>
        ))}
        <div className="mini-meter"><i /></div>
        <MousePointer2 className="demo-pointer" fill="#101010" />
      </div>
    );
  }
  if (view === 1) {
    return (
      <div className="mini-surface mini-notes">
        <b>Team check-in <small>10:00</small></b>
        <div className="voice-bars">
          {Array.from({ length: 52 }, (_, i) => (
            <i key={i} style={{ height: (18 + 70 * Math.abs(Math.sin(i * 0.8) * Math.cos(i * 0.19))) + '%', animationDelay: i * 28 + 'ms' }} />
          ))}
        </div>
        <div className="mini-line"><span>Dev</span>Share final prototype link</div>
        <div className="mini-line"><span>Mira</span>Follow up with Rohan</div>
      </div>
    );
  }
  return (
    <div className="mini-surface mini-letter">
      <b><Mail /> For Rohan <small>Unsent</small></b>
      <div>
        {['Hi Rohan,', 'Following up on the notes from', 'this morning’s call. Can we', 'lock the schedule by Thursday?'].map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
      <strong><Sparkles /> Draft for review</strong>
    </div>
  );
}

function Feature({ item, index, total }: { item: typeof stories[number]; index: number; total: number }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      ref.current?.classList.toggle('playing', entry.isIntersecting);
    }, { rootMargin: '0px 0px -18% 0px' });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="feature-leaf" ref={ref} style={{ '--index': index, '--tone': item.color } as CSSProperties}>
      <div className="leaf-text">
        <div><span>{index + 1}/{total}</span>Sakhi</div>
        <h3>{item.title}</h3>
        <p>{item.body}</p>
        <Link to={'/products/sakhi#sakhi-' + item.view}>{item.action}<ArrowUpRight size={17} /></Link>
        <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
      </div>
      <div className="leaf-art" aria-hidden="true">
        <WidgetArt view={item.view} />
      </div>
    </article>
  );
}

export function Features() {
  return (
    <section className="feature-book" id="workflow">
      <div className="studio-heading">
        <span>Inside Sakhi Beta</span>
        <h2>From a task to a reply.</h2>
        <p>Test the browser preview with sample notes before the desktop release.</p>
      </div>
      <div className="feature-stack">
        {stories.map((item, index) => (
          <Feature key={item.title} item={item} index={index} total={stories.length} />
        ))}
      </div>
    </section>
  );
}
