'use client';

import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import ProductCard from '@/components/ProductCard';
import { ArrowLeft } from '@/components/Icons';
import { useStore } from '@/components/StoreProvider';
import { findProduct } from '@/lib/products';

export default function WishlistPage() {
  const { wish, ready } = useStore();
  const items = wish.map(findProduct).filter(Boolean);

  return (
    <main className="shell">
      <div className="page-head">
        <Link href="/" className="round-btn" aria-label="Back home">
          <ArrowLeft size={18} sw={2} />
        </Link>
        <h1>Wishlist</h1>
        <span className="tag lime">{items.length}</span>
      </div>

      {ready && items.length === 0 && (
        <div className="empty">
          <strong>No saves yet</strong>
          Tap the heart on any piece to keep it here for later.
          <div style={{ marginTop: 18 }}>
            <Link href="/shop/" className="btn lime">
              Browse the drop
            </Link>
          </div>
        </div>
      )}

      {items.length > 0 && (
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
