import { BatteryFull, CalendarDays, Check, ChevronRight, Copy, FileText, Minus, Monitor, Sparkles, Wifi } from 'lucide-react';
import { TourFrame, TourTip } from './Tour';
import { useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { ProductIntro } from './ProductIntro';
import { Robot } from './Robot';

const tasks = [
  ['Check Fern Studio’s files', '9:30'],
  ['Review the audit notes', '11:00'],
  ['Follow up with Ananya', '14:00'],
];
const views = ['Today', 'Notes', 'Draft'];
const message = 'Hi Ananya, just checking in on the invoice for your income tax return. Could you confirm when we can expect payment? Thanks, Mira.';

export function SakhiCard() {
  return (
    <div className="sakhi-card" aria-hidden="true">
      <div><Sparkles/>Sakhi <span>Desktop widget</span></div>
      <Robot guide scene={2}/>
      <strong>Good morning, Mira.</strong>
      <div className="mini-job"><CalendarDays/>Team check-in <span>10:00</span></div>
      <div className="mini-job"><FileText/>Audit notes <span>Review</span></div>
    </div>
  );
}

function WidgetDemo() {
  const [view, setView] = useState(0);
  const [done, setDone] = useState<number[]>([]);
  const [minimized, setMinimized] = useState(false);
  const [copied, setCopied] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);

  const {hash,key} = useLocation();
  useEffect(()=>{
    const match = /^#sakhi-([012])$/.exec(hash);
    if (match) show(Number(match[1]));
  },[hash,key]);

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied('Draft copied');
    } catch { setCopied('Select the text to copy'); }
  }
  function show(index:number) {
    setMinimized(false);
    setView(index);
    setCopied('');
  }
  return (
    <TourFrame id="widget-preview">
    <div className="widget-desktop">
      {views.map((label,i)=><span className="widget-anchor" key={label} id={'sakhi-'+i}/>)}
      <div className="desktop-strip"><Monitor size={17}/> Desktop preview <Wifi size={16}/><BatteryFull size={18}/></div>
      <div className="widget-center">
        <div className="widget" hidden={minimized}>
          <div className="widget-head">
            <Robot guide scene={view} paused={minimized}/>
            <div><strong>Sakhi</strong><small>{['Your morning plan','From the team call','For your review'][view]}</small></div>
            <button onClick={()=>{setMinimized(true);toggle.current?.focus();}} aria-label="Minimize Sakhi"><Minus size={19}/></button>
          </div>
          <div className="widget-tabs" role="group" aria-label="Widget view">
            {views.map((label,i)=><button key={label} aria-pressed={i===view} onClick={()=>show(i)}>{label}</button>)}
          </div>
          <div className="widget-body" key={view}>
            {view === 0 && <>
              <small aria-live="polite">{done.length === tasks.length ? 'All caught up' : (tasks.length - done.length) + ' tasks left'}</small>
              {tasks.map(([task,time],i)=>
                <button key={task} className="widget-item" aria-pressed={done.includes(i)}
                  onClick={()=>setDone(prev=>prev.includes(i) ? prev.filter(n=>n!==i) : [...prev,i])}>
                  <span>{done.includes(i) && <Check size={14}/>}</span><span>{task}</span><time>{time}</time>
                </button>)}
            </>}
            {view === 1 && <>
              <small>10:00 · Team check-in</small>
              <p>Dev will review the Lotus Textiles audit. Mira will follow up with Ananya about the outstanding invoice.</p>
              <button className="widget-next" onClick={()=>show(2)}>See the follow-up draft <ChevronRight size={16}/></button>
            </>}
            {view === 2 && <>
              <small>To Ananya · Unsent</small><p>{message}</p>
              <button className="widget-next" onClick={copyDraft} aria-live="polite"><Copy size={15}/>{copied || 'Copy draft'}</button>
            </>}
          </div>
        </div>
      </div>
      <button className="widget-launcher" ref={toggle} aria-expanded={!minimized} onClick={()=>setMinimized(!minimized)}>
        <Sparkles size={18}/> {minimized ? 'Open Sakhi' : 'Hide widget'}
      </button>
    </div>
    <TourTip product="sakhi" step={view} onStep={show}/>
    </TourFrame>
  );
}

export function DesktopWidget() {
  return (
    <section className="widget-section standalone" id="sakhi">
      <ProductIntro product="sakhi" standalone/>
      <WidgetDemo/>
      <p className="preview-caption">This browser preview uses sample notes and prepared replies. It can’t read your inbox or send messages.</p>
    </section>
  );
}
