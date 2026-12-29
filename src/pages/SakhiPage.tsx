import { AccordionRow } from '../components/AccordionRow';
import { DesktopWidget } from '../components/DesktopWidget';
import { EarlyAccessForm } from '../components/EarlyAccessForm';
import { Features } from '../components/Features';
import { SakhiStory } from '../components/SakhiStory';
import { SakhiDemo } from '../components/SakhiDemo';
import { Section } from '../components/Section';
import { SITE_CONFIG } from '../config/site';
import { getSakhiFaqs } from '../data/sakhi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function SakhiPage() {
  useDocumentMeta(
    'Sakhi desktop widget — Launching soon from KAELUNE',
    'Try the dynamic Sakhi desktop widget and see how meeting notes become a draft you can review.'
  );

  return (
    <>
      <DesktopWidget/>
      <Features product="sakhi"/>
      <div className="home"><SakhiStory standalone/></div>
      <Section id="demo" surface="dark" padding="compact">
        <SakhiDemo />
      </Section>
      <section id="faq" className="garden-faq" data-surface="light">
        <h2>About the preview.</h2>
        <div className="hairline-list">
            {getSakhiFaqs().map((item, idx) => (
              <AccordionRow key={item.q} title={item.q} defaultOpen={idx === 0}>
                <p className="t-body">{item.a}</p>
              </AccordionRow>
            ))}
        </div>
      </section>
      {SITE_CONFIG.formEndpoint && (
        <Section id="early-access" surface="dark" padding="compact">
          <EarlyAccessForm variant="inline" />
        </Section>
      )}
    </>
  );
}
