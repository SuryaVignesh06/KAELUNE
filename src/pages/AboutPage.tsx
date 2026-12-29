import { Team } from '../components/Team';
import { Button } from '../components/Button';
import { Section } from '../components/Section';
import { BRAND_PRINCIPLES, COMPANY_MILESTONES } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AboutPage() {
  useDocumentMeta(
    'About KAELUNE — An AI company based in India',
    'KAELUNE is an AI company based in India building Sakhi, expected by the end of January 2027, and CA CRM, launching by the end of February 2027.'
  );

  return (
    <>
      <Section surface="light" padding="manifesto">
        <div className="container-narrow" style={{ paddingTop: '56px' }}>
          <h1 className="t-h1-page">KAELUNE is an AI company based in India.</h1>
          <p className="t-lead" style={{ marginTop: '24px' }}>
            We start with ordinary friction in a working day—scattered notes, crowded mornings,
            and messages waiting for a clear draft.
          </p>
          <p className="t-body" style={{ marginTop: '18px' }}>
            Sakhi is our desktop AI companion, expected to be ready by the end of January 2027. CA
            CRM is in quiet development and will launch by the end of February 2027.
          </p>
        </div>
      </Section>

      <Section id="story" surface="light" padding="compact" topRule>
        <div className="simple-row-list">
          <div className="simple-row">
            <h2 className="t-h3" style={{ fontSize: '21px' }}>Our story</h2>
            <p className="t-body">
              AI was getting louder while everyday tools were getting noisier. We chose to build
              our own calm, focused products so each one earns its place in real routines.
            </p>
          </div>
          <div id="mission" className="simple-row">
            <h2 className="t-h3" style={{ fontSize: '21px' }}>Mission</h2>
            <p className="t-body">
              We want people to spend less time piecing together information. We judge each tool by
              what someone can review, trust, and finish with it.
            </p>
          </div>
          <div className="simple-row">
            <h2 className="t-h3" style={{ fontSize: '21px' }}>Vision</h2>
            <p className="t-body">
              We want AI to help with routine work while people keep control over messages,
              decisions, and approvals.
            </p>
          </div>
        </div>
      </Section>

      <Section surface="alabaster" padding="default">
        <h2 className="t-h2" style={{ marginBottom: '48px' }}>How we make product decisions.</h2>
        <div className="principles-crosshair">
          {BRAND_PRINCIPLES.map((item) => (
            <div key={item.title} className="principle-cell">
              <h3 className="t-h3" style={{ marginBottom: '12px' }}>{item.title}</h3>
              <p className="t-body" style={{ maxWidth: '460px' }}>{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section surface="light" padding="compact">
        <h2 className="t-h2" style={{ marginBottom: '36px' }}>What’s ahead.</h2>
        <div>
          {COMPANY_MILESTONES.map((m) => (
            <div key={m.title} className="milestone-row">
              <span className="t-mono-meta">{m.phase}</span>
              <div>
                <div className="t-h3" style={{ fontSize: '19px' }}>{m.title}</div>
                <p className="t-body-sm" style={{ marginTop: '4px' }}>{m.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Team />

      <Section id="collaboration" surface="light" padding="compact" topRule>
        <div className="split-sticky">
          <div>
            <h2 className="t-h2">Work with us.</h2>
          </div>
          <div>
            <p className="t-body" style={{ maxWidth: '580px' }}>
              Tell us about a task that takes more time than it should and what would make it
              easier. Please leave out private records and sensitive documents.
            </p>
            <div style={{ marginTop: '28px', display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              <Button to="/careers" variant="text" withArrow>Explore careers</Button>
              <Button to="/contact" variant="primary" withArrow>
                Connect with us
              </Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
