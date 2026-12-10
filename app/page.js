import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import ProductCard from '@/components/ProductCard';
import SearchField from '@/components/SearchField';
import { ArrowRight, Bell, Heart, Handbag, Cap, Ring, Shades, Belt } from '@/components/Icons';
import { asset, products } from '@/lib/products';

const cats = [
  { key: 'bags', label: 'Bags', Icon: Handbag },
  { key: 'caps', label: 'Caps', Icon: Cap },
  { key: 'jewelry', label: 'Jewelry', Icon: Ring },
  { key: 'shades', label: 'Shades', Icon: Shades },
  { key: 'belts', label: 'Belts', Icon: Belt },
];

export default function HomePage() {
  return (
    <main className="shell">
      <header className="top">
        <div>
          <div className="logo">LOOP</div>
          <div className="logo-sub">PRE-LOVED BETTER DAYS</div>
        </div>
        <div className="top-icons">
          <button type="button" className="icon-btn" aria-label="Notifications">
            <Bell size={22} />
            <span className="dot" />
          </button>
          <Link href="/wishlist/" className="icon-btn" aria-label="Wishlist">
            <Heart size={22} />
          </Link>
        </div>
      </header>

      <section className="greet">
        <h1>
          Hey, Sam
          <svg className="wave" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M9.6 3.3a1.1 1.1 0 0 1 2.2 0v5.1h.9V2.6a1.1 1.1 0 0 1 2.2 0v5.8h.9V4.3a1.1 1.1 0 0 1 2.2 0v9.6c0 4.2-2.8 6.9-6.6 6.9-3.1 0-5-1.6-6-4.2l-1.3-3.4a1.3 1.3 0 0 1 2.2-1.3l1.2 2.4V3.3Z" />
          </svg>
        </h1>
        <p>Good style always comes back.</p>
      </section>

      <SearchField />

      <section className="hero">
        <div className="hero-copy">
          <h2>
            Thrift
            <br />
            Drop 04
          </h2>
          <div className="kicker">
            FRESH VINTAGE
            <br />
            EVERY FRIDAY.
          </div>
          <Link href="/shop/" className="hero-btn">
            Shop the drop <ArrowRight size={14} sw={2.4} />
          </Link>
        </div>
        <img className="hero-art" src={asset('/assets/hero-drop.png')} alt="Thrift Drop 04 — green vintage bag" />
      </section>

      <nav className="cats" aria-label="Categories">
        {cats.map(({ key, label, Icon }) => (
          <Link key={key} href={`/shop/?cat=${key}`} className="cat">
            <Icon size={23} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      <div className="section-head">
        <h3>Just dropped</h3>
        <Link href="/shop/" className="pill">
          See all <ArrowRight size={13} sw={2.4} />
        </Link>
      </div>

      <div className="rail">
        {products.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>

      <div className="foot">LOOP · PRE-LOVED BETTER DAYS</div>

      <BottomNav />
    </main>
  );
}
