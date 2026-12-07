'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/types';
import { formatPriceDh } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

/**
 * Carte produit réutilisable pour les grilles du catalogue et de l'accueil.
 */
export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product, 1, false);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1400);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#24242e] bg-[#121216] transition-all hover:border-[#e3121d]/60 hover:shadow-xl hover:shadow-black/50">
      <Link
        href={`/catalogue/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#0e0e12]"
      >
        <Image
          src={product.images[0] ?? '/images/part-brake.jpg'}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute top-3 start-3 rounded bg-[#0a0a0c]/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
          {product.categoryName}
        </span>
        {product.tradeInEligible && (
          <span className="absolute bottom-3 start-3 rounded bg-[#e3121d]/90 px-2.5 py-1 text-[11px] font-bold text-white">
            Reprise possible
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#9ca3af]">Réf. {product.sku}</p>
          <h3 className="text-base font-bold leading-snug text-white">
            <Link
              href={`/catalogue/${product.slug}`}
              className="hover:text-[#e3121d] transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          <p className="text-sm leading-relaxed text-[#c7c7d1]">
            <span className="font-semibold text-white">Compatibilité : </span>
            {product.shortCompatibility}
          </p>
        </div>

        <div className="space-y-3 border-t border-[#202029] pt-4">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <p className="vt-heading text-xl text-white">
                {formatPriceDh(product.priceDh)}
              </p>
              <p className="text-[11px] text-[#9ca3af]">Prix fictif (prototype)</p>
            </div>
            <Link
              href={`/catalogue/${product.slug}`}
              className="inline-flex min-h-[44px] items-center text-xs font-bold uppercase tracking-wider text-[#d1d5db] hover:text-white transition-colors"
            >
              Détails →
            </Link>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold transition-colors ${
              justAdded
                ? 'bg-emerald-600 text-white'
                : 'bg-[#e3121d] text-white hover:bg-[#c50f19]'
            }`}
          >
            {justAdded ? 'Ajouté au panier ✓' : 'Ajouter au panier'}
          </button>
        </div>
      </div>
    </article>
  );
}
