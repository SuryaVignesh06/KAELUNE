import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { smooth, useScene } from '../hooks/useScene';
import { SakhiMascot } from './SakhiMascot';

const questions = [
  ['What’s due today?', 'Who’s following up?'],
  ['What did we agree on?', 'Did I send that reply?'],
  ['When is the review?', 'Which task comes first?'],
  ['Where are my notes?', 'Can this wait?'],
  ['Who needs the link?', 'What’s still open?'],
];

function expand(el: HTMLElement,p: number) {
  el.style.setProperty('--open',String(smooth((p-.04)/.61)));
  el.style.setProperty('--show',String(smooth((p-.24)/.56)));
}

export function SakhiExpand() {
  const ref = useScene(expand);
  return (
    <section ref={ref} className="sakhi-scene" id="sakhi" aria-label="Meet Sakhi">
      <div className="sakhi-stage">
        <div className="portrait-haze" aria-hidden="true"/>
        <div className="sakhi-frame">
          <h2>Too many<br/>loose ends<br/>after a call?</h2>
          <div className="question-cloud">
            <div className="listening"><SakhiMascot size="74%" color="white" listening label="Sakhi"/></div>
            {questions.map(([left,right],i)=>(
              <div key={left} className="question-line" style={{opacity:'clamp(0, calc(var(--show) * 2 - '+i*.23+'), 1)'}}>
                <span>{left}</span><span>{right}</span>
              </div>
            ))}
          </div>
          <p>Let Sakhi<br/>sort out<br/>what’s next.</p>
        </div>
        <div className="sakhi-status">
          <span>Launching soon · January 2027 target</span>
          <Link to="/products/sakhi">Explore Sakhi <ArrowUpRight size={17}/></Link>
        </div>
      </div>
    </section>
  );
}
