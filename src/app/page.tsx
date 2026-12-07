import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getDictionary } from '@/i18n';
import { PRODUCTS } from '@/lib/catalog';
import { QuickSearchBar } from '@/components/QuickSearchBar';
import { ProductCard } from '@/components/ProductCard';

/**
 * Icônes vectorielles génériques pour les 5 services (sans aucun logo de marque auto).
 */
function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case 'rare':
      return (
        <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
          <path d="M11 8v6M8 11h6" />
        </svg>
      );
    case 'vin':
      return (
        <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'delivery':
      return (
        <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="1" y="3" width="15" height="13" rx="2" />
          <path d="M16 8h4l3 3v5h-7V8z" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      );
    case 'install':
      return (
        <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case 'tradein':
    default:
      return (
        <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
          <path d="M11 19h8.2a1.8 1.8 0 0 0 1.55-.89 1.76 1.76 0 0 0 0-1.78L17 9.5" />
          <path d="M9.5 5.5 11.4 3a1.6 1.6 0 0 1 2.6 0L16 5.5" />
          <path d="m14 16-2 3 2 3" />
        </svg>
      );
  }
}

export default function HomePage() {
  const dict = getDictionary('fr');
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="bg-[#0a0a0c]">
      {/* Section Hero */}
      <section className="relative overflow-hidden border-b border-[#1f1f28] bg-[#0a0a0c]">
        <div className="relative mx-auto grid min-h-[540px] max-w-7xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          {/* Contenu texte */}
          <div className="vt-fade-up relative z-10 space-y-6 lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#e3121d]/40 bg-[#e3121d]/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#ff6b72]">
              {dict.hero.eyebrow}
            </p>

            <div className="space-y-2">
              <h1 className="vt-heading text-4xl leading-[1.05] text-white sm:text-5xl lg:text-6xl">
                {dict.hero.title}
              </h1>
              <p className="vt-heading text-xl text-[#e3121d] sm:text-2xl">
                {dict.brand.slogan}
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#d1d5db] sm:text-lg">
              {dict.hero.subtitle}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <Link
                href="/catalogue"
                className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#e3121d] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#c50f19]"
              >
                {dict.hero.ctaCatalog}
              </Link>
              <Link
                href="/demande"
                className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#3a3a48] bg-[#141419] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:border-[#e3121d] hover:bg-[#1b1b23]"
              >
                {dict.hero.ctaRequest}
              </Link>
            </div>
          </div>

          {/* Visuel voiture de studio sans marque */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#24242f] bg-[#0d0d11] shadow-2xl shadow-black/80">
              <Image
                src="/images/hero-car.jpg"
                alt="Voiture de sport sombre en studio illustrant l'univers VroomTech"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-tr from-[#0a0a0c]/70 via-transparent to-[#e3121d]/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Barre de recherche rapide */}
      <QuickSearchBar />

      {/* Section 5 Services */}
      <section aria-labelledby="titre-services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e3121d]">
            Accompagnement complet
          </p>
          <h2 id="titre-services" className="vt-heading text-3xl text-white sm:text-4xl">
            {dict.services.sectionTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#c7c7d1] sm:text-base">
            {dict.services.sectionSubtitle}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dict.services.items.map((service, index) => (
            <article
              key={service.id}
              className="vt-fade-up flex flex-col justify-between rounded-xl border border-[#24242f] bg-[#121216] p-6 transition-colors hover:border-[#e3121d]/60"
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[#e3121d]/15 text-[#e3121d]">
                    <ServiceIcon id={service.id} />
                  </span>
                  <span className="vt-heading text-2xl text-[#2d2d39]">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="vt-heading text-lg text-white mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#c7c7d1]">
                  {service.description}
                </p>
              </div>
            </article>
          ))}

          {/* Carte passerelle vers la demande sur mesure */}
          <article className="flex flex-col justify-between rounded-xl border border-[#e3121d]/40 bg-gradient-to-br from-[#1b1013] to-[#121216] p-6">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#e3121d]">
                Pièce introuvable ?
              </p>
              <h3 className="vt-heading text-xl text-white">
                Recherche dédiée avec ou sans VIN
              </h3>
              <p className="text-sm leading-relaxed text-[#d1d5db]">
                Dodge, Alfa Romeo ou modèle importé : décrivez votre besoin pour lancer une recherche ciblée.
              </p>
            </div>
            <div className="pt-6">
              <Link
                href="/demande"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#e3121d] px-4 py-2.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-[#c50f19]"
              >
                Envoyer une demande
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Aperçu du catalogue fictif */}
      <section
        aria-labelledby="titre-apercu-catalogue"
        className="border-y border-[#1f1f28] bg-[#0e0e12] py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e3121d]">
                Sélection fictive
              </p>
              <h2 id="titre-apercu-catalogue" className="vt-heading text-3xl text-white sm:text-4xl">
                Aperçu du catalogue
              </h2>
            </div>
            <Link
              href="/catalogue"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#343442] bg-[#14141a] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#e3121d] hover:text-[#e3121d]"
            >
              Voir les 12 pièces →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section Pour qui ? */}
      <section aria-labelledby="titre-pour-qui" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e3121d]">
            Clients cibles
          </p>
          <h2 id="titre-pour-qui" className="vt-heading text-3xl text-white sm:text-4xl">
            {dict.audiences.sectionTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#c7c7d1] sm:text-base">
            {dict.audiences.sectionSubtitle}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {dict.audiences.items.map((audience) => (
            <article
              key={audience.id}
              className="flex flex-col justify-between rounded-xl border border-[#24242f] bg-[#121216] p-7 transition-colors hover:border-[#e3121d]/50"
            >
              <div className="space-y-3">
                <span className="inline-block rounded bg-[#1d1d26] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#e3121d]">
                  {audience.tag}
                </span>
                <h3 className="vt-heading text-xl text-white">{audience.title}</h3>
                <p className="text-sm leading-relaxed text-[#c7c7d1]">
                  {audience.description}
                </p>
              </div>
              <div className="mt-6 border-t border-[#202029] pt-4">
                <Link
                  href={audience.id === 'rare-seekers' ? '/demande' : '/preparation'}
                  className="inline-flex min-h-[44px] items-center text-sm font-bold text-white hover:text-[#e3121d] transition-colors"
                >
                  {audience.id === 'rare-seekers'
                    ? 'Déposer une demande →'
                    : 'Découvrir la préparation auto →'}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
