import { ArrowLeft, ArrowRight, Compass, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';
import { Emblem } from './BrandMark';

export function TourFrame({ children, id }: { children: ReactNode; id?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div className="tour-frame" ref={ref} data-ready={visible} id={id}>
      <div className="tour-palette" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      <div className="tour-glass">{children}</div>
    </div>
  );
}

const sakhiSteps = [
  ['Today’s list', 'Desktop widget', 'Start with one task', 'Tick a task, then hide and reopen Sakhi. Your progress stays here.'],
  ['Team check-in', 'Sample notes', 'See who agreed to what', 'Dev will share the prototype link. Mira will follow up with Rohan about Thursday’s review.'],
  ['Message for Rohan', 'Draft only', 'Read it before sharing', 'Check the wording and copy the draft if it looks right. Nothing is sent.'],
];

export function TourTip({ step, onStep }: { step: number; onStep: (next: number) => void }) {
  const [open, setOpen] = useState(true);
  if (!open || !sakhiSteps[step]) {
    return (
      <div className="tour-rail collapsed">
        <button onClick={() => { onStep(0); setOpen(true); }}><Compass size={17} /> Start Sakhi tour</button>
      </div>
    );
  }
  const [name, detail, title, text] = sakhiSteps[step];
  return (
    <div className="tour-rail" role="group" aria-label="Sakhi tour">
      <div className="tour-alert" key={name}><Emblem /><div>{name}<small>{detail}</small></div></div>
      <div className="tour-tip">
        <div className="tip-top">
          <span>Sakhi · {step + 1} of {sakhiSteps.length}</span>
          <button aria-label="Close Sakhi tour" onClick={() => setOpen(false)}><X size={16} /></button>
        </div>
        <div aria-live="polite"><div key={step}><strong>{title}</strong><p>{text}</p></div></div>
        <div className="tip-nav">
          {step > 0 && <button onClick={() => onStep(step - 1)}><ArrowLeft size={14} /> Back</button>}
          {step === sakhiSteps.length - 1
            ? <button onClick={() => setOpen(false)}>Finish</button>
            : <button onClick={() => onStep(step + 1)}>Next <ArrowRight size={14} /></button>}
        </div>
      </div>
    </div>
  );
}
