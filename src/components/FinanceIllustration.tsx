import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Calendar, Check, FileText, Folder, IndianRupee, Mail, Pause, Play, Receipt, Users } from 'lucide-react';
import { Emblem } from './BrandMark';
import { Reveal } from './Reveal';

const colors = ['var(--sky)','var(--sage)','var(--coral)','var(--lime)','var(--sand)','var(--blue)','var(--mint)'];
const shapes = ['leaf','disc','half','angle','arch','block','cut','diamond','wave','empty'];
const icons = [Calendar,Check,FileText,Users,Receipt,Folder,Mail,IndianRupee];

export function FinanceIllustration() {
  const panel = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [phase,setPhase] = useState(0);
  useEffect(()=>{
    if (paused) return;
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry])=>{
      window.clearInterval(timer);
      if (entry.isIntersecting) {
        timer = window.setInterval(()=>{
          if (!media.matches && !document.hidden) setPhase(n=>(n+1)%10);
        },3200);
      }
    });
    observer.observe(panel.current!);
    return ()=>{observer.disconnect(); window.clearInterval(timer);};
  },[paused]);

  return (
    <section ref={panel} className="finance-illustration" data-paused={paused} id="perspective">
      <div className="tile-frame" aria-hidden="true">
        <span>Clients</span><span>Documents</span><span>Review</span><span>Billing</span>
        <div className="finance-tiles">
          {Array.from({length:33},(_,i)=>{
            const shape = shapes[(i*7+Math.floor(i/4)+phase*(i%3+1))%shapes.length];
            const color = colors[(i*3+Math.floor(i/3)+phase)%colors.length];
            return (
              <div key={i} style={{'--n':(i*7)%11} as CSSProperties}>
                {i===16 ? <div className="tile-core"><Emblem/></div>
                  : <div className={'geometry '+shape} style={{backgroundColor:color}}/>}
              </div>
            );
          })}
        </div>
      </div>
      <div className="perspective-grid">
        <div className="sketch-label">Why CA CRM</div>
        <Reveal><h2>Which documents do you still need from your client?</h2></Reveal>
        <div className="finance-orbit" aria-hidden="true">
          <div className="orbit-logo"><Emblem/></div>
          <div className="orbit-ring">
            {icons.map((Icon,i)=><div key={i} style={{'--angle':i*45+'deg','--tone':colors[i%7]} as CSSProperties}><Icon/></div>)}
          </div>
        </div>
        <Reveal><p>In a busy practice, the answer can be buried in messages. Mark what’s arrived in CA CRM and it drafts a reminder for just the documents you still need.</p></Reveal>
        <button className="pause-tiles" aria-label={paused?'Play illustration':'Pause illustration'} onClick={()=>setPaused(!paused)}>
          {paused ? <Play size={17}/> : <Pause size={17}/>}
        </button>
      </div>
    </section>
  );
}
