'use client';

import Link from 'next/link';
import { Heart } from './Icons';
import { useStore } from './StoreProvider';
import { asset, egp } from '@/lib/products';

export default function ProductCard({ product }) {
  const { toggleWish, inWish } = useStore();
  const saved = inWish(product.slug);

  return (
    <Link href={`/product/${product.slug}/`} className="card">
      <div className="card-media">
        <img src={asset(product.image)} alt={product.name} loading="lazy" />
        <button
          type="button"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={saved}
          className={`wish${saved ? ' on' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWish(product.slug);
          }}
        >
          <Heart size={13} filled={saved} sw={2} />
        </button>
      </div>
      <h4>{product.name}</h4>
      <div className="price">{egp(product.price)}</div>
      <div className="tags">
        <span className="tag lav">{product.condition}</span>
        <span className="tag lime">{product.badge}</span>
      </div>
    </Link>
  );
}
