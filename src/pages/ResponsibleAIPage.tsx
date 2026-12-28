import { HeroGrid } from '../components/HeroGrid';
import { Section } from '../components/Section';
import { RESPONSIBLE_COMMITMENTS } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ResponsibleAIPage() {
  useDocumentMeta(
    'Responsible AI — KAELUNE',
    'Progress built on trust: KAELUNE’s commitments covering privacy, transparency, human control, safety, and accountability.'
  );

  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={102} />
        <div className="hero-content">
          <h1 className="t-h1-page">Progress built on trust.</h1>
          <p className="t-lead hero-sub">
            The future of intelligence should be shaped with responsibility. We believe meaningful
            innovation must consider the people who use it and the impact it creates.
          </p>
        </div>
      </Section>

      <Section surface="alabaster" padding="default">
        <div className="simple-row-list">
          {RESPONSIBLE_COMMITMENTS.map((item) => (
            <div key={item.title} className="simple-row">
              <h2 className="t-h3" style={{ fontSize: '20px' }}>{item.title}</h2>
              <p className="t-body">{item.summary}</p>
            </div>
          ))}
        </div>
        <p className="t-body" style={{ marginTop: '48px', maxWidth: '640px' }}>
          We will list security certifications only after we have earned them.
        </p>
      </Section>
    </>
  );
}
