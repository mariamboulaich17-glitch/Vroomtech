'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { BRANDS, CATEGORIES, PRODUCTS, formatPriceDh } from '@/lib/catalog';
import { ProductCard } from '@/components/ProductCard';

type SortOption = 'relevance' | 'price_asc' | 'price_desc' | 'name_asc';

/**
 * Interface interactive de filtrage, tri et recherche du catalogue (12 produits fictifs).
 */
export function CatalogBrowser() {
  const searchParams = useSearchParams();

  const [categoryId, setCategoryId] = useState(searchParams.get('category') ?? '');
  const [brandId, setBrandId] = useState(searchParams.get('brand') ?? '');
  const [modelId, setModelId] = useState(searchParams.get('model') ?? '');
  const [engineFilter, setEngineFilter] = useState(searchParams.get('engine') ?? '');
  const [maxPrice, setMaxPrice] = useState<number>(30000);
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');

  const availableModels = useMemo(() => {
    if (!brandId) return [];
    return BRANDS.find((b) => b.id === brandId)?.models ?? [];
  }, [brandId]);

  const handleBrandChange = (value: string) => {
    setBrandId(value);
    setModelId('');
    setEngineFilter('');
  };

  const resetAllFilters = () => {
    setCategoryId('');
    setBrandId('');
    setModelId('');
    setEngineFilter('');
    setMaxPrice(30000);
    setQuery('');
    setSortBy('relevance');
  };

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matching = PRODUCTS.filter((product) => {
      if (categoryId && product.categoryId !== categoryId) return false;
      if (product.priceDh > maxPrice) return false;

      if (brandId) {
        const matchesBrand = product.compatibilities.some(
          (c) => c.brandId === brandId,
        );
        if (!matchesBrand) return false;
      }

      if (modelId) {
        const matchesModel = product.compatibilities.some(
          (c) => c.modelId === modelId,
        );
        if (!matchesModel) return false;
      }

      if (engineFilter) {
        const matchesEngine = product.compatibilities.some((c) =>
          c.engines.some((eng) =>
            eng.toLowerCase().includes(engineFilter.toLowerCase()),
          ),
        );
        if (!matchesEngine) return false;
      }

      if (normalizedQuery) {
        const haystack = [
          product.name,
          product.sku,
          product.categoryName,
          product.shortCompatibility,
          product.description,
          ...product.compatibilities.flatMap((c) => [
            c.brandName,
            c.modelName,
            c.series,
            ...c.engines,
          ]),
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });

    const sorted = [...matching];
    if (sortBy === 'price_asc') {
      sorted.sort((a, b) => a.priceDh - b.priceDh);
    } else if (sortBy === 'price_desc') {
      sorted.sort((a, b) => b.priceDh - a.priceDh);
    } else if (sortBy === 'name_asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    }

    return sorted;
  }, [categoryId, brandId, modelId, engineFilter, maxPrice, query, sortBy]);

  const hasActiveFilter =
    Boolean(categoryId || brandId || modelId || engineFilter || query.trim()) ||
    maxPrice < 30000;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Barre de filtres et recherche */}
      <section
        aria-label="Filtres et tri du catalogue"
        className="mb-8 rounded-xl border border-[#252530] bg-[#121216] p-5 sm:p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {/* Recherche texte */}
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label
              htmlFor="cat-search"
              className="text-xs font-semibold uppercase tracking-wider text-[#d1d5db]"
            >
              Recherche (pièce, réf., motorisation)
            </label>
            <input
              id="cat-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ex. : Dodge, étrier, Giulia, LED..."
              className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3 text-sm text-white placeholder:text-[#7c7c8a]"
            />
          </div>

          {/* Catégorie */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="cat-category"
              className="text-xs font-semibold uppercase tracking-wider text-[#d1d5db]"
            >
              Catégorie
            </label>
            <select
              id="cat-category"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3 text-sm text-white"
            >
              <option value="">Toutes</option>
              {CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Marque */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="cat-brand"
              className="text-xs font-semibold uppercase tracking-wider text-[#d1d5db]"
            >
              Marque
            </label>
            <select
              id="cat-brand"
              value={brandId}
              onChange={(e) => handleBrandChange(e.target.value)}
              className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3 text-sm text-white"
            >
              <option value="">Toutes</option>
              {BRANDS.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>

          {/* Modèle */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="cat-model"
              className="text-xs font-semibold uppercase tracking-wider text-[#d1d5db]"
            >
              Modèle
            </label>
            <select
              id="cat-model"
              value={modelId}
              disabled={!brandId}
              onChange={(e) => setModelId(e.target.value)}
              className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3 text-sm text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Tous</option>
              {availableModels.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
            </select>
          </div>

          {/* Tri */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="cat-sort"
              className="text-xs font-semibold uppercase tracking-wider text-[#d1d5db]"
            >
              Trier par
            </label>
            <select
              id="cat-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3 text-sm text-white"
            >
              <option value="relevance">Pertinence</option>
              <option value="price_asc">Prix croissant</option>
              <option value="price_desc">Prix décroissant</option>
              <option value="name_asc">Nom (A–Z)</option>
            </select>
          </div>
        </div>

        {/* Filtre prix max + compteur résultats */}
        <div className="mt-5 flex flex-col gap-4 border-t border-[#22222c] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5 sm:w-80">
            <div className="flex items-center justify-between text-xs font-semibold text-[#d1d5db]">
              <label htmlFor="cat-max-price">Budget maximum</label>
              <span className="text-white">{formatPriceDh(maxPrice)}</span>
            </div>
            <input
              id="cat-max-price"
              type="range"
              min={8000}
              max={30000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="h-6 w-full cursor-pointer accent-[#e3121d]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {engineFilter && (
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e3121d]/50 bg-[#e3121d]/15 px-3 py-1.5 text-xs font-semibold text-white">
                Motorisation : {engineFilter}
                <button
                  type="button"
                  onClick={() => setEngineFilter('')}
                  aria-label="Retirer le filtre de motorisation"
                  className="text-[#ff8a90] hover:text-white"
                >
                  ✕
                </button>
              </span>
            )}

            <p className="text-sm font-semibold text-[#d1d5db]">
              <span className="text-white">{filteredProducts.length}</span> pièce
              {filteredProducts.length > 1 ? 's' : ''} affichée
              {filteredProducts.length > 1 ? 's' : ''}
            </p>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#343442] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#e3121d]"
              >
                Réinitialiser
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Grille des produits */}
      {filteredProducts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#252530] bg-[#121216] p-10 text-center">
          <h2 className="vt-heading text-2xl text-white">
            Aucune pièce ne correspond à ces critères
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#c7c7d1]">
            Votre référence est peut-être hors catalogue ou propre à un modèle rare. Envoyez-nous une demande avec les informations du véhicule ou le numéro VIN.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#343442] px-5 py-2.5 text-sm font-bold text-white hover:border-[#e3121d]"
            >
              Afficher tout le catalogue
            </button>
            <Link
              href="/demande"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#e3121d] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#c50f19]"
            >
              Demander une pièce introuvable
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
