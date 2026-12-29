import { ProductCards } from '../components/ProductCards';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProductsPage() {
  useDocumentMeta(
    'Products — KAELUNE',
    'Explore Sakhi, expected by the end of January 2027, and CA CRM, launching by the end of February 2027.'
  );

  return (
    <section className="product-library">
      <h1>Our products</h1>
      <p>Try the Sakhi preview and follow our plans for CA CRM.</p>
      <ProductCards/>
    </section>
  );
}
