import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { DEFAULT_LOCALE, getDirection } from '@/i18n';

// Chargement optimisé de Montserrat (normal + italique) via Google Fonts
const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VroomTech · Pièces auto & services — Unleash the Horsepower',
  description:
    'Prototype VroomTech : plateforme marocaine de pièces automobiles rares et performance, vérification de compatibilité VIN, livraison au Maroc, installation et reprise des anciennes pièces.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = DEFAULT_LOCALE;
  const dir = getDirection(locale);

  return (
    <html lang={locale} dir={dir} className={`${montserrat.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#0a0a0c] text-white antialiased">
        {/* Lien d'évitement pour la navigation au clavier */}
        <a
          href="#contenu-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:rounded-md focus:bg-[#e3121d] focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
        >
          Aller au contenu principal
        </a>

        <CartProvider>
          <Header />
          <main id="contenu-principal" className="flex-1 pt-[98px] md:pt-[106px]">
            {children}
          </main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
