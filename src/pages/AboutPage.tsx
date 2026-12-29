import { Team } from '../components/Team';
import { Button } from '../components/Button';
import { Section } from '../components/Section';
import {
  BRAND_PRINCIPLES,
  CAREER_OPENINGS,
  COMPANY_MILESTONES,
} from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AboutPage() {
  useDocumentMeta(
    'About KAELUNE — An AI company based in India',
    'KAELUNE is an AI company based in India. Explore CA CRM for chartered accountants and Sakhi, a desktop assistant for everyday tasks.'
  );

  return (
    <>
      <Section surface="light" padding="manifesto">
        <div className="container-narrow" style={{ paddingTop: '56px' }}>
          <h1 className="t-h1-page">KAELUNE is an AI company based in India.</h1>
          <p className="t-lead" style={{ marginTop: '24px' }}>
            We start with a problem someone faces in an ordinary working day. Can an accountant see what’s holding up a return? Can a colleague pick up the next task after a meeting?
          </p>
          <p className="t-body" style={{ marginTop: '18px' }}>
            We’re building CA CRM to help chartered accountants manage client work, from the first document request to the final payment.
            Sakhi is our desktop AI companion for planning a day, summarising notes and drafting replies.
          </p>
        </div>
      </Section>

      <Section id="story" surface="light" padding="compact" topRule>
        <div className="simple-row-list">
          <div className="simple-row">
            <h2 className="t-h3" style={{ fontSize: '21px' }}>Our story</h2>
            <p className="t-body">
              A client sends documents over several days. A colleague takes a call and promises to follow up. We’re building CA CRM to keep a record of those handovers so the next person can see what’s left to do.
            </p>
          </div>
          <div id="mission" className="simple-row">
            <h2 className="t-h3" style={{ fontSize: '21px' }}>Mission</h2>
            <p className="t-body">
              We want people to spend less time piecing together information. We judge each tool by what someone can do with it, from finding a missing file to preparing a reply they’re happy to send.
            </p>
          </div>
          <div className="simple-row">
            <h2 className="t-h3" style={{ fontSize: '21px' }}>Vision</h2>
            <p className="t-body">
              We want AI to help with routine work while people keep control over client messages, decisions and approvals.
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
        <h2 className="t-h2" style={{ marginBottom: '36px' }}>What you can try today.</h2>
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

      <Team/>

      <Section id="collaboration" surface="light" padding="compact" topRule>
        <div className="split-sticky">
          <div>
            <h2 className="t-h2">Work with us.</h2>
          </div>
          <div>
            <p className="t-body" style={{ maxWidth: '580px' }}>
              Tell us about a task that takes more time than it should and what would make it easier. Please leave out client names, financial records and private documents.
            </p>
            {CAREER_OPENINGS.length > 0 && (
              <div className="simple-row-list" style={{ marginTop: '28px' }}>
                {CAREER_OPENINGS.map((role) => (
                  <div key={role.id} className="simple-row">
                    <div>
                      <div className="t-h3" style={{ fontSize: '19px' }}>{role.title}</div>
                      <p className="t-mono-meta">{role.type} · {role.location}</p>
                    </div>
                    <Button to={role.applyUrl} variant="text" withArrow>
                      View role
                    </Button>
                  </div>
                ))}
              </div>
            )}
            <div style={{ marginTop: '28px' }}>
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
