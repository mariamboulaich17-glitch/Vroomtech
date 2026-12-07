'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';

const PREVIEW_ZONES = [
  {
    id: 'freinage',
    label: 'Freinage haute endurance',
    categoryQuery: 'freinage',
    summary:
      'Étriers multi-pistons, disques bi-matière rainurés/percés et durites aviation contrôlés selon le diamètre de jante.',
  },
  {
    id: 'suspension',
    label: 'Châssis & combinés filetés',
    categoryQuery: 'suspension',
    summary:
      'Combinés réglables en hauteur et hydraulique, coupelles CNC et éléments de train adaptés au roulage routier ou piste.',
  },
  {
    id: 'echappement',
    label: 'Échappement à valves',
    categoryQuery: 'echappement',
    summary:
      'Lignes inox ou titane à valves pilotables avec intégration propre dans le diffuseur arrière.',
  },
  {
    id: 'carrosserie-aero',
    label: 'Aérodynamique & carbone',
    categoryQuery: 'carrosserie-aero',
    summary:
      'Lames avant, ailettes et diffuseurs pour optimiser l’appui et la cohérence esthétique du véhicule.',
  },
];

export default function PreparationPage() {
  const [activeZoneId, setActiveZoneId] = useState(PREVIEW_ZONES[0].id);
  const activeZone =
    PREVIEW_ZONES.find((z) => z.id === activeZoneId) ?? PREVIEW_ZONES[0];

  return (
    <div className="bg-[#0a0a0c]">
      <PageHeader
        eyebrow="Performance & Style · Particuliers et ateliers"
        title="Préparation auto"
        description="Un accompagnement pensé pour les passionnés de préparation automobile et les entreprises spécialisées dans les projets haut de gamme."
      />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        {/* Présentation principale */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e3121d]">
              Approche technique & esthétique
            </p>
            <h2 className="vt-heading text-2xl text-white sm:text-3xl">
              Des pièces cohérentes pour chaque projet de préparation
            </h2>
            <p className="text-sm leading-relaxed text-[#d1d5db] sm:text-base">
              Que vous prépariez un véhicule personnel orienté performance et style ou que vous gériez un atelier de préparation haut de gamme, VroomTech facilite la sélection de composants fiables, la vérification de compatibilité (motorisation, série, VIN) et le montage en garage partenaire.
            </p>
            <ul className="space-y-3 text-sm text-[#e5e7eb]">
              <li className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#e3121d]" />
                <span>
                  <strong className="text-white">Passionnés :</strong> freinage, suspension, jantes forgées, échappement et éléments carbone sélectionnés selon votre base.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#e3121d]" />
                <span>
                  <strong className="text-white">Entreprises de préparation :</strong> recherche de références spécifiques sur modèles rares et reprise des pièces d’origine valorisables.
                </span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/catalogue"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#e3121d] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#c50f19]"
              >
                Explorer le catalogue
              </Link>
              <Link
                href="/demande"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#343442] bg-[#121216] px-5 py-2.5 text-sm font-bold text-white hover:border-[#e3121d]"
              >
                Demander une pièce spécifique
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#262632] bg-[#121216] shadow-2xl">
              <Image
                src="/images/tuning-car.jpg"
                alt="Véhicule préparé en atelier sombre avec diffuseur carbone, jante forgée noire et étrier rouge"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Encart obligatoire : Bientôt : exploration 3D de la voiture */}
        <section
          aria-labelledby="titre-exploration-3d"
          className="rounded-2xl border border-[#e3121d]/50 bg-gradient-to-br from-[#191014] via-[#121216] to-[#0d0d11] p-6 sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <span className="inline-block rounded-full border border-[#e3121d]/50 bg-[#e3121d]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#ff7d84]">
                Feuille de route produit
              </span>
              <h2 id="titre-exploration-3d" className="vt-heading text-2xl text-white sm:text-3xl">
                Bientôt : exploration 3D de la voiture
              </h2>
              <p className="text-sm leading-relaxed text-[#d1d5db]">
                Nous préparons une vue interactive en 3D permettant de tourner autour du véhicule et de cliquer directement sur chaque zone (freinage, châssis, échappement, carrosserie) pour afficher les pièces compatibles.
              </p>
              <p className="text-xs text-[#9ca3af]">
                Aperçu conceptuel des futures zones interactives ci-contre (prototype statique).
              </p>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <div
                role="tablist"
                aria-label="Zones du futur explorateur 3D"
                className="grid gap-2.5 sm:grid-cols-2"
              >
                {PREVIEW_ZONES.map((zone) => {
                  const isActive = zone.id === activeZone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveZoneId(zone.id)}
                      className={`min-h-[44px] rounded-lg border px-4 py-3 text-start text-sm font-bold transition-colors ${
                        isActive
                          ? 'border-[#e3121d] bg-[#e3121d] text-white'
                          : 'border-[#2d2d38] bg-[#0c0c10] text-[#d1d5db] hover:border-[#e3121d]/60'
                      }`}
                    >
                      {zone.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                className="rounded-xl border border-[#2a2a36] bg-[#0b0b0f] p-5"
              >
                <h3 className="vt-heading text-lg text-white">{activeZone.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#c7c7d1]">
                  {activeZone.summary}
                </p>
                <div className="mt-4">
                  <Link
                    href={`/catalogue?category=${activeZone.categoryQuery}`}
                    className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#ff7d84] hover:text-white transition-colors"
                  >
                    Voir les pièces associées dans le catalogue →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
