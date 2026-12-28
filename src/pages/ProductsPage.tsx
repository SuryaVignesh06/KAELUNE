import { HeroGrid } from '../components/HeroGrid';
import { Button } from '../components/Button';
import { Section } from '../components/Section';
import { StatusBadge } from '../components/StatusBadge';
import { PRODUCTS } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProductsPage() {
  useDocumentMeta(
    'Products — KAELUNE',
    'One vision. Endless possibilities. Explore KAELUNE’s evolving ecosystem of intelligent products starting with Sakhi.'
  );

  return (
    <>
      <Section surface="dark" padding="none" className="hero-band">
        <HeroGrid offset={0} />
        <div className="hero-content">
          <h1 className="t-h1-page">One vision. Endless possibilities.</h1>
          <p className="t-lead hero-sub">
            We are building an evolving ecosystem of intelligent products, each designed to address
            meaningful challenges and improve everyday experiences.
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
                  <Button to="/contact/access" variant="secondary" size="sm">
                    Request Early Access
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
