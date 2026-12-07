'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types';
import { formatPriceDh } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';

interface ProductDetailClientProps {
  product: Product;
}

/**
 * Vue détaillée d'une fiche produit : galerie, avertissement compatibilité,
 * option reprise d'ancienne pièce et ajout au panier.
 */
export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [tradeInOldPart, setTradeInOldPart] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const activeImage = product.images[selectedImageIndex] ?? product.images[0];

  const handleAdd = () => {
    addItem(product, quantity, product.tradeInEligible && tradeInOldPart);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Fil d'Ariane */}
      <nav aria-label="Fil d'Ariane" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#9ca3af]">
        <Link href="/" className="hover:text-white transition-colors py-1">
          Accueil
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/catalogue" className="hover:text-white transition-colors py-1">
          Catalogue
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-white font-semibold">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Galerie images */}
        <div className="space-y-4 lg:col-span-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#252530] bg-[#121216]">
            <Image
              src={activeImage}
              alt={`${product.name} — vue ${selectedImageIndex + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <span className="absolute top-3 start-3 rounded bg-[#0a0a0c]/85 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {product.categoryName}
            </span>
          </div>

          {product.images.length > 1 && (
            <div className="flex flex-wrap gap-3" role="group" aria-label="Vignettes de la galerie">
              {product.images.map((imgSrc, index) => (
                <button
                  key={`${imgSrc}-${index}`}
                  type="button"
                  onClick={() => setSelectedImageIndex(index)}
                  aria-label={`Afficher l'image ${index + 1}`}
                  aria-pressed={selectedImageIndex === index}
                  className={`relative h-20 w-24 overflow-hidden rounded-lg border-2 transition-all ${
                    selectedImageIndex === index
                      ? 'border-[#e3121d]'
                      : 'border-[#272730] opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={imgSrc}
                    alt={`${product.name} miniature ${index + 1}`}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Informations & Actions */}
        <div className="space-y-6 lg:col-span-6">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#e3121d]">
              Réf. {product.sku} · Prototype : données et prix fictifs
            </p>
            <h1 className="vt-heading text-2xl text-white sm:text-3xl lg:text-4xl">
              {product.name}
            </h1>
            <p className="vt-heading text-3xl text-white pt-2">
              {formatPriceDh(product.priceDh)}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-[#d1d5db] sm:text-base">
            {product.description}
          </p>

          {/* Points clés */}
          <ul className="space-y-2 rounded-xl border border-[#24242f] bg-[#121216] p-5">
            {product.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#e5e7eb]">
                <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#e3121d]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Avertissement compatibilité obligatoire */}
          <div
            role="note"
            className="rounded-xl border border-amber-500/40 bg-amber-950/25 p-4 text-sm text-amber-100"
          >
            <p className="font-extrabold uppercase tracking-wide text-amber-300">
              ⚠ Vérifiez la compatibilité avant d&apos;acheter
            </p>
            <p className="mt-1 leading-relaxed text-amber-100/90">
              Les séries, motorisations et équipements d&apos;origine peuvent varier. En cas de doute,{' '}
              <Link href="/demande" className="underline font-bold hover:text-white">
                demandez une vérification avec votre VIN (17 caractères)
              </Link>
              .
            </p>
          </div>

          {/* Option reprise ancienne pièce */}
          <div className="rounded-xl border border-[#262632] bg-[#121216] p-4">
            <label className="flex min-h-[44px] cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={tradeInOldPart}
                disabled={!product.tradeInEligible}
                onChange={(e) => setTradeInOldPart(e.target.checked)}
                className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#e3121d] disabled:cursor-not-allowed"
              />
              <span className="space-y-1">
                <span className="block text-sm font-bold text-white">
                  J&apos;ai une ancienne pièce à reprendre
                </span>
                <span className="block text-xs leading-relaxed text-[#b8b8c4]">
                  {product.tradeInNote}
                </span>
              </span>
            </label>
          </div>

          {/* Quantité + Ajouter au panier */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center justify-between rounded-md border border-[#2f2f3b] bg-[#121216] px-2 sm:w-36">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuer la quantité"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-lg font-bold text-white hover:text-[#e3121d]"
              >
                −
              </button>
              <span className="text-sm font-bold text-white" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Augmenter la quantité"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-lg font-bold text-white hover:text-[#e3121d]"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex min-h-[48px] flex-1 items-center justify-center rounded-md px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white transition-colors ${
                addedFeedback
                  ? 'bg-emerald-600'
                  : 'bg-[#e3121d] hover:bg-[#c50f19]'
              }`}
            >
              {addedFeedback ? 'Ajouté au panier ✓' : 'Ajouter au panier'}
            </button>

            <Link
              href="/panier"
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#343442] bg-[#141419] px-5 py-3 text-sm font-bold text-white hover:border-[#e3121d]"
            >
              Voir le panier
            </Link>
          </div>
        </div>
      </div>

      {/* Tableau des compatibilités */}
      <section aria-labelledby="titre-compatibilites" className="mt-14">
        <h2 id="titre-compatibilites" className="vt-heading text-2xl text-white mb-5">
          Liste des compatibilités indicatives
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#252530] bg-[#121216]">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-[#252530] bg-[#17171d] text-xs uppercase tracking-wider text-[#d1d5db]">
              <tr>
                <th scope="col" className="px-5 py-3.5 text-start font-bold">Marque</th>
                <th scope="col" className="px-5 py-3.5 text-start font-bold">Modèle</th>
                <th scope="col" className="px-5 py-3.5 text-start font-bold">Série / Années</th>
                <th scope="col" className="px-5 py-3.5 text-start font-bold">Motorisations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#202029]">
              {product.compatibilities.map((compat) => (
                <tr key={`${compat.brandId}-${compat.modelId}`}>
                  <td className="px-5 py-4 font-bold text-white">{compat.brandName}</td>
                  <td className="px-5 py-4 text-[#e5e7eb]">{compat.modelName}</td>
                  <td className="px-5 py-4 text-[#c7c7d1]">{compat.series}</td>
                  <td className="px-5 py-4 text-[#c7c7d1]">{compat.engines.join(' · ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
