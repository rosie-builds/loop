'use client';

import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import { useStore } from '@/components/StoreProvider';
import { ArrowRight } from '@/components/Icons';

export default function ProfilePage() {
  const { wishCount, cartCount } = useStore();

  return (
    <main className="shell">
      <div className="profile-top">
        <div className="avatar">S</div>
        <div>
          <h2>Sam</h2>
          <p>Looping since 2026 · Cairo</p>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <b>{cartCount}</b>
          <span>IN CART</span>
        </div>
        <div className="stat">
          <b>{wishCount}</b>
          <span>SAVED</span>
        </div>
        <div className="stat">
          <b>3</b>
          <span>ORDERS</span>
        </div>
      </div>

      <div className="menu">
        <Link href="/wishlist/">
          Wishlist <ArrowRight size={15} sw={2} className="muted" />
        </Link>
        <Link href="/cart/">
          Cart <ArrowRight size={15} sw={2} className="muted" />
        </Link>
        <Link href="/sell/">
          Sell a piece <ArrowRight size={15} sw={2} className="muted" />
        </Link>
        <button type="button">
          Delivery address <span className="muted">Zamalek, Cairo</span>
        </button>
        <button type="button">
          Payment <span className="muted">Cash on delivery</span>
        </button>
        <button type="button">
          Help &amp; returns <span className="muted">24/7</span>
        </button>
      </div>

      <div className="note" style={{ marginTop: 18 }}>
        LOOP keeps good clothes in circulation. Every pre-loved piece you buy keeps roughly 3 kg of textile out of
        landfill.
      </div>

      <div className="foot">LOOP · PRE-LOVED BETTER DAYS</div>

      <BottomNav />
    </main>
  );
}
