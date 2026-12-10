import { notFound } from 'next/navigation';
import ProductDetail from '@/components/ProductDetail';
import { findProduct, products } from '@/lib/products';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }) {
  const p = findProduct(params.slug);
  return { title: p ? `${p.name} — LOOP` : 'LOOP' };
}

export default function Page({ params }) {
  const product = findProduct(params.slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
