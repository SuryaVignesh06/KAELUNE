import { ArrowDown, ArrowUpRight, Check, FileText, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Robot } from './Robot';
import { useReveal } from '../hooks/useReveal';
import { PracticeWindow } from './PracticeWindow';

export function ProductIntro({product, standalone=false}:{product:'sakhi'|'ca-crm'; standalone?:boolean}) {
  const sakhi=product==='sakhi';
  const name=sakhi?'Sakhi':'CA CRM';
  const Title=standalone?'h1':'h2';
  const {ref,visible}=useReveal<HTMLDivElement>();
  return (
    <div className={'product-intro intro-'+product} ref={ref} data-visible={visible}>
      <div className="intro-copy">
        <div className="launch-line"><span>Launching soon</span></div>
        <Title>About <em>{name}</em></Title>
        <h3>{sakhi?'An AI companion on your desktop.':'A shared workspace for your CA practice.'}</h3>
        <p>{sakhi
          ? 'Tell Sakhi what’s on your plate. This desktop widget helps you plan your day, turn meeting notes into tasks and draft replies. Review the plan, change the wording or put the widget away until you need it.'
          : 'Track a client’s work from the first document request to the final payment. Try assigning a reviewer, drafting a reminder or checking an unpaid invoice with sample data.'}</p>
        <div className="intro-actions">
          <Link className="glass-button primary-preview" to={sakhi?'#widget-preview':'#workspace'}>
            {sakhi?'Try the widget':'Try CA CRM'} <ArrowDown/>
          </Link>
          <Link to={standalone?(sakhi?'#demo':'#workflow'):'/products/'+product}>
            {standalone?'More examples':'Explore '+name} <ArrowUpRight size={17}/>
          </Link>
        </div>
      </div>
      <div className="intro-art" aria-hidden="true">
        <div className="intro-sun"/>
        {sakhi ? <Robot scene={2}/> : <PracticeWindow/>}
        <div className="intro-note note-one">{sakhi?<Sparkles/>:<FileText/>}{sakhi?'Meeting notes':'GST return'}<Check/></div>
        <div className="intro-note note-two">{sakhi?<Mail/>:<Check/>}{sakhi?'Draft ready to review':'Documents received'}</div>
      </div>
    </div>
  );
}
