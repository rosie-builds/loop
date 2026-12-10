'use client';

import Link from 'next/link';
import { useState } from 'react';
import BottomNav from './BottomNav';
import { ArrowLeft, Heart, Check, Recycle, Truck, Shield } from './Icons';
import { useStore } from './StoreProvider';
import { asset, egp } from '@/lib/products';

export default function ProductDetail({ product }) {
  const { addToCart, toggleWish, inWish, cart } = useStore();
  const [added, setAdded] = useState(false);
  const saved = inWish(product.slug);
  const inCart = Boolean(cart[product.slug]);

  return (
    <main className="shell" style={{ paddingBottom: 'calc(var(--nav-h) + 84px)' }}>
      <div className="page-head">
        <Link href="/shop/" className="round-btn" aria-label="Back to shop">
          <ArrowLeft size={18} sw={2} />
        </Link>
        <h1 style={{ fontSize: 13, fontWeight: 600, color: 'var(--muted)' }}>Pre-loved · 1 of 1</h1>
        <button
          type="button"
          className="round-btn"
          aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
          aria-pressed={saved}
          onClick={() => toggleWish(product.slug)}
          style={saved ? { background: 'var(--lime)' } : undefined}
        >
          <Heart size={18} sw={1.9} filled={saved} />
        </button>
      </div>

      <div className="pd-media">
        <img src={asset(product.image)} alt={product.name} />
      </div>

      <div className="pd-body">
        <div className="tags">
          <span className="tag lav">{product.condition}</span>
          <span className="tag lime">{product.badge}</span>
        </div>
        <h2 className="pd-title">{product.name}</h2>
        <div className="pd-price">{egp(product.price)}</div>
        <p className="pd-desc">{product.desc}</p>

        <div className="specs">
          <div className="spec">
            <span>Size</span>
            <span>{product.size}</span>
          </div>
          <div className="spec">
            <span>Era</span>
            <span>{product.era}</span>
          </div>
          <div className="spec">
            <span>Seller</span>
            <span>{product.seller}</span>
          </div>
          <div className="spec">
            <span>Pickup</span>
            <span>{product.location}</span>
          </div>
        </div>

        <div className="note">
          <strong style={{ display: 'block', marginBottom: 4 }}>Why LOOP</strong>
          Every piece is checked by hand and sold once. One of one means when it is gone, it is gone.
        </div>

        <div className="specs" style={{ marginTop: 16 }}>
          <div className="spec">
            <span>
              <Truck size={15} /> Delivery
            </span>
            <span>2-4 days, Cairo &amp; Giza</span>
          </div>
          <div className="spec">
            <span>
              <Shield size={15} /> Buyer cover
            </span>
            <span>Refund if not as described</span>
          </div>
          <div className="spec">
            <span>
              <Recycle size={15} /> Impact
            </span>
            <span>~{Math.round(product.price / 100) * 3} L water saved</span>
          </div>
        </div>
      </div>

      <div className="buy-bar">
        <button
          type="button"
          className={`save-btn${saved ? ' on' : ''}`}
          aria-label="Save to wishlist"
          onClick={() => toggleWish(product.slug)}
        >
          <Heart size={19} sw={1.9} filled={saved} />
        </button>
        {inCart && !added ? (
          <Link href="/cart/" className="btn lime">
            In cart — go to cart
          </Link>
        ) : (
          <button
            type="button"
            className="btn lime"
            onClick={() => {
              addToCart(product.slug);
              setAdded(true);
            }}
          >
            {added ? (
              <>
                Added to cart <Check size={15} sw={2.4} />
              </>
            ) : (
              'Add to cart'
            )}
          </button>
        )}
      </div>

      <div style={{ height: 20 }} />

      <BottomNav />
    </main>
  );
}
