import { HeroGrid } from '../components/HeroGrid';
import { AccordionRow } from '../components/AccordionRow';
import { Section } from '../components/Section';
import { SITE_CONFIG } from '../config/site';
import { practiceFaq } from '../data/practice';
import { getSakhiFaqs } from '../data/sakhi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function SupportPage() {
  useDocumentMeta(
    'Help — KAELUNE',
    'Answers to common questions about Sakhi, CA CRM, early access, and data handling.'
  );

  const faqs = [...getSakhiFaqs(), ...practiceFaq];

  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={85} />
        <div className="hero-content">
          <h1 className="t-h1-page">Help &amp; support</h1>
          <p className="t-lead hero-sub">Get to know the Sakhi and CA CRM previews, what they can do and how they use sample data.</p>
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
