import { ProductCards } from '../components/ProductCards';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProductsPage() {
  useDocumentMeta(
    'Products — KAELUNE',
    'Try the Sakhi beta preview and discover FinIntel for chartered accountants.'
  );

  return (
    <section className="product-library">
      <h1>Our products</h1>
      <p>Try Sakhi Beta and follow our plans for FinIntel.</p>
      <ProductCards/>
    </section>
  );
}
