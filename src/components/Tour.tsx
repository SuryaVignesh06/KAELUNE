import { ArrowLeft, ArrowRight, Compass, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';
import { Emblem } from './BrandMark';

export function TourFrame({children, id}:{children:ReactNode; id?:string}) {
  const {ref,visible}=useReveal<HTMLDivElement>();
  return (
    <div className="tour-frame" ref={ref} data-ready={visible} id={id}>
      <div className="tour-palette" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>
      <div className="tour-glass">{children}</div>
    </div>
  );
}

const tours = {
  crm: [
    ['Fern Studio', 'GST return', 'Check what’s missing', 'Tick the files you have. Preview a reminder for the rest.'],
    ['Lotus Textiles', 'Tax audit', 'Plan the review', 'Check the owner and target date. You can change both before approval.'],
    ['Ananya Rao', 'Income tax return', 'Follow the fee', 'Record a sample payment and watch the unpaid total change.'],
  ],
  sakhi: [
    ['Today’s list', 'Desktop widget', 'Start with one task', 'Tick a task, then hide and reopen Sakhi. Your progress stays here.'],
    ['Team check-in', 'Sample notes', 'See who agreed to what', 'Dev has the audit. Mira will follow up with Ananya about her invoice.'],
    ['Message for Ananya', 'Draft only', 'Read it before sharing', 'Check the wording and copy the draft if it looks right. Nothing is sent.'],
  ],
};

export function TourTip({product,step,onStep}:{product:keyof typeof tours; step:number; onStep:(next:number)=>void}) {
  const [open,setOpen]=useState(true);
  const steps=tours[product];
  const label=product==='crm'?'CA CRM':'Sakhi';
  if(!open || !steps[step]) return <div className="tour-rail collapsed">
    <button onClick={()=>{onStep(0);setOpen(true);}}><Compass size={17}/> Start {label} tour</button>
  </div>;
  const [name,detail,title,text]=steps[step];
  return (
    <div className="tour-rail" role="group" aria-label={label+' tour'}>
      <div className="tour-alert" key={name}><Emblem/><div>{name}<small>{detail}</small></div></div>
      <div className="tour-tip">
        <div className="tip-top">
          <span>{label} · {step+1} of {steps.length}</span>
          <button aria-label={'Close '+label+' tour'} onClick={()=>setOpen(false)}><X size={16}/></button>
        </div>
        <div aria-live="polite"><div key={step}><strong>{title}</strong><p>{text}</p></div></div>
        <div className="tip-nav">
          {step>0 && <button onClick={()=>onStep(step-1)}><ArrowLeft size={14}/> Back</button>}
          {step===steps.length-1
            ? <button onClick={()=>setOpen(false)}>Finish</button>
            : <button onClick={()=>onStep(step+1)}>Next <ArrowRight size={14}/></button>}
        </div>
      </div>
    </div>
  );
}
