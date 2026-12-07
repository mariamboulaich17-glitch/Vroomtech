'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { getDictionary } from '@/i18n';

/**
 * En-tête fixe de l'application VroomTech.
 * Inclut le bandeau prototype, le logo fourni, le menu responsive et le compteur panier.
 */
export function Header() {
  const pathname = usePathname();
  const { totalItems, isHydrated } = useCart();
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const mobileMenuOpen = openMenuPath === pathname;
  const dict = getDictionary('fr');

  const navLinks = [
    { href: '/', label: dict.nav.home },
    { href: '/catalogue', label: dict.nav.catalog },
    { href: '/demande', label: dict.nav.request },
    { href: '/suivi', label: dict.nav.tracking },
    { href: '/preparation', label: dict.nav.tuning },
  ];

  // Fermer le menu mobile avec la touche Échap
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuPath(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#272730] bg-[#0a0a0c]/95 backdrop-blur-md">
      {/* Bandeau d'information prototype obligatoire */}
      <div className="border-b border-[#1d1d24] bg-[#121216] px-4 py-1.5 text-center text-xs font-medium tracking-wide text-[#d4d4de]">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#e3121d] me-2 align-middle" />
        {dict.brand.prototypeNotice}
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Logo fourni par le client dans un écrin blanc sobre pour préserver ses couleurs d'origine */}
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-md bg-white px-2.5 py-1 transition-transform hover:scale-[1.02]"
          aria-label="VroomTech — Retour à l'accueil"
        >
          <Image
            src="/images/vroomtech-logo-clean.jpg"
            alt="Logo VroomTech"
            width={156}
            height={48}
            priority
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        {/* Navigation principale ordinateur */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-md px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-[#e3121d]/15 text-white border-b-2 border-[#e3121d]'
                    : 'text-[#d1d5db] hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions à droite : Panier + Menu mobile */}
        <div className="flex items-center gap-2">
          <Link
            href="/panier"
            aria-label={`Panier (${isHydrated ? totalItems : 0} article${
              totalItems > 1 ? 's' : ''
            })`}
            className={`relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-md border px-3.5 py-2 text-sm font-bold transition-colors ${
              pathname === '/panier'
                ? 'border-[#e3121d] bg-[#e3121d] text-white'
                : 'border-[#2b2b36] bg-[#141419] text-white hover:border-[#e3121d] hover:bg-[#1a1a22]'
            }`}
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="hidden sm:inline">{dict.nav.cart}</span>
            <span
              data-testid="cart-badge"
              className={`inline-flex min-w-[22px] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-extrabold ${
                pathname === '/panier'
                  ? 'bg-white text-[#e3121d]'
                  : 'bg-[#e3121d] text-white'
              }`}
            >
              {isHydrated ? totalItems : 0}
            </span>
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenMenuPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="menu-mobile"
            aria-label={mobileMenuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#2b2b36] bg-[#141419] text-white transition-colors hover:border-[#e3121d] lg:hidden"
          >
            {mobileMenuOpen ? (
              <svg
                aria-hidden="true"
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Menu mobile déroulant */}
      {mobileMenuOpen && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="border-t border-[#272730] bg-[#0e0e12] px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-md px-4 py-2.5 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#e3121d] text-white'
                        : 'text-[#e5e7eb] hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
