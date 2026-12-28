import { HeroGrid } from '../components/HeroGrid';
import { EarlyAccessForm } from '../components/EarlyAccessForm';
import { Section } from '../components/Section';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AccessPage() {
  useDocumentMeta(
    'Get early access to Sakhi — KAELUNE',
    'Leave your email to request early access updates for Sakhi by KAELUNE.'
  );

  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={17} />
        <div className="hero-content">
          <h1 className="t-h1-page">Get early access to Sakhi</h1>
        </div>
      </Section>

      <Section surface="alabaster" padding="default">
        <EarlyAccessForm
          variant="stacked"
          heading=""
          description=""
          showUseCase
        />
      </Section>
    </>
  );
}
