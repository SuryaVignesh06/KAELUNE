import { HeroGrid } from '../components/HeroGrid';
import { Section } from '../components/Section';
import { TECH_CAPABILITIES } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function TechnologyPage() {
  useDocumentMeta(
    'Our Technology — KAELUNE',
    'What we are exploring in AI and what you can try in the Sakhi browser preview.'
  );

  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={34} />
        <div className="hero-content">
          <h1 className="t-h1-page">How the preview works.</h1>
          <p className="t-lead hero-sub">
            The Sakhi browser preview uses prepared examples so you can explore the intended flow.
            It does not send your text to a live AI model.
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
                  <strong className="t-primary" style={{ fontWeight: 500 }}>Idea ·</strong>{' '}
                  {cap.meaning}
                </p>
                <p className="t-body-sm">
                  <strong className="t-primary" style={{ fontWeight: 500 }}>Purpose ·</strong>{' '}
                  {cap.matters}
                </p>
                <p className="t-body-sm">
                  <strong className="t-primary" style={{ fontWeight: 500 }}>Preview ·</strong>{' '}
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
