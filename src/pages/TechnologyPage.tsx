import { HeroGrid } from '../components/HeroGrid';
import { Section } from '../components/Section';
import { TECH_CAPABILITIES } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function TechnologyPage() {
  useDocumentMeta(
    'Our Technology — KAELUNE',
    'Engineering the possibilities of tomorrow: verified technical capabilities powering KAELUNE products.'
  );

  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={34} />
        <div className="hero-content">
          <h1 className="t-h1-page">Engineering the possibilities of tomorrow.</h1>
          <p className="t-lead hero-sub">
            We explore the intersection of artificial intelligence, thoughtful engineering and
            human-centered design to create technology that is powerful in capability and simple in
            experience.
          </p>
        </div>
      </Section>

      <Section surface="light" padding="default">
        <div className="simple-row-list">
          {TECH_CAPABILITIES.map((cap) => (
            <div key={cap.title} className="simple-row" style={{ padding: '32px 0' }}>
              <h2 className="t-h3" style={{ fontSize: '22px' }}>{cap.title}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <p className="t-body-sm">
                  <strong className="t-primary" style={{ fontWeight: 500 }}>What it means:</strong>{' '}
                  {cap.meaning}
                </p>
                <p className="t-body-sm">
                  <strong className="t-primary" style={{ fontWeight: 500 }}>Why it matters:</strong>{' '}
                  {cap.matters}
                </p>
                <p className="t-body-sm">
                  <strong className="t-primary" style={{ fontWeight: 500 }}>How it contributes:</strong>{' '}
                  {cap.contribution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
