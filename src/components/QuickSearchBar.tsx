'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BRANDS } from '@/lib/catalog';
import { getDictionary } from '@/i18n';

/**
 * Barre de recherche rapide sur l'accueil :
 * Marque -> Modèle -> Motorisation -> Nom de pièce, puis redirection vers /catalogue.
 */
export function QuickSearchBar() {
  const router = useRouter();
  const dict = getDictionary('fr');

  const [brandId, setBrandId] = useState('');
  const [modelId, setModelId] = useState('');
  const [engine, setEngine] = useState('');
  const [query, setQuery] = useState('');

  const availableModels = useMemo(() => {
    if (!brandId) return [];
    return BRANDS.find((b) => b.id === brandId)?.models ?? [];
  }, [brandId]);

  const availableEngines = useMemo(() => {
    if (!modelId) {
      return availableModels.flatMap((m) => m.engines);
    }
    return availableModels.find((m) => m.id === modelId)?.engines ?? [];
  }, [availableModels, modelId]);

  const uniqueEngines = useMemo(
    () => Array.from(new Set(availableEngines)),
    [availableEngines],
  );

  const handleBrandChange = (value: string) => {
    setBrandId(value);
    setModelId('');
    setEngine('');
  };

  const handleModelChange = (value: string) => {
    setModelId(value);
    setEngine('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (brandId) params.set('brand', brandId);
    if (modelId) params.set('model', modelId);
    if (engine) params.set('engine', engine);
    if (query.trim()) params.set('q', query.trim());

    const qs = params.toString();
    router.push(qs ? `/catalogue?${qs}` : '/catalogue');
  };

  return (
    <section
      aria-labelledby="titre-recherche-rapide"
      className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <div className="rounded-xl border border-[#2a2a35] bg-[#121216]/95 p-5 shadow-2xl shadow-black/60 backdrop-blur-md sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 id="titre-recherche-rapide" className="vt-heading text-lg text-white sm:text-xl">
            {dict.search.title}
          </h2>
          <span className="text-xs font-medium text-[#b8b8c4]">
            Filtrez instantanément le catalogue fictif
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
        >
          {/* Marque */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="home-brand"
              className="text-xs font-semibold uppercase tracking-wider text-[#d1d5db]"
            >
              {dict.search.brandLabel}
            </label>
            <select
              id="home-brand"
              value={brandId}
              onChange={(e) => handleBrandChange(e.target.value)}
              className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3 text-sm text-white transition-colors hover:border-[#4b4b5c]"
            >
              <option value="">{dict.search.brandPlaceholder}</option>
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
              htmlFor="home-model"
              className="text-xs font-semibold uppercase tracking-wider text-[#d1d5db]"
            >
              {dict.search.modelLabel}
            </label>
            <select
              id="home-model"
              value={modelId}
              disabled={!brandId}
              onChange={(e) => handleModelChange(e.target.value)}
              className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3 text-sm text-white transition-colors hover:border-[#4b4b5c] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">{dict.search.modelPlaceholder}</option>
              {availableModels.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.name}
                </option>
              ))}
            </select>
          </div>

          {/* Motorisation */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="home-engine"
              className="text-xs font-semibold uppercase tracking-wider text-[#d1d5db]"
            >
              {dict.search.engineLabel}
            </label>
            <select
              id="home-engine"
              value={engine}
              disabled={!brandId}
              onChange={(e) => setEngine(e.target.value)}
              className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3 text-sm text-white transition-colors hover:border-[#4b4b5c] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">{dict.search.enginePlaceholder}</option>
              {uniqueEngines.map((eng) => (
                <option key={eng} value={eng}>
                  {eng}
                </option>
              ))}
            </select>
          </div>

          {/* Nom de pièce */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="home-query"
              className="text-xs font-semibold uppercase tracking-wider text-[#d1d5db]"
            >
              {dict.search.queryLabel}
            </label>
            <input
              id="home-query"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={dict.search.queryPlaceholder}
              className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3 text-sm text-white placeholder:text-[#7c7c8a] transition-colors hover:border-[#4b4b5c]"
            />
          </div>

          {/* Bouton de soumission */}
          <button
            type="submit"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#e3121d] px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#c50f19]"
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            {dict.search.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
