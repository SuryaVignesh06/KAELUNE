import { AccordionRow } from '../components/AccordionRow';
import { DesktopWidget } from '../components/DesktopWidget';
import { EarlyAccessForm } from '../components/EarlyAccessForm';
import { Features } from '../components/Features';
import { SakhiDemo } from '../components/SakhiDemo';
import { SakhiIntro } from '../components/SakhiIntro';
import { SakhiStory } from '../components/SakhiStory';
import { Section } from '../components/Section';
import { SITE_CONFIG } from '../config/site';
import { getSakhiFaqs } from '../data/sakhi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function SakhiPage() {
  useDocumentMeta(
    'Sakhi Beta — Desktop AI companion | KAELUNE',
    'Try the Sakhi Beta widget in your browser and see how meeting notes become a draft you can review.'
  );

  return (
    <>
      <DesktopWidget />
      <SakhiIntro />
      <Features />
      <div className="home"><SakhiStory standalone /></div>
      <Section id="demo" surface="dark" padding="compact">
        <SakhiDemo />
      </Section>
      <section id="faq" className="garden-faq" data-surface="light">
        <h2>About Sakhi Beta.</h2>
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
