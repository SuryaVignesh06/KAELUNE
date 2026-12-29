import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Emblem } from './BrandMark';
import { ProductIntro } from './ProductIntro';
import { AccordionRow } from './AccordionRow';
import { PracticeDesk } from './PracticeDesk';
import { Reveal } from './Reveal';
import { practiceFaq } from '../data/practice';

export function PracticePreview({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className={'practice-section' + (standalone ? ' standalone' : '')} id="ca-crm">
      <ProductIntro product="ca-crm" standalone={standalone}/>
      <PracticeDesk/>
    </section>
  );
}

export function SakhiLaunch() {
  return (
    <section className="sakhi-launch" id="sakhi" aria-labelledby="sakhi-title">
      <div className="launch-portrait" aria-hidden="true" />
      <h2 id="sakhi-title">
        <span>Meet<br/> Sakhi.</span>
        <span className="launch-symbol" aria-hidden="true">(<Emblem/>)</span>
        <span>Launching<br/> soon.</span>
      </h2>
      <div className="launch-caption">
        <p>A desktop AI companion to plan your day, summarise notes and draft replies for you to review.</p>
        <Link to="/products/sakhi">Explore Sakhi <ArrowUpRight size={18}/></Link>
      </div>
    </section>
  );
}

const generalFaq = [
  {q: 'What does KAELUNE do?', a: 'We’re an AI company based in India. We build tools for everyday problems, from finding the missing documents in a client file to turning meeting notes into a follow-up you can review.'},
  {q: 'What can I try in CA CRM?', a: 'Choose a sample client, track documents, draft reminders, reassign work, approve a task and follow a sample invoice through payment. The examples cover GST, TDS, income tax, audits, bookkeeping and MCA filings.'},
  {q: 'Can I install Sakhi on my desktop?', a: 'The desktop widget is launching soon. On the Sakhi page, you can try the task list, meeting notes and draft view in your browser.'},
  {q: 'Are the products available yet?', a: 'Both are in development. You can try the interactive previews now without an account. Pricing and launch dates haven’t been announced.'},
  {q: 'Do the demos use my personal data?', a: 'Both use examples. Sakhi shows prepared responses and never connects to your inbox. CA CRM uses fictional clients and keeps changes in memory until you reset or reload the demo.'},
  {q: 'Is a live AI model running in these previews?', a: 'No. These examples use prepared text and simple rules. You can explore the proposed workflows without sharing client files, connecting a bank or granting access to your desktop.'},
  practiceFaq[1],
];

export function Questions({practice = false}: {practice?:boolean}) {
  return (
    <section id="faq" className="garden-faq" data-surface="light">
      <Reveal><h2>{practice ? 'About CA CRM' : 'A few questions'}</h2></Reveal>
      {(practice ? practiceFaq : generalFaq).map(({q,a})=>
        <AccordionRow title={q} key={q}><p>{a}</p></AccordionRow>)}
    </section>
  );
}
