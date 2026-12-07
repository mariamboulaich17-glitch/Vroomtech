'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { SAMPLE_TRACKING_REQUESTS } from '@/lib/catalog';
import type { TrackingStepKey } from '@/types';

const TRACKING_STEPS: { key: TrackingStepKey; label: string; description: string }[] = [
  {
    key: 'recue',
    label: 'Reçue',
    description: 'Demande enregistrée avec les informations du véhicule.',
  },
  {
    key: 'recherche',
    label: 'Recherche en cours',
    description: 'Vérification de compatibilité (VIN / série) et recherche de la référence.',
  },
  {
    key: 'proposition',
    label: 'Proposition envoyée',
    description: 'Offre tarifaire fictive et modalités d’installation transmises pour validation.',
  },
  {
    key: 'livraison',
    label: 'Livraison',
    description: 'Acheminement de la pièce vers votre adresse ou le garage partenaire.',
  },
  {
    key: 'installation',
    label: 'Installation',
    description: 'Montage par un mécanicien qualifié et reprise éventuelle de l’ancienne pièce.',
  },
];

export default function SuiviPage() {
  const [selectedCode, setSelectedCode] = useState(
    SAMPLE_TRACKING_REQUESTS[0]?.code ?? '',
  );
  const [searchInput, setSearchInput] = useState('');
  const [notFoundCode, setNotFoundCode] = useState<string | null>(null);

  const activeRequest = useMemo(
    () =>
      SAMPLE_TRACKING_REQUESTS.find((req) => req.code === selectedCode) ??
      SAMPLE_TRACKING_REQUESTS[0],
    [selectedCode],
  );

  const activeStepIndex = useMemo(() => {
    if (!activeRequest) return 0;
    return TRACKING_STEPS.findIndex((s) => s.key === activeRequest.currentStep);
  }, [activeRequest]);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleaned = searchInput.trim().toUpperCase();
    if (!cleaned) return;
    const found = SAMPLE_TRACKING_REQUESTS.find(
      (req) => req.code.toUpperCase() === cleaned,
    );
    if (found) {
      setSelectedCode(found.code);
      setNotFoundCode(null);
    } else {
      setNotFoundCode(cleaned);
    }
  };

  return (
    <div className="bg-[#0a0a0c]">
      <PageHeader
        eyebrow="Suivi démonstratif · Statuts fictifs"
        title="Suivi de demande"
        description="Consultez l’avancement type d’une demande de pièce rare ou d’une commande. Prototype : données et statuts fictifs sans délai garanti."
      />

      <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        {/* Sélecteur de dossiers fictifs & recherche */}
        <section
          aria-label="Rechercher un dossier fictif"
          className="rounded-xl border border-[#252530] bg-[#121216] p-5 sm:p-6"
        >
          <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex flex-1 flex-col gap-1.5">
              <label
                htmlFor="tracking-code"
                className="text-xs font-bold uppercase tracking-wider text-[#d1d5db]"
              >
                Numéro de dossier fictif
              </label>
              <input
                id="tracking-code"
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Ex. : VT-2026-0418"
                className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3.5 font-mono text-sm uppercase text-white placeholder:font-sans placeholder:normal-case placeholder:text-[#7c7c8a]"
              />
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#e3121d] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#c50f19]"
            >
              Afficher
            </button>
          </form>

          {notFoundCode && (
            <p className="mt-3 text-xs font-semibold text-[#ff6b72]">
              Aucun dossier fictif trouvé pour « {notFoundCode} ». Sélectionnez l’un des exemples ci-dessous.
            </p>
          )}

          <div className="mt-5 border-t border-[#22222c] pt-4">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#9ca3af]">
              Exemples de dossiers fictifs :
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SAMPLE_TRACKING_REQUESTS.map((req) => {
                const isSelected = req.code === activeRequest?.code;
                return (
                  <button
                    key={req.code}
                    type="button"
                    onClick={() => {
                      setSelectedCode(req.code);
                      setSearchInput(req.code);
                      setNotFoundCode(null);
                    }}
                    className={`inline-flex min-h-[44px] items-center rounded-md border px-4 py-2 font-mono text-xs font-bold transition-colors ${
                      isSelected
                        ? 'border-[#e3121d] bg-[#e3121d]/15 text-white'
                        : 'border-[#2d2d39] bg-[#0a0a0c] text-[#d1d5db] hover:border-[#e3121d]/60'
                    }`}
                  >
                    {req.code}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Détails du dossier actif et frise des 5 statuts */}
        {activeRequest && (
          <section
            aria-labelledby="titre-dossier-actif"
            className="rounded-xl border border-[#252530] bg-[#121216] p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-[#22222c] pb-6 sm:flex-row sm:items-start">
              <div className="space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-widest text-[#e3121d]">
                  {activeRequest.updatedAtLabel}
                </p>
                <h2 id="titre-dossier-actif" className="vt-heading text-2xl text-white">
                  Dossier {activeRequest.code}
                </h2>
                <p className="text-sm font-semibold text-[#e5e7eb]">
                  {activeRequest.partName}
                </p>
                <p className="text-sm text-[#b8b8c4]">{activeRequest.vehicle}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-lg border border-[#262632] bg-[#0a0a0c] p-3.5 text-xs sm:min-w-[260px]">
                <div>
                  <span className="block text-[#9ca3af]">Ville</span>
                  <span className="font-bold text-white">{activeRequest.city}</span>
                </div>
                <div>
                  <span className="block text-[#9ca3af]">Installation</span>
                  <span className="font-bold text-white">
                    {activeRequest.installationMode}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="block text-[#9ca3af]">Reprise ancienne pièce</span>
                  <span className="font-bold text-white">
                    {activeRequest.tradeInRequested ? 'Demandée' : 'Non demandée'}
                  </span>
                </div>
              </div>
            </div>

            {/* Étapes */}
            <ol className="mt-8 space-y-4">
              {TRACKING_STEPS.map((step, index) => {
                const isDone = index < activeStepIndex;
                const isCurrent = index === activeStepIndex;

                return (
                  <li
                    key={step.key}
                    className={`flex items-start gap-4 rounded-xl border p-4 transition-colors ${
                      isCurrent
                        ? 'border-[#e3121d] bg-[#e3121d]/10'
                        : isDone
                          ? 'border-[#2c3c34] bg-[#101614]'
                          : 'border-[#23232d] bg-[#0c0c10] opacity-75'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                        isCurrent
                          ? 'bg-[#e3121d] text-white'
                          : isDone
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#1f1f28] text-[#9ca3af]'
                      }`}
                    >
                      {isDone ? '✓' : index + 1}
                    </span>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="vt-heading text-base text-white">
                          {step.label}
                        </h3>
                        {isCurrent && (
                          <span className="rounded bg-[#e3121d] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                            Étape actuelle (fictive)
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#c7c7d1]">{step.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <p className="mt-6 rounded-lg border border-[#24242f] bg-[#0b0b0f] p-4 text-sm text-[#d1d5db]">
              <strong className="text-white">Note dossier : </strong>
              {activeRequest.note}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/demande"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#e3121d] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#c50f19]"
              >
                Créer une nouvelle demande
              </Link>
              <Link
                href="/catalogue"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#343442] px-5 py-2.5 text-sm font-bold text-white hover:border-[#e3121d]"
              >
                Parcourir le catalogue
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
