'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { Product, money } from '@/data/products';
import { useStore } from '@/context/Store';

const FALLBACK_IMAGE = '/images/hero-maison-sillage.png';

export function ProductCard({ product }: { product: Product }) {
  const { add, has, toggle } = useStore();
  const saved = has(product.id);

  return (
    <article className="group flex h-full min-w-0 flex-col">
      <div className="product-image relative shrink-0">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="block h-full w-full"
        >
          <img
            src={product.image}
            alt={`${product.name} Eau de Parfum`}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = FALLBACK_IMAGE;
            }}
            className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggle(product.id)}
          aria-label={`${saved ? 'Remove' : 'Add'} ${product.name} ${saved ? 'from' : 'to'} wishlist`}
          aria-pressed={saved}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border border-line bg-white/95 transition-colors hover:bg-white"
        >
          <Heart size={17} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex min-h-[3.5rem] items-start justify-between gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="product-card-title min-w-0 font-display text-xl leading-7 hover:underline"
          >
            {product.name}
          </Link>
          <span className="shrink-0 pt-1 text-sm">{money(product.price)}</span>
        </div>
        <p className="product-card-description mt-1 min-h-10 text-xs leading-5 text-muted">
          <span className="text-ink">{product.family}</span>
          <span aria-hidden="true"> · </span>
          {product.notes}
        </p>
        <button
          type="button"
          onClick={() => add(product)}
          className="button-outline mt-auto min-h-[46px] w-full"
        >
          Add to Bag — {product.size}
        </button>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid auto-rows-fr grid-cols-1 items-stretch gap-x-6 gap-y-10 min-[480px]:grid-cols-2 lg:grid-cols-4">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
