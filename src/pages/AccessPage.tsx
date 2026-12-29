import { Action } from '../components/Action';
import { HeroGrid } from '../components/HeroGrid';
import { EarlyAccessForm } from '../components/EarlyAccessForm';
import { Section } from '../components/Section';
import { SITE_CONFIG } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AccessPage() {
  useDocumentMeta('Sakhi early access — KAELUNE', 'Sakhi availability and preview information from KAELUNE.');
  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={17} />
        <div className="hero-content">
          <h1 className="t-h1-page">Sakhi early access</h1>
        </div>
      </Section>
      <Section surface="alabaster" padding="compact">
        {SITE_CONFIG.formEndpoint ? (
          <EarlyAccessForm variant="stacked" heading="" description="" showUseCase />
        ) : (
          <>
            <p className="t-lead" style={{ marginBottom: 24 }}>Sign-ups are currently unavailable. You can still explore all four examples without an account.</p>
            <Action to="/products/sakhi#demo" label="Try the preview" />
          </>
        )}
      </Section>
    </>
  );
}
