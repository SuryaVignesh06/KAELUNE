import { AccordionRow } from '../components/AccordionRow';
import { Button } from '../components/Button';
import { EarlyAccessForm } from '../components/EarlyAccessForm';
import { SakhiDemo } from '../components/SakhiDemo';
import { Section } from '../components/Section';
import { StatusBadge } from '../components/StatusBadge';
import { SITE_CONFIG } from '../config/site';
import {
  CHAT_VS_SAKHI,
  HOW_IT_WORKS_SEQUENCE,
  WHAT_IT_HELPS_WITH,
  getSakhiFaqs,
} from '../data/sakhi';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function SakhiPage() {
  useDocumentMeta(
    'Sakhi — by KAELUNE',
    'Sakhi is KAELUNE’s flagship AI product designed to turn rough notes and busy mornings into plans, briefs and drafts that you approve.'
  );

  const faqs = getSakhiFaqs();

  return (
    <>
      {/* 1. Product Hero */}
      <section data-surface="dark" className="band hero-band hero-home sakhi-hero" style={{ minHeight: '72vh' }}>
        <div className="hero-grid-bg" aria-hidden="true" />
        <img className="sakhi-mascot" src={`${import.meta.env.BASE_URL}kaelune.webp`} alt="" width="1254" height="1254" />
        <div className="container">
          <div className="hero-content">
            <div style={{ marginBottom: '24px' }}>
              <StatusBadge tone="preview" label="In development · Early access open" />
            </div>
            <h1 className="t-hero">Meet Sakhi.</h1>
            <p className="t-lead hero-sub">
              Tell it what&apos;s on your plate, in your own words. Sakhi is designed to turn rough
              notes and busy mornings into a plan, a brief or a draft you can check and approve.
            </p>
            <div className="hero-cta-row">
              <Button to="/contact/access" variant="primary" withArrow>
                Request Early Access
              </Button>
              <a href="#demo" className="btn btn-secondary">
                Explore example workflows
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Everyday Problem & 3. What Sakhi Is / Who It Is For */}
      <Section surface="light" padding="manifesto">
        <div className="container-narrow">
          <h2 className="t-h2">You have plenty of tools. You still do the joining up.</h2>
          <p className="t-lead" style={{ marginTop: '24px' }}>
            Notes sit in one app and promises hide in message threads. You end up carrying it all in
            your head. Sakhi is being built to take on that part.
          </p>
        </div>

        <div className="split-sticky" style={{ marginTop: '88px', paddingTop: '56px', borderTop: '1px solid var(--border-subtle)' }}>
          <div>
            <h3 className="t-h2">What Sakhi is, and who it is for</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '580px' }}>
            <p className="t-body">
              Sakhi is KAELUNE&apos;s flagship AI product—built to turn unstructured requests into
              ordered plans, concise briefs, and review-ready drafts rather than long chat replies.
            </p>
            <p className="t-body">
              It is designed for individuals, builders, students, and small teams who want everyday
              software to absorb coordination friction while keeping human approval in charge.
            </p>
          </div>
        </div>
      </Section>

      {/* 4. Interactive Product Demonstration */}
      <Section id="demo" surface="dark" padding="default" container="stage">
        <div className="container" style={{ paddingLeft: 0, paddingRight: 0 }}>
          <SakhiDemo />
        </div>
      </Section>

      {/* 5. Core Capabilities & 6. Practical Use Cases */}
      <Section surface="alabaster" padding="default">
        <h2 className="t-h2" style={{ marginBottom: '48px', maxWidth: '640px' }}>
          Made for the things on today&apos;s list
        </h2>
        <div className="principles-crosshair">
          {WHAT_IT_HELPS_WITH.map((item) => (
            <div key={item.title} className="principle-cell">
              <h3 className="t-h3" style={{ marginBottom: '10px' }}>{item.title}</h3>
              <p className="t-body" style={{ maxWidth: '440px' }}>{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 7. How Sakhi Works (true sequence 1–4) */}
      <Section surface="light" padding="default">
        <h2 className="t-h2" style={{ marginBottom: '48px' }}>How Sakhi works</h2>
        <div className="sequence-grid">
          {HOW_IT_WORKS_SEQUENCE.map((item) => (
            <div key={item.step}>
              <div className="sequence-num">{item.step}</div>
              <h3 className="t-h3" style={{ fontSize: '21px', marginBottom: '8px' }}>{item.title}</h3>
              <p className="t-body-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 8. Product Differentiators */}
      <Section surface="dark" padding="default">
        <h2 className="t-h2" style={{ marginBottom: '40px', maxWidth: '640px' }}>
          Built to finish, then get out of the way.
        </h2>
        <table className="spec-table">
          <thead>
            <tr>
              <th style={{ width: '24%' }} scope="col">
                <span className="sr-only">Dimension</span>
              </th>
              <th style={{ width: '38%' }} scope="col">A chat thread</th>
              <th style={{ width: '38%' }} scope="col">Sakhi is designed to</th>
            </tr>
          </thead>
          <tbody>
            {CHAT_VS_SAKHI.map((row) => (
              <tr key={row.dimension}>
                <td className="t-primary" style={{ fontWeight: 500, fontSize: '15px' }}>
                  {row.dimension}
                </td>
                <td data-label="A chat thread" className="t-body-sm">{row.chat}</td>
                <td data-label="Sakhi is designed to" className="t-body-sm t-primary">{row.sakhi}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* 9. Platforms (if set) · 10. Privacy & Control · 11. Availability */}
      <Section surface="alabaster" padding="compact">
        <div className="pathways-row" style={{ borderTop: 0 }}>
          {SITE_CONFIG.platform && (
            <div className="pathway-cell" style={{ paddingTop: 0 }}>
              <h3 className="t-h3" style={{ fontSize: '21px' }}>Platform</h3>
              <p className="t-body-sm" style={{ marginTop: '10px' }}>
                Planned to launch on {SITE_CONFIG.platform} first.
              </p>
            </div>
          )}
          <div className="pathway-cell" style={{ paddingTop: 0 }}>
            <h3 className="t-h3" style={{ fontSize: '21px' }}>Privacy &amp; user control</h3>
            <p className="t-body-sm" style={{ marginTop: '10px' }}>
              Designed to collect only what a task needs and pause for human confirmation before any
              external action.
            </p>
            <div style={{ marginTop: '16px' }}>
              <Button to="/innovation/responsible-ai" variant="text" withArrow>
                Responsible AI
              </Button>
            </div>
          </div>
          <div className="pathway-cell" style={{ paddingTop: 0 }}>
            <h3 className="t-h3" style={{ fontSize: '21px' }}>Availability</h3>
            <p className="t-body-sm" style={{ marginTop: '10px' }}>
              Sakhi is currently in development. Pricing has not been announced. Early access
              members will hear first.
            </p>
          </div>
        </div>
      </Section>

      {/* 12. FAQ */}
      <Section surface="light" padding="default">
        <h2 className="t-h2" style={{ marginBottom: '40px' }}>Frequently asked questions</h2>
        <div className="hairline-list">
          {faqs.map((item, idx) => (
            <AccordionRow key={item.q} title={item.q} defaultOpen={idx === 0}>
              <p className="t-body">{item.a}</p>
            </AccordionRow>
          ))}
        </div>
      </Section>

      {/* 13. Early Access CTA */}
      <Section id="early-access" surface="dark" padding="default">
        <EarlyAccessForm variant="inline" />
      </Section>
    </>
  );
}

