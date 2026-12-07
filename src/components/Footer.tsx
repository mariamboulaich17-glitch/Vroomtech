import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getDictionary } from '@/i18n';

/**
 * Pied de page global de VroomTech.
 * Présente les liens du site, les réseaux sociaux officiels et la mention prototype.
 */
export function Footer() {
  const dict = getDictionary('fr');

  return (
    <footer className="border-t border-[#272730] bg-[#070709] text-[#d1d5db]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Identité */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-md bg-white px-2.5 py-1"
              aria-label="VroomTech — Accueil"
            >
              <Image
                src="/images/vroomtech-logo-clean.jpg"
                alt="Logo VroomTech"
                width={156}
                height={48}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="vt-heading text-sm text-[#e3121d]">{dict.brand.slogan}</p>
            <p className="max-w-sm text-sm leading-relaxed text-[#b8b8c4]">
              {dict.footer.tagline}
            </p>
            <p className="inline-flex items-center rounded border border-[#2d2d38] bg-[#121216] px-3 py-1.5 text-xs font-semibold text-white">
              {dict.brand.prototypeNotice}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="vt-heading text-sm text-white mb-4">
              {dict.footer.navigationTitle}
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/catalogue"
                  className="inline-flex min-h-[44px] items-center hover:text-white transition-colors"
                >
                  Catalogue des pièces
                </Link>
              </li>
              <li>
                <Link
                  href="/demande"
                  className="inline-flex min-h-[44px] items-center hover:text-white transition-colors"
                >
                  Demander une pièce rare
                </Link>
              </li>
              <li>
                <Link
                  href="/suivi"
                  className="inline-flex min-h-[44px] items-center hover:text-white transition-colors"
                >
                  Suivi de demande
                </Link>
              </li>
              <li>
                <Link
                  href="/preparation"
                  className="inline-flex min-h-[44px] items-center hover:text-white transition-colors"
                >
                  Préparation auto &amp; 3D
                </Link>
              </li>
              <li>
                <Link
                  href="/panier"
                  className="inline-flex min-h-[44px] items-center hover:text-white transition-colors"
                >
                  Panier &amp; simulation
                </Link>
              </li>
            </ul>
          </div>

          {/* Réseaux sociaux */}
          <div className="space-y-4">
            <h2 className="vt-heading text-sm text-white">
              {dict.footer.socialTitle}
            </h2>
            <p className="text-sm text-[#b8b8c4]">
              Suivez nos actualités et projets de préparation automobile :
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/vroom__tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#2b2b36] bg-[#121216] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#e3121d] hover:text-[#e3121d]"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                Instagram {dict.brand.instagramHandle}
              </a>
              <a
                href="https://www.linkedin.com/company/vroom__tech/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#2b2b36] bg-[#121216] px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-[#e3121d] hover:text-[#e3121d]"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                LinkedIn {dict.brand.instagramHandle}
              </a>
            </div>
            <p className="text-xs font-bold tracking-wider text-[#e3121d]">
              {dict.brand.instagramHandle} · {dict.brand.hashtag}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#1e1e26] pt-6 text-xs text-[#9ca3af] sm:flex-row sm:items-center">
          <p>© 2026 VroomTech — Maroc. {dict.footer.legalNote}</p>
          <p className="font-semibold text-[#d1d5db]">{dict.brand.hashtag}</p>
        </div>
      </div>
    </footer>
  );
}
