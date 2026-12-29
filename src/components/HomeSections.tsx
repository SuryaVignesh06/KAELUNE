import { AccordionRow } from './AccordionRow';
import { ProductCards } from './ProductCards';
import { Reveal } from './Reveal';

export function ProductsOverview() {
  return (
    <section className="home-products" id="products" aria-labelledby="home-products-title">
      <div className="studio-heading">
        <span>Our products</span>
        <h2 id="home-products-title">What we’re building.</h2>
      </div>
      <ProductCards/>
    </section>
  );
}

const generalFaq = [
  {
    q: 'What does KAELUNE do?',
    a: 'We’re an AI company based in India. We build calm, practical software for everyday problems—starting with Sakhi, a desktop AI companion.',
  },
  {
    q: 'When will Sakhi be ready to use?',
    a: 'Sakhi is expected to be available by the end of January 2027. You can explore the interactive browser preview on the Sakhi page right now.',
  },
  {
    q: 'When is CA CRM launching?',
    a: 'We’re aiming for the end of February 2027. We’ll share product details at launch.',
  },
  {
    q: 'Can I install Sakhi on my desktop yet?',
    a: 'The desktop release is planned for the end of January 2027. In the meantime, try the task list, meeting notes and draft view in your browser.',
  },
  {
    q: 'Does the Sakhi preview use my personal data?',
    a: 'No. The preview uses prepared sample tasks and responses, never connects to your inbox, and keeps edits only inside the open browser tab.',
  },
  {
    q: 'Is a live AI model running in these previews?',
    a: 'No. The browser examples use prepared text so you can explore the intended experience without sharing private files or desktop access.',
  },
];

export function Questions() {
  return (
    <section id="faq" className="garden-faq faq-dotted-bg" data-surface="light">
      <svg className="faq-dotted-art" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="rgba(18, 38, 49, 0.14)" strokeWidth="1.5" strokeDasharray="3 8">
          <path d="M-40 160 C 210 60, 320 340, 120 520 S 220 740, 480 680" />
          <path d="M1480 120 C 1220 20, 1100 310, 1300 500 S 1160 740, 920 670" />
          <circle cx="150" cy="210" r="110" />
          <circle cx="1310" cy="540" r="150" />
          <path d="M40 620 Q 220 480 340 580" />
          <path d="M1140 180 Q 1280 280 1400 140" />
        </g>
        <g fill="rgba(18, 38, 49, 0.22)">
          <circle cx="150" cy="100" r="3" />
          <circle cx="260" cy="210" r="3" />
          <circle cx="120" cy="520" r="3.5" />
          <circle cx="1310" cy="390" r="3.5" />
          <circle cx="1160" cy="540" r="3" />
          <circle cx="1300" cy="500" r="3.5" />
        </g>
      </svg>
      <div className="faq-inner">
        <Reveal><h2>A few questions</h2></Reveal>
        {generalFaq.map(({ q, a }) => (
          <AccordionRow title={q} key={q}><p>{a}</p></AccordionRow>
        ))}
      </div>
    </section>
  );
}
