import { Action } from '../components/Action';
import { HeroGrid } from '../components/HeroGrid';
import { EarlyAccessForm } from '../components/EarlyAccessForm';
import { Section } from '../components/Section';
import { SITE_CONFIG } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AccessPage() {
  useDocumentMeta('Sakhi Beta — KAELUNE', 'Sakhi availability and preview information from KAELUNE.');
  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={17} />
        <div className="hero-content">
          <h1 className="t-h1-page">Sakhi Beta</h1>
        </div>
      </Section>
      <Section surface="alabaster" padding="compact">
        {SITE_CONFIG.formEndpoint ? (
          <EarlyAccessForm variant="stacked" heading="" description="" showUseCase />
        ) : (
          <>
            <p className="t-lead" style={{ marginBottom: 24 }}>Sakhi is in beta testing. Try the browser widget with sample tasks and replies. No sign-up required.</p>
            <Action to="/products/sakhi#widget-preview" label="Try Sakhi Beta" />
          </>
        )}
      </Section>
    </>
  );
}
