import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../data/company';
import { SakhiCard } from '../components/DesktopWidget';
import { PracticeWindow } from '../components/PracticeWindow';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function ProductsPage() {
  useDocumentMeta('Products — KAELUNE', 'Explore CA CRM for chartered accountants and the Sakhi desktop widget.');
  return (
    <section className="product-library">
      <h1>Our products</h1>
      <p>CA CRM and Sakhi are launching soon. Explore both with sample data.</p>
      <div className="product-pair">
        {PRODUCTS.map(product => (
          <Link key={product.slug} to={product.href}>
            <div className="product-art">{product.slug === 'sakhi' ? <SakhiCard/> : <PracticeWindow/>}</div>
            <h2>{product.name} <ArrowUpRight/></h2>
            <p>{product.description}</p>
            <small>{product.availability}</small>
          </Link>
        ))}
      </div>
    </section>
  );
}
