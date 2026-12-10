'use client';

import { useState } from 'react';
import BottomNav from '@/components/BottomNav';
import { Check, ArrowLeft } from '@/components/Icons';
import Link from 'next/link';
import { categories } from '@/lib/products';

export default function SellPage() {
  const [form, setForm] = useState({ name: '', category: 'bags', condition: 'Pre-loved', price: '', note: '' });
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  if (sent) {
    return (
      <main className="shell">
        <div className="page-head">
          <h1>Sell</h1>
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
          <strong>{form.name || 'Your piece'} is in review</strong>
          Our team checks every listing by hand. This is a demo, so nothing was sent anywhere.
        </div>
        <div style={{ padding: '0 18px' }}>
          <button type="button" className="btn ghost" onClick={() => setSent(false)}>
            List another piece
          </button>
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
        <h1>Sell a piece</h1>
      </div>

      <div className="note" style={{ marginTop: 16 }}>
        Give a piece its second life. Add a few details and we will review it for the next Thrift Drop.
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <div className="field">
          <label htmlFor="name">What is it?</label>
          <input id="name" value={form.name} onChange={set('name')} placeholder="e.g. Coach shoulder bag" required />
        </div>
        <div className="field">
          <label htmlFor="category">Category</label>
          <select id="category" value={form.category} onChange={set('category')}>
            {categories
              .filter((c) => c.key !== 'all')
              .map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label}
                </option>
              ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="condition">Condition</label>
          <select id="condition" value={form.condition} onChange={set('condition')}>
            <option>Pre-loved</option>
            <option>Vintage</option>
            <option>Y2K</option>
            <option>Classic</option>
            <option>Daily</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="price">Your price (EGP)</label>
          <input id="price" value={form.price} onChange={set('price')} inputMode="numeric" placeholder="1200" required />
        </div>
        <div className="field">
          <label htmlFor="note">Anything to know?</label>
          <textarea id="note" rows={3} value={form.note} onChange={set('note')} placeholder="Scuffs, sizing, where you got it" />
        </div>
        <div style={{ padding: '18px 18px 0' }}>
          <button type="submit" className="btn lime">
            Submit for review
          </button>
        </div>
      </form>

      <BottomNav />
    </main>
  );
}
