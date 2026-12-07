'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';
import { useCart } from '@/context/CartContext';
import { formatPriceDh } from '@/lib/catalog';
import { getDictionary } from '@/i18n';
import type { InstallationOption } from '@/types';

const INSTALLATION_OPTIONS: InstallationOption[] = [
  'sans_installation',
  'domicile',
  'garage_partenaire',
];

export default function PanierPage() {
  const dict = getDictionary('fr');
  const {
    items,
    installation,
    isHydrated,
    subtotalDh,
    tradeInCount,
    updateQuantity,
    toggleTradeIn,
    removeItem,
    setInstallation,
    clearCart,
  } = useCart();

  const [simulatedOrderRef, setSimulatedOrderRef] = useState<string | null>(null);
  const [simulatedSummary, setSimulatedSummary] = useState<{
    count: number;
    subtotal: number;
    installLabel: string;
    tradeInCount: number;
  } | null>(null);

  const handleValidateSimulation = () => {
    const refNumber = `VT-SIM-${Math.floor(100000 + Math.random() * 900000)}`;
    setSimulatedSummary({
      count: items.reduce((acc, item) => acc + item.quantity, 0),
      subtotal: subtotalDh,
      installLabel: dict.installation[installation].label,
      tradeInCount,
    });
    setSimulatedOrderRef(refNumber);
    clearCart();
  };

  return (
    <div className="bg-[#0a0a0c]">
      <PageHeader
        eyebrow="Simulation locale · Aucun paiement réel"
        title="Votre panier"
        description="Ajustez vos quantités, précisez l’option de reprise et choisissez votre mode d’installation. Prototype : données et prix fictifs."
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {simulatedOrderRef && simulatedSummary ? (
          <section
            aria-live="polite"
            className="mx-auto max-w-2xl rounded-xl border border-emerald-500/40 bg-[#111715] p-6 sm:p-8"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Simulation validée · Aucun paiement réel
            </p>
            <h2 className="vt-heading mt-2 text-2xl text-white sm:text-3xl">
              Commande simulée enregistrée
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#d1d5db]">
              Référence fictive générée localement :{' '}
              <strong className="text-white">{simulatedOrderRef}</strong>. Aucun débit bancaire et aucun envoi serveur n&apos;ont été effectués.
            </p>

            <dl className="mt-6 grid gap-3 rounded-lg border border-[#24322d] bg-[#0c110f] p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase text-[#9ca3af]">Articles simulés</dt>
                <dd className="font-bold text-white">{simulatedSummary.count}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-[#9ca3af]">Sous-total fictif</dt>
                <dd className="font-bold text-white">
                  {formatPriceDh(simulatedSummary.subtotal)}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-[#9ca3af]">Installation choisie</dt>
                <dd className="font-bold text-white">{simulatedSummary.installLabel}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-[#9ca3af]">Pièces à reprendre</dt>
                <dd className="font-bold text-white">
                  {simulatedSummary.tradeInCount > 0
                    ? `${simulatedSummary.tradeInCount} référence(s) déclarée(s)`
                    : 'Aucune'}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/catalogue"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#e3121d] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#c50f19]"
              >
                Retour au catalogue
              </Link>
              <Link
                href="/suivi"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#343442] px-5 py-2.5 text-sm font-bold text-white hover:border-[#e3121d]"
              >
                Voir le suivi fictif
              </Link>
            </div>
          </section>
        ) : !isHydrated ? (
          <p className="py-12 text-sm text-[#c7c7d1]">Chargement du panier...</p>
        ) : items.length === 0 ? (
          <section className="rounded-xl border border-[#24242f] bg-[#121216] p-10 text-center">
            <h2 className="vt-heading text-2xl text-white">Votre panier est vide</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-[#c7c7d1]">
              Parcourez nos 12 pièces fictives ou envoyez une demande personnalisée pour un véhicule rare.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/catalogue"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#e3121d] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#c50f19]"
              >
                Explorer le catalogue
              </Link>
              <Link
                href="/demande"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#343442] px-6 py-2.5 text-sm font-bold text-white hover:border-[#e3121d]"
              >
                Demander une pièce
              </Link>
            </div>
          </section>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Liste des articles */}
            <section aria-label="Articles du panier" className="space-y-4 lg:col-span-7">
              {items.map((item) => (
                <article
                  key={item.productId}
                  className="flex flex-col gap-4 rounded-xl border border-[#24242f] bg-[#121216] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
                >
                  <div className="flex items-start gap-4">
                    <Link
                      href={`/catalogue/${item.slug}`}
                      className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-[#2a2a35] bg-[#0a0a0c]"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[#9ca3af]">Réf. {item.sku}</p>
                      <h2 className="text-sm font-bold text-white sm:text-base">
                        <Link
                          href={`/catalogue/${item.slug}`}
                          className="hover:text-[#e3121d] transition-colors"
                        >
                          {item.name}
                        </Link>
                      </h2>
                      <p className="text-sm font-bold text-[#e5e7eb]">
                        {formatPriceDh(item.priceDh)}{' '}
                        <span className="text-xs font-normal text-[#9ca3af]">/ unité (fictif)</span>
                      </p>

                      {item.tradeInEligible && (
                        <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 pt-1 text-xs font-semibold text-[#d1d5db]">
                          <input
                            type="checkbox"
                            checked={item.tradeInOldPart}
                            onChange={() => toggleTradeIn(item.productId)}
                            className="h-4 w-4 accent-[#e3121d]"
                          />
                          Reprise de l&apos;ancienne pièce
                        </label>
                      )}
                    </div>
                  </div>

                  {/* Contrôles quantité & suppression */}
                  <div className="flex items-center justify-between gap-3 border-t border-[#202029] pt-3 sm:border-t-0 sm:pt-0">
                    <div className="flex items-center rounded-md border border-[#2f2f3b] bg-[#0a0a0c]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        aria-label={`Diminuer la quantité de ${item.name}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-base font-bold text-white hover:text-[#e3121d]"
                      >
                        −
                      </button>
                      <span className="min-w-[32px] text-center text-sm font-bold text-white">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        aria-label={`Augmenter la quantité de ${item.name}`}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-base font-bold text-white hover:text-[#e3121d]"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      aria-label={`Supprimer ${item.name} du panier`}
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#2d2d39] px-3 text-xs font-bold text-[#d1d5db] hover:border-[#e3121d] hover:text-[#e3121d]"
                    >
                      Retirer
                    </button>
                  </div>
                </article>
              ))}
            </section>

            {/* Récapitulatif & choix d'installation */}
            <aside
              aria-label="Choix d'installation et validation simulée"
              className="space-y-6 rounded-xl border border-[#252530] bg-[#121216] p-6 lg:col-span-5 lg:self-start"
            >
              <fieldset className="space-y-3">
                <legend className="vt-heading text-lg text-white">
                  Mode d&apos;installation
                </legend>
                <div className="space-y-2.5 pt-1">
                  {INSTALLATION_OPTIONS.map((optionKey) => {
                    const option = dict.installation[optionKey];
                    const selected = installation === optionKey;

                    return (
                      <label
                        key={optionKey}
                        className={`flex min-h-[44px] cursor-pointer items-start gap-3 rounded-lg border p-3.5 transition-colors ${
                          selected
                            ? 'border-[#e3121d] bg-[#e3121d]/10'
                            : 'border-[#272732] bg-[#0d0d11] hover:border-[#3e3e4f]'
                        }`}
                      >
                        <input
                          type="radio"
                          name="installation-mode"
                          value={optionKey}
                          checked={selected}
                          onChange={() => setInstallation(optionKey)}
                          className="mt-1 h-4 w-4 shrink-0 accent-[#e3121d]"
                        />
                        <span className="space-y-0.5">
                          <span className="block text-sm font-bold text-white">
                            {option.label}
                          </span>
                          <span className="block text-xs leading-relaxed text-[#b8b8c4]">
                            {option.description}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="space-y-3 border-t border-[#22222c] pt-5">
                <div className="flex items-center justify-between text-sm text-[#d1d5db]">
                  <span>Sous-total pièces (fictif)</span>
                  <span className="vt-heading text-xl text-white">
                    {formatPriceDh(subtotalDh)}
                  </span>
                </div>

                {tradeInCount > 0 && (
                  <p className="rounded-md border border-[#2b2b36] bg-[#0c0c10] p-3 text-xs leading-relaxed text-[#d1d5db]">
                    Reprise déclarée sur <strong>{tradeInCount}</strong> article(s) : une réduction est appliquée après vérification de l&apos;état de l&apos;ancienne pièce (réemploi ou recyclage).
                  </p>
                )}

                <p className="text-xs text-[#9ca3af]">
                  Prototype : données et prix fictifs. Le bouton ci-dessous simule uniquement une validation sans paiement réel.
                </p>

                <button
                  type="button"
                  onClick={handleValidateSimulation}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#e3121d] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#c50f19]"
                >
                  Valider (simulation)
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
