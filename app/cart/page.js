'use client';

import Link from 'next/link';
import { useState } from 'react';
import BottomNav from '@/components/BottomNav';
import { ArrowLeft, Minus, Plus, Check } from '@/components/Icons';
import { useStore } from '@/components/StoreProvider';
import { asset, egp, findProduct } from '@/lib/products';

const DELIVERY = 45;

export default function CartPage() {
  const { cart, setQty, removeFromCart, clearCart, ready } = useStore();
  const [placed, setPlaced] = useState(false);

  const rows = Object.entries(cart)
    .map(([slug, qty]) => ({ product: findProduct(slug), qty }))
    .filter((r) => r.product);

  const subtotal = rows.reduce((sum, r) => sum + r.product.price * r.qty, 0);
  const delivery = rows.length ? DELIVERY : 0;
  const total = subtotal + delivery;

  if (placed) {
    return (
      <main className="shell">
        <div className="page-head">
          <h1>Order placed</h1>
        </div>
        <div className="empty" style={{ paddingTop: 40 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'var(--lime)',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 18px',
            }}
          >
            <Check size={30} sw={2.4} />
          </div>
          <strong>Thank you, Sam</strong>
          {rows.length} {rows.length === 1 ? 'piece' : 'pieces'} saved for you. This is a demo checkout, so nothing was
          charged.
        </div>
        <div style={{ padding: '0 18px' }}>
          <Link href="/shop/" className="btn">
            Keep browsing
          </Link>
        </div>
        <BottomNav />
      </main>
    );
  }

  return (
    <main className="shell">
      <div className="page-head">
        <Link href="/" className="round-btn" aria-label="Back home">
          <ArrowLeft size={18} sw={2} />
        </Link>
        <h1>Your cart</h1>
        <span className="tag lav">{rows.length}</span>
      </div>

      {ready && rows.length === 0 && (
        <div className="empty">
          <strong>Your cart is empty</strong>
          Pre-loved pieces go fast. Have a look at what just dropped.
          <div style={{ marginTop: 18 }}>
            <Link href="/shop/" className="btn lime">
              Shop the drop
            </Link>
          </div>
        </div>
      )}

      {rows.map(({ product, qty }) => (
        <div className="cart-row" key={product.slug}>
          <img src={asset(product.image)} alt={product.name} />
          <div className="info">
            <h4>{product.name}</h4>
            <div className="price">{egp(product.price)}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div className="stepper">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQty(product.slug, qty - 1)}>
                  <Minus size={14} sw={2.2} />
                </button>
                <span>{qty}</span>
                <button type="button" aria-label="Increase quantity" onClick={() => setQty(product.slug, qty + 1)}>
                  <Plus size={14} sw={2.2} />
                </button>
              </div>
              <button type="button" className="remove" onClick={() => removeFromCart(product.slug)}>
                Remove
              </button>
            </div>
          </div>
        </div>
      ))}

      {rows.length > 0 && (
        <>
          <div className="summary">
            <div className="row">
              <span>Subtotal</span>
              <span>{egp(subtotal)}</span>
            </div>
            <div className="row">
              <span>Delivery</span>
              <span>{delivery ? egp(delivery) : '—'}</span>
            </div>
            <div className="row total">
              <span>Total</span>
              <span>{egp(total)}</span>
            </div>
          </div>
          <div className="note">
            Each piece is one of one, so quantities are limited to what is listed. Demo checkout: no payment is taken.
          </div>
          <div style={{ padding: '16px 18px 0' }}>
            <button
              type="button"
              className="btn lime"
              onClick={() => {
                setPlaced(true);
                clearCart();
              }}
            >
              Checkout · {egp(total)}
            </button>
          </div>
        </>
      )}

      <BottomNav />
    </main>
  );
}
