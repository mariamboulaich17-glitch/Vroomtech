import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/PageHeader';
import { CatalogBrowser } from '@/components/CatalogBrowser';

export const metadata: Metadata = {
  title: 'Catalogue des pièces · VroomTech',
  description:
    'Explorez 12 pièces fictives VroomTech : freinage, suspension, moteur, échappement, jantes forgées, éclairage et aéro. Prototype de démonstration.',
};

export default function CataloguePage() {
  return (
    <div className="bg-[#0a0a0c]">
      <PageHeader
        eyebrow="Catalogue fictif · 12 références"
        title="Catalogue des pièces"
        description="Filtrez par catégorie, marque, modèle ou budget. Prototype : données et prix fictifs en dirhams marocains (DH)."
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#c7c7d1] sm:px-6 lg:px-8">
            Chargement du catalogue...
          </div>
        }
      >
        <CatalogBrowser />
      </Suspense>
    </div>
  );
}
