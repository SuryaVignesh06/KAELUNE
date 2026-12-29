import { HeroGrid } from '../components/HeroGrid';
import { AccordionRow } from '../components/AccordionRow';
import { Section } from '../components/Section';
import { SITE_CONFIG } from '../config/site';
import { getSakhiFaqs } from '../data/sakhi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function SupportPage() {
  useDocumentMeta(
    'Help — KAELUNE',
    'Answers to common questions about Sakhi Beta, upcoming FinIntel release timing, and data handling.'
  );

  const faqs = [
    ...getSakhiFaqs(),
    {
      q: 'When is FinIntel launching?',
      a: 'FinIntel has a launch target of the end of February 2027. Full product details will be shared at launch.',
    },
  ];

  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={85} />
        <div className="hero-content">
          <h1 className="t-h1-page">Help &amp; support</h1>
          <p className="t-lead hero-sub">
            Answers about the Sakhi beta preview, launch timing, and upcoming releases.
          </p>
        </div>
      </Section>

      <Section surface="light" padding="default">
        <div className="hairline-list">
          {faqs.map((item, idx) => (
            <AccordionRow key={item.q} title={item.q} defaultOpen={idx === 0}>
              <p className="t-body">{item.a}</p>
            </AccordionRow>
          ))}
        </div>

        {SITE_CONFIG.contactEmail && (
          <p className="t-body" style={{ marginTop: '48px' }}>
            Still need help? Email{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}
            >
              {SITE_CONFIG.contactEmail}
            </a>
            .
          </p>
        )}
      </Section>
    </>
  );
}
