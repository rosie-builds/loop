'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Search, Sliders } from './Icons';

export default function SearchField({ initial = '', placeholder = 'Search for bags, caps, jewelry...' }) {
  const router = useRouter();
  const [q, setQ] = useState(initial);

  return (
    <form
      className="search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const t = q.trim();
        router.push(t ? `/shop/?q=${encodeURIComponent(t)}` : '/shop/');
      }}
    >
      <Search size={20} sw={2} />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder={placeholder}
        aria-label="Search LOOP"
        type="search"
      />
      <button type="button" className="filter" aria-label="Filters" onClick={() => router.push('/shop/')}>
        <Sliders size={20} sw={1.7} />
      </button>
    </form>
  );
}
