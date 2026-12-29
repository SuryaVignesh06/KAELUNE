import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Mail, MousePointer2, Sparkles } from 'lucide-react';
import { Workday, day } from './Workday';
import { PaperScene } from './PracticeStory';
import { useOpenExample } from './PracticeDesk';
import { examples, rupees } from '../data/practice';

const stories = [
  { job:3, color:'var(--blue)', title:'See which fees are still due.', body:'Ananya’s return is complete. Her invoice is still open. Record a sample payment to see how it changes the practice balance.',
    points:['Agreed fees by client','Paid and outstanding invoices','Undo a payment entry'], action:'Open the invoice' },
  { job:1, color:'var(--mint)', title:'Ask for just the missing files.', body:'Fern Studio has sent its sales register. The draft reminder asks for the purchase register and credit notes that are still missing.',
    points:['Service-specific checklists','Progress for each client','Copy a reminder for review'], action:'Check the GST file' },
  { job:2, color:'var(--coral)', title:'Give each review an owner.', body:'Dev is reviewing the audit papers for Lotus Textiles. See what’s arrived, adjust the target date or hand the review to another teammate.',
    points:['Assigned reviewer','Internal target date','Filter by stage'], action:'Review the audit' },
  { view:0, color:'var(--sage)', title:'Pick up where you left off.', body:'Check off the first item on Mira’s list. Hide the widget while you work, then open it to see what’s left.',
    points:['A short list for today','Task times at a glance','Progress kept while the page is open'], action:'Try the task list' },
  { view:1, color:'var(--sand)', title:'Find the decision in the notes.', body:'The morning check-in covered two clients. Sakhi’s example shows who took the audit and who agreed to follow up on the invoice.',
    points:['A sample meeting summary','Decisions with names attached','A link to the follow-up draft'], action:'Read the notes' },
  { view:2, color:'var(--sky)', title:'Read the reply before it goes out.', body:'Start with a short message about Ananya’s invoice. Check the wording, then copy it if it’s useful. Nothing leaves the preview automatically.',
    points:['Named recipient','A prepared draft','Copy only when you choose'], action:'Review the draft' },
];

function Gauge(){
  const paid=examples.filter(job=>job.stage===4).reduce((n,job)=>n+job.fee,0);
  const open=examples.filter(job=>job.stage===3).reduce((n,job)=>n+job.fee,0);
  const part=100*paid/(paid+open);
  return <div className="mini-surface fees">
    <b>Sample invoices</b>
    <svg viewBox="0 0 400 218">
      <path d="M35 191 A165 165 0 0 1 365 191" stroke="#dededc" strokeWidth="46" fill="none"/>
      {([['#a4c6e0',100],['#7ec4ac',part]] as const).map(([c,n])=>
        <path key={c} className="arc" d="M35 191 A165 165 0 0 1 365 191" pathLength="100" stroke={c} strokeDasharray={n+' 100'} strokeWidth="46" fill="none"/>)}
      <path d="M0 191H400" stroke="#999" strokeDasharray="2 3"/>
      <g className="dial" style={{'--angle':part*1.8+'deg'} as CSSProperties}>
        <path d="M200 191H4" stroke="#25313a" strokeDasharray="2 3"/><circle cx="10" cy="191" r="5"/>
      </g>
      <circle cx="200" cy="191" r="4" fill="#888"/>
      <rect x="103" width="194" y="103" height="69" rx="25" fill="#f4f4f1"/>
      <text x="200" y="141" fontSize="41" textAnchor="middle" fontWeight="640">{rupees(paid+open)}</text>
      <text x="200" y="163" fontSize="16" textAnchor="middle">invoiced</text>
    </svg>
    <div><span>Paid {rupees(paid)}</span><span>Due {rupees(open)}</span></div>
  </div>
}

function WidgetArt({view}:{view:number}){
  if(view===0) return <div className="mini-surface mini-planner">
    <b>Today <small>09:30</small></b>
    {['Check Fern Studio’s files','Review the audit notes','Follow up with Ananya'].map((line,i)=>
      <div className="mini-line" key={line}><i>{!i && <Check/>}</i>{line}<small>{['09:30','11:00','14:00'][i]}</small></div>)}
    <div className="mini-meter"><i/></div><MousePointer2 className="demo-pointer" fill="#101010"/>
  </div>;
  if(view===1) return <div className="mini-surface mini-notes">
    <b>Team check-in <small>10:00</small></b>
    <div className="voice-bars">{Array.from({length:52},(_,i)=><i key={i} style={{height:(18+70*Math.abs(Math.sin(i*.8)*Math.cos(i*.19)))+'%',animationDelay:i*28+'ms'}}/>)}</div>
    <div className="mini-line"><span>Dev</span>Review the audit papers</div>
    <div className="mini-line"><span>Mira</span>Follow up on the invoice</div>
  </div>;
  return <div className="mini-surface mini-letter">
    <b><Mail/> For Ananya <small>Unsent</small></b>
    <div>{['Hi Ananya,','I’m checking in on the invoice for','your income tax return. When','can we expect payment?'].map(line=><span key={line}>{line}</span>)}</div>
    <strong><Sparkles/> Draft for review</strong>
  </div>;
}

function Feature({item,index,total}:{item:typeof stories[number];index:number;total:number}){
  const openExample=useOpenExample();
  const ref=useRef<HTMLElement>(null);
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>{
      ref.current?.classList.toggle('playing',entry.isIntersecting);
    },{rootMargin:'0px 0px -18% 0px'});
    observer.observe(ref.current!);
    return ()=>observer.disconnect();
  },[]);
  return <article className="feature-leaf" ref={ref} style={{'--index':index,'--tone':item.color} as CSSProperties}>
    <div className="leaf-text">
      <div><span>{index+1}/{total}</span>{item.job?'CA CRM':'Sakhi'}</div>
      <h3>{item.title}</h3><p>{item.body}</p>
      <Link to={item.job?'#workspace':'#sakhi-'+item.view} onClick={()=>{if(item.job) openExample(item.job);}}>{item.action}<ArrowUpRight size={17}/></Link>
      <ul>{item.points.map(point=><li key={point}>{point}</li>)}</ul>
    </div>
    <div className="leaf-art" aria-hidden="true">
      {item.job===3?<Gauge/>:item.job?<PaperScene scene={item.job-1}/>:<WidgetArt view={item.view!}/>}
    </div>
  </article>
}

export function Features({product}:{product?:'crm'|'sakhi'}){
  const [active,setActive]=useState(0);
  const list=product==='crm'?stories.slice(0,3):product==='sakhi'?stories.slice(3):stories;
  return <section className="feature-book" id="workflow">
    <div className="studio-heading"><span>{product==='crm'?'Inside CA CRM':product==='sakhi'?'Inside Sakhi':'CA CRM in action'}</span>
      <h2>{product==='crm'?'From client files to fees.':product==='sakhi'?'From a task to a reply.':'A day at a CA practice.'}</h2>
    </div>
    {!product && <Workday active={active} select={setActive}/>}
    <div className={'feature-stack'+(product?'':' day-selection')} aria-live={product?'off':'polite'}>
      {!product ? <Feature key={active} item={stories[day[active].scene]} index={active} total={day.length}/> : list.map((item,index)=><Feature key={item.title} item={item} index={index} total={list.length}/>)}
    </div>
  </section>
}
