import { ArrowUpRight, Check, FileText, Send, Sun, Sunset } from 'lucide-react';
import { useEffect, useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { SAKHI_SCENARIOS } from '../data/sakhi';
import { Reveal } from './Reveal';
import { Robot } from './Robot';

const questions = ['Who’s sending the copy?', 'Was it Friday?', 'Which draft?', 'Who’s on support?', 'Did we agree on that?', 'Where are my notes?', 'What do I tell the team?'];

export function MeetingScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const panel = ref.current!;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const rect = panel.getBoundingClientRect();
      const enter = Math.max(0, Math.min(1, (innerHeight - rect.top) / (innerHeight * .85)));
      const exit = Math.max(0, Math.min(1, -rect.top / (rect.height * .7)));
      panel.style.setProperty('--enter', String(enter));
      panel.style.setProperty('--exit', String(exit));
    };
    const update = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <div className="meeting-scene" ref={ref}>
      <div className="meeting-board">
        <Robot scene={0} />
        <div className="meeting-guide">
          <p>One meeting.<br />Seven questions.</p>
          <div className="questions-cloud">
            {questions.map((q,i) => (
              <span key={q} style={{'--i': i, '--drift': i%2 ? -1 : 1} as CSSProperties}>{q}</span>
            ))}
          </div>
          <p>What goes in<br />the follow-up?</p>
        </div>
      </div>
    </div>
  );
}

const features = [
  {
    title: 'Plan a busy morning', color: 'sky',
    copy: 'Decide which replies can wait, group errands into one trip and leave room to focus.',
    points: ['Two urgent replies', 'One block of quiet time', 'A single errand route'],
  },
  {
    title: 'Make sense of meeting notes', color: 'lime',
    copy: 'See what the team agreed on, what still needs an answer and who owns the next step.',
    points: ['Decisions in plain language', 'Open questions kept visible', 'Missing owners flagged'],
  },
  {
    title: 'Learn in short sessions', color: 'coral',
    copy: 'Fit a new subject into four evenings. Each session ends with a question you can answer in your own words.',
    points: ['45 minutes per evening', 'A practical example each day', 'A quick check for understanding'],
  },
  {
    title: 'Draft a difficult reply', color: 'sage',
    copy: 'Decline extra work while keeping the relationship warm. Start with a draft you can edit before you share it.',
    points: ['State the decision early', 'Keep the tone respectful', 'Review before sharing'],
  },
];

function Example({ index }: { index: number }) {
  if (index === 0) return (
    <div className="sample schedule">
      <h4>Your morning <Sun /></h4>
      {['Reply to two messages', 'Confirm appointment', 'Focus time', 'Pick up parcel'].map((name,i) =>
        <div key={name}><time>{['09:10','09:30','10:00','11:45'][i]}</time><span>{name}</span></div>
      )}
    </div>
  );
  if (index === 1) return (
    <div className="sample brief">
      <h4>Team brief <FileText /></h4>
      <div><b>Decided</b> Start with onboarding</div>
      <div><b>Open</b> Support handoff date</div>
      <div><b>Next</b> Assign a reviewer</div>
    </div>
  );
  if (index === 2) return (
    <div className="sample lessons">
      <h4>Four evenings <Sunset /></h4>
      {['Income statements','Balance sheets','Cash flow','Putting it together'].map((item,i) =>
        <div key={item}><span>0{i+1}</span>{item}<Check size={15} /></div>
      )}
    </div>
  );
  return (
    <div className="sample letter">
      <h4>Draft reply <Send /></h4>
      <p>Thanks for thinking of me. I can’t take on the extra work right now, but I’d be happy to revisit it once this milestone wraps up.</p>
      <small>Draft · Unsent</small>
    </div>
  );
}

export function CompanyLinks() {
  return (
    <div className="company-links">
      <div><p className="hand">Inside KAELUNE</p><h2>How we build.</h2></div>
      {[
        ['/about', 'Our story', 'Why we started with everyday tasks.', 'blue'],
        ['/innovation/responsible-ai', 'Your control', 'Where we plan to ask for approval.', 'lime'],
        ['/innovation/technology', 'Technology', 'How we break a request into steps.', 'coral'],
      ].map(([to, title, text, color], i) => (
        <Reveal key={to} delay={i * 100}>
          <Link to={to} style={{background: `var(--${color})`}}>
            <h3>{title}</h3>
            <p>{text}</p>
            <svg viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
              {i === 0 && Array.from({length: 12},(_,n) => <ellipse key={n} cx="50" cy="27" rx="8" ry="26" transform={`rotate(${n*30} 50 50)`}/>)}
              {i === 1 && [0,90,180,270].map(n => <path key={n} transform={`rotate(${n} 50 50)`} d="M5 5H41L31 15 47 31 31 47 15 31 5 41Z"/>)}
              {i === 2 && <path d="M2 2H17A33 33 0 0 0 83 2H98V98H83A33 33 0 0 0 17 98H2Z" />}
            </svg>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

export function FeatureStack() {
  return (
    <section className="features" id="features">
      <Reveal>
        <p className="hand">Explore the preview</p>
        <h2>Four tasks to try<br />with Sakhi.</h2>
      </Reveal>
      <div className="deck">
        {features.map((item,i) => (
          <article key={item.title} className="feature-sheet"
            style={{'--i':i,'--card':`var(--${item.color})`} as CSSProperties}>
            <div className="sheet-copy">
              <span className="hand">{i+1}/4</span>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <ul>{item.points.map(p => <li key={p}>{p}</li>)}</ul>
              <Link to={`/products/sakhi?example=${SAKHI_SCENARIOS[i].id}#demo`}>
                Try this example <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="sheet-art">
              <Reveal><Example index={i} /></Reveal>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
