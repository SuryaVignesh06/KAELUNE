import { BatteryFull, CalendarDays, Check, ChevronRight, Copy, FileText, Minus, Monitor, Wifi } from 'lucide-react';
import { TourFrame, TourTip } from './Tour';
import { useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { ProductIntro } from './ProductIntro';
import { SakhiMascot } from './SakhiMascot';

const tasks = [
  ['Confirm Thursday’s agenda', '9:30'],
  ['Review project notes', '11:00'],
  ['Follow up with Rohan', '14:00'],
];
const views = ['Today', 'Notes', 'Draft'];
const message = 'Hi Rohan, following up on the notes from this morning’s call. Could you confirm if Thursday works for the final review? Thanks, Mira.';

export function SakhiCard() {
  return (
    <div className="sakhi-card" aria-hidden="true">
      <div>
        <SakhiMascot color="#111111" size={16} animated={false} />
        Sakhi <span>Beta</span>
      </div>
      <div className="sakhi-card-orb">
        <SakhiMascot color="#ffffff" size="56%" listening />
      </div>
      <strong>Good morning, Mira.</strong>
      <div className="mini-job"><CalendarDays />Team check-in <span>10:00</span></div>
      <div className="mini-job"><FileText />Project notes <span>Review</span></div>
    </div>
  );
}

function WidgetDemo() {
  const [view, setView] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [minimized, setMinimized] = useState(false);
  const [draft, setDraft] = useState(message);
  const [copied, setCopied] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);

  const { hash, key } = useLocation();
  useEffect(() => {
    const match = /^#sakhi-([012])$/.exec(hash);
    if (match) show(Number(match[1]));
  }, [hash, key]);

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied('Draft copied');
    } catch {
      setCopied('Select the text to copy');
    }
  }

  function show(index: number) {
    setMinimized(false);
    setView(index);
    setCopied('');
  }

  return (
    <TourFrame id="widget-preview">
      <div className="widget-desktop">
        {views.map((label, i) => <span className="widget-anchor" key={label} id={'sakhi-' + i} />)}
        <div className="desktop-strip"><Monitor size={17} /> Sakhi Beta · Sample data <Wifi size={16} /><BatteryFull size={18} /></div>
        <div className="widget-center">
          <div className="widget" hidden={minimized}>
            <div className="widget-head">
              <div className="widget-mascot-badge">
                <SakhiMascot color="#ffffff" size="62%" listening={!minimized} />
              </div>
              <div><strong>Sakhi <span className="beta-badge">Beta</span></strong><small>{['Your morning plan', 'From the team call', 'For your review'][view]}</small></div>
              <button onClick={() => { setMinimized(true); toggle.current?.focus(); }} aria-label="Minimize Sakhi"><Minus size={19} /></button>
            </div>
            <div className="widget-tabs" role="group" aria-label="Widget view">
              {views.map((label, i) => <button key={label} aria-pressed={i === view} onClick={() => show(i)}>{label}</button>)}
            </div>
            <div className="widget-body" key={view}>
              {view === 0 && (
                <>
                  <small aria-live="polite">{done.length === tasks.length ? 'All caught up' : (tasks.length - done.length) + ' tasks left'}</small>
                  {tasks.map(([task, time], i) => (
                    <button
                      key={task}
                      className="widget-item"
                      aria-pressed={done.includes(i)}
                      onClick={() => setDone((prev) => (prev.includes(i) ? prev.filter((n) => n !== i) : [...prev, i]))}
                    >
                      <span>{done.includes(i) && <Check size={14} />}</span><span>{task}</span><time>{time}</time>
                    </button>
                  ))}
                </>
              )}
              {view === 1 && (
                <>
                  <small>10:00 · Team check-in</small>
                  <p>Dev will share the final prototype link. Mira will follow up with Rohan to lock Thursday’s review.</p>
                  <button className="widget-next" onClick={() => show(2)}>See the follow-up draft <ChevronRight size={16} /></button>
                </>
              )}
              {view === 2 && (
                <>
                  <small>To Rohan · Unsent</small>
                  <textarea className="beta-draft" aria-label="Edit sample reply" value={draft} maxLength={500}
                    onChange={event => { setDraft(event.target.value); setCopied(''); }}/>
                  <button className="widget-next" disabled={!draft.trim()} onClick={copyDraft} aria-live="polite"><Copy size={15} />{copied || 'Copy draft'}</button>
                </>
              )}
            </div>
          </div>
        </div>
        <button className="widget-launcher" ref={toggle} aria-expanded={!minimized} onClick={() => setMinimized(!minimized)}>
          <SakhiMascot color="currentColor" size={16} animated={false} /> {minimized ? 'Open Sakhi' : 'Hide widget'}
        </button>
      </div>
      <TourTip step={view} onStep={show} />
    </TourFrame>
  );
}

export function DesktopWidget() {
  return (
    <section className="widget-section standalone" id="sakhi">
      <ProductIntro standalone />
      <WidgetDemo />
      <p className="preview-caption">Beta preview · Try sample tasks and edit a reply. This demo uses prepared examples, has no live AI connection and can’t send messages.</p>
    </section>
  );
}
