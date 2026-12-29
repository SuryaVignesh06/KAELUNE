import { HeroGrid } from '../components/HeroGrid';
import { Button } from '../components/Button';
import { Section } from '../components/Section';
import { StatusBadge } from '../components/StatusBadge';
import { SITE_CONFIG } from '../config/site';
import { PRODUCTS } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProductsPage() {
  useDocumentMeta(
    'Products — KAELUNE',
    'Explore Sakhi, an AI assistant in development at KAELUNE.'
  );

  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={0} />
        <div className="hero-content">
          <h1 className="t-h1-page">What we’re building.</h1>
          <p className="t-lead hero-sub">
            Our first product, Sakhi, is designed to turn scattered notes into drafts, plans and next steps that you can check.
          </p>
        </div>
      </Section>

      <Section surface="light" padding="default">
        <div className="simple-row-list">
          {PRODUCTS.map((product) => (
            <div key={product.slug} className="simple-row" style={{ padding: '40px 0' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
                <StatusBadge tone={product.availabilityTone} label={product.availability} />
                <h2 className="t-h2" style={{ fontSize: '40px' }}>{product.name}</h2>
                <p className="t-body-sm">{product.tagline}</p>
              </div>
              <div>
                <p className="t-body">{product.description}</p>
                <p className="t-body t-primary" style={{ marginTop: '14px' }}>{product.benefit}</p>
                <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <Button to={product.href} variant="primary" size="sm" withArrow>
                    {product.ctaLabel}
                  </Button>
                  {SITE_CONFIG.formEndpoint && (
                    <Button to="/contact/access" variant="secondary" size="sm">
                      Request early access
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
