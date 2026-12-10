'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import ProductCard from '@/components/ProductCard';
import SearchField from '@/components/SearchField';
import { Heart } from '@/components/Icons';
import { categories, filterByCategory, searchProducts } from '@/lib/products';

function ShopInner() {
  const params = useSearchParams();
  const initialCat = params.get('cat') || 'all';
  const initialQ = params.get('q') || '';
  const [cat, setCat] = useState(initialCat);
  const chipsRef = useRef(null);

  useEffect(() => {
    const el = chipsRef.current && chipsRef.current.querySelector('.chip.active');
    if (el) el.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [cat]);

  const items = useMemo(() => {
    const byCat = filterByCategory(cat);
    if (!initialQ) return byCat;
    const hits = new Set(searchProducts(initialQ).map((p) => p.slug));
    return byCat.filter((p) => hits.has(p.slug));
  }, [cat, initialQ]);

  return (
    <main className="shell">
      <div className="page-head">
        <h1>Shop</h1>
        <Link href="/wishlist/" className="round-btn" aria-label="Wishlist">
          <Heart size={18} sw={1.9} />
        </Link>
      </div>

      <SearchField initial={initialQ} />

      <div className="chips" ref={chipsRef}>
        {categories.map((c) => (
          <button
            key={c.key}
            type="button"
            className={`chip${cat === c.key ? ' active' : ''}`}
            onClick={() => setCat(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="section-head">
        <h3 style={{ fontSize: 15 }}>
          {items.length} {items.length === 1 ? 'piece' : 'pieces'}
          {initialQ ? ` for “${initialQ}”` : ''}
        </h3>
        <span className="tag lime">EGP</span>
      </div>

      {items.length === 0 ? (
        <div className="empty">
          <strong>Nothing here yet</strong>
          Try another category, or clear the search to see the whole drop.
        </div>
      ) : (
        <div className="grid">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}

      <BottomNav />
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<main className="shell" />}>
      <ShopInner />
    </Suspense>
  );
}
