import { Button } from '../components/Button';
import { Section } from '../components/Section';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NotFoundPage() {
  useDocumentMeta(
    "This page doesn't exist — KAELUNE",
    'Return to the KAELUNE homepage or explore Sakhi.'
  );

  return (
    <Section surface="dark" padding="none" className="hero-band">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-content">
        <h1 className="t-h1-page">This page doesn&apos;t exist</h1>
        <div className="hero-cta-row">
          <Button to="/" variant="primary">
            Go to home
          </Button>
          <Button to="/products/sakhi" variant="secondary">
            Meet Sakhi
          </Button>
        </div>
      </div>
    </Section>
  );
}
