import { Button } from '../components/Button';
import { Section } from '../components/Section';
import {
  BRAND_PRINCIPLES,
  CAREER_OPENINGS,
  COMPANY_MILESTONES,
  TEAM_MEMBERS,
} from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AboutPage() {
  useDocumentMeta(
    'About KAELUNE — Building a future that feels more human',
    'KAELUNE is an AI product company building intelligent software that simplifies everyday human experiences, starting with Sakhi.'
  );

  return (
    <>
      <Section surface="light" padding="manifesto">
        <div className="container-narrow" style={{ paddingTop: '56px' }}>
          <h1 className="t-h1-page">Building a future that feels more human.</h1>
          <p className="t-lead" style={{ marginTop: '24px' }}>
            KAELUNE was created around a simple belief: technology should empower people.
          </p>
          <p className="t-body" style={{ marginTop: '18px' }}>
            We bring together design, engineering, creativity and curiosity to transform ambitious
            ideas into intelligent products that make a meaningful difference in everyday life.
          </p>
        </div>
      </Section>

      <Section id="story" surface="light" padding="compact" topRule>
        <div className="simple-row-list">
          <div className="simple-row">
            <h2 className="t-h3" style={{ fontSize: '21px' }}>Our story</h2>
            <p className="t-body">
              KAELUNE develops its own AI-powered products—starting with Sakhi—rather than operating
              as an IT services agency or outsourcing vendor. We focus on making advanced
              intelligence genuinely useful in ordinary routines.
            </p>
          </div>
          <div id="mission" className="simple-row">
            <h2 className="t-h3" style={{ fontSize: '21px' }}>Mission</h2>
            <p className="t-body">
              To transform the possibilities of artificial intelligence into practical, accessible
              and meaningful products that improve the way people live, work and interact with
              technology.
            </p>
          </div>
          <div className="simple-row">
            <h2 className="t-h3" style={{ fontSize: '21px' }}>Vision</h2>
            <p className="t-body">
              To create a future where intelligence becomes a natural extension of everyday life,
              empowering people to achieve more while experiencing less complexity.
            </p>
          </div>
        </div>
      </Section>

      <Section surface="alabaster" padding="default">
        <h2 className="t-h2" style={{ marginBottom: '48px' }}>Built differently. Built with purpose.</h2>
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
        <h2 className="t-h2" style={{ marginBottom: '36px' }}>Every step takes us further.</h2>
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

      {TEAM_MEMBERS.length > 0 && (
        <Section id="people" surface="alabaster" padding="default">
          <h2 className="t-h2" style={{ marginBottom: '16px' }}>Different minds. A shared vision.</h2>
          <p className="t-lead" style={{ maxWidth: '600px', marginBottom: '48px' }}>
            We are a team of thinkers, designers and engineers united by the belief that
            intelligence can create better everyday experiences.
          </p>
          <div className="people-grid">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.id}>
                {member.photoUrl && (
                  <img src={member.photoUrl} alt={member.name} className="portrait-img" />
                )}
                <h3 className="t-h3" style={{ fontSize: '20px', marginTop: '14px' }}>{member.name}</h3>
                <p className="t-mono-meta" style={{ marginTop: '4px' }}>{member.role}</p>
                <p className="t-body-sm" style={{ marginTop: '8px' }}>{member.bio}</p>
                {member.linkedinUrl && (
                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link"
                    style={{ marginTop: '10px' }}
                  >
                    LinkedIn
                  </a>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section id="collaboration" surface="light" padding="compact" topRule>
        <div className="split-sticky">
          <div>
            <h2 className="t-h2">The future is built together.</h2>
          </div>
          <div>
            <p className="t-body" style={{ maxWidth: '580px' }}>
              We are interested in connecting with curious minds, creative thinkers and ambitious
              builders who share our passion for meaningful technology. Reach out for research
              collaborations, partnerships, or future opportunities.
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
