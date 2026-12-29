import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy, Mic } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VoiceWave } from './ProductCards';
import { SakhiMascot } from './SakhiMascot';

const steps = [
  {title:'Your task', heading:'Start with a voice note.', body:'After a call, tell Sakhi what you remember. You can also paste rough notes straight into the widget.', details:['Speak or type in your own words','Keep names and dates in context']},
  {title:'Sakhi sorts', heading:'See what needs an answer.', body:'Dev needs a link. You need two quiet hours. Thursday’s review still needs confirmation from Rohan.', details:['Separate tasks from questions','Keep unconfirmed dates open']},
  {title:'Your reply', heading:'Read it before you send it.', body:'Sakhi prepares a short message for Rohan. Edit the draft here and copy it when it sounds like you.', details:['Check the recipient and date','Nothing is sent automatically']},
];

function Draft(){
  const [text,setText] = useState('Hi Rohan, does Thursday work for the final review? Let me know what time suits you.\n\nThanks, Mira');
  const [label,setLabel] = useState('Copy draft');
  async function copy(){
    try {await navigator.clipboard.writeText(text); setLabel('Copied');}
    catch {setLabel('Select the text to copy');}
  }
  return <div className="sample-note">
    <strong>To Rohan <small>Unsent</small></strong>
    <textarea value={text} aria-label="Sample reply to Rohan" onChange={e=>{setText(e.target.value);setLabel('Copy draft');}}/>
    <button className="story-action" disabled={!text.trim()} onClick={copy} aria-live="polite"><Copy size={16}/>{label}</button>
  </div>;
}

function Sample({index}:{index:number}){
  if (index===2) return <Draft/>;
  if (index===1) return <div className="sample-note">
    <strong><SakhiMascot size={26}/> Your plan</strong>
    {['Send Dev the link','Block two hours tomorrow','Ask Rohan about Thursday'].map((task,i)=>
      <div className="sample-line" key={task}><b>{i===2?'?':<Check size={15}/>}</b>{task}</div>)}
  </div>;
  return <div className="sample-note">
    <strong><Mic size={18}/> Voice note <small>10:14 AM</small></strong><VoiceWave/>
    <p>“Check if Thursday works for Rohan, send Dev the link and keep two hours free tomorrow morning.”</p>
  </div>;
}

export function SakhiWorkflow(){
  return <section id="workflow" className="workflow">
    <div className="studio-heading">
      <span>Inside Sakhi Beta</span><h2>From a task to a reply.</h2>
      <p>Follow a sample call through three steps.</p>
    </div>
    <div className="story-stack">
      {steps.map((step,i)=><article className="story-panel" key={step.title} tabIndex={-1} id={'step-'+i}>
        <div className="story-copy">
          <span>{i+1}/3 · {step.title}</span>
          <h3>{step.heading}</h3>
          <p>{step.body}</p>
          <ul>{step.details.map(detail=><li key={detail}>{detail}</li>)}</ul>
          {i<2?<Link to={'#step-'+(i+1)} onClick={()=>document.getElementById('step-'+(i+1))?.focus({preventScroll:true})}>{steps[i+1].title}<ArrowDown size={16}/></Link>:
          <Link to="/products/sakhi#widget-preview">Try Sakhi Beta<ArrowUpRight size={16}/></Link>}
        </div>
        <div className="story-visual"><Sample index={i}/></div>
      </article>)}
    </div>
  </section>;
}
