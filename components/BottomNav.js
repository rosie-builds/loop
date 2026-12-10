'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, PlusCircle, Bag, Person } from './Icons';
import { useStore } from './StoreProvider';

export default function BottomNav() {
  const pathname = usePathname() || '/';
  const { cartCount } = useStore();
  const is = (p) => (p === '/' ? pathname === '/' : pathname.startsWith(p));

  return (
    <nav className="nav">
      <Link href="/" className={is('/') ? 'active' : ''}>
        <span className="nav-ico">
          <Home size={22} active={is('/')} />
        </span>
        Home
      </Link>
      <Link href="/shop/" className={is('/shop') ? 'active' : ''}>
        <span className="nav-ico">
          <Search size={22} />
        </span>
        Shop
      </Link>
      <Link href="/sell/" className={is('/sell') ? 'active' : ''}>
        <span className="nav-ico">
          <PlusCircle size={22} />
        </span>
        Sell
      </Link>
      <Link href="/cart/" className={is('/cart') ? 'active' : ''}>
        <span className="nav-ico">
          <Bag size={22} />
          {cartCount > 0 && <span className="badge">{cartCount}</span>}
        </span>
        Cart
      </Link>
      <Link href="/profile/" className={is('/profile') ? 'active' : ''}>
        <span className="nav-ico">
          <Person size={22} active={is('/profile')} />
        </span>
        Profile
      </Link>
    </nav>
  );
}
