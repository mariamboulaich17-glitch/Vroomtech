import React from 'react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

/**
 * En-tête de page réutilisable pour conserver une hiérarchie visuelle uniforme.
 */
export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-[#1f1f27] bg-gradient-to-b from-[#131319] to-[#0a0a0c] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#e3121d]">
          {eyebrow}
        </p>
        <h1 className="vt-heading text-3xl text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#c7c7d1] sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
