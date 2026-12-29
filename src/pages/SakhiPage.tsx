import { AccordionRow } from '../components/AccordionRow';
import { Action } from '../components/Action';
import { EarlyAccessForm } from '../components/EarlyAccessForm';
import { Robot } from '../components/Robot';
import { SakhiDemo } from '../components/SakhiDemo';
import { Section } from '../components/Section';
import { SITE_CONFIG } from '../config/site';
import { getSakhiFaqs } from '../data/sakhi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function SakhiPage() {
  useDocumentMeta(
    'Sakhi — by KAELUNE',
    'Try four sample tasks in the Sakhi preview. See how an AI assistant could organize notes, plan a day or draft a message for review.'
  );

  return (
    <>
      <section className="preview-hero graph-paper">
        <div>
          <p className="hand">In development at KAELUNE</p>
          <h1>Meet Sakhi.</h1>
          <p className="preview-summary">Start with an everyday request. See the steps Sakhi would take, review the result and decide what to keep.</p>
          <Action to="/products/sakhi#demo" label="Try a sample task" />
        </div>
        <Robot scene={0} />
      </section>
      <Section id="demo" surface="dark" padding="compact">
        <SakhiDemo />
      </Section>
      <section className="home">
        <div className="band answers" data-surface="light">
          <div>
            <p className="hand">FAQ</p>
            <h2>About the preview.</h2>
          </div>
          <div className="hairline-list">
            {getSakhiFaqs().map((item, idx) => (
              <AccordionRow key={item.q} title={item.q} defaultOpen={idx === 0}>
                <p className="t-body">{item.a}</p>
              </AccordionRow>
            ))}
          </div>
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
