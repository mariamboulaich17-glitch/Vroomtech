'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { BRANDS } from '@/lib/catalog';
import { getDictionary } from '@/i18n';
import type { InstallationOption } from '@/types';

interface FormErrors {
  fullName?: string;
  phone?: string;
  brand?: string;
  model?: string;
  engine?: string;
  seriesOrYear?: string;
  vin?: string;
  partRequested?: string;
}

const VIN_REGEX = /^[A-HJ-NPR-Z0-9]{17}$/;

export default function DemandePage() {
  const dict = getDictionary('fr');

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [engine, setEngine] = useState('');
  const [seriesOrYear, setSeriesOrYear] = useState('');
  const [vin, setVin] = useState('');
  const [partRequested, setPartRequested] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [installation, setInstallation] =
    useState<InstallationOption>('garage_partenaire');
  const [tradeInOldPart, setTradeInOldPart] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  // Libérer l'URL d'aperçu locale lors d'un changement ou démontage
  useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Veuillez saisir votre nom complet (au moins 2 caractères).';
    }
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!/^[+0-9()-]{8,18}$/.test(cleanPhone)) {
      nextErrors.phone = 'Veuillez saisir un numéro de téléphone valide (ex. 06 12 34 56 78).';
    }
    if (!brand.trim()) {
      nextErrors.brand = 'Veuillez indiquer la marque du véhicule.';
    }
    if (!model.trim()) {
      nextErrors.model = 'Veuillez indiquer le modèle du véhicule.';
    }
    if (!engine.trim()) {
      nextErrors.engine = 'Veuillez préciser la motorisation.';
    }
    if (!seriesOrYear.trim()) {
      nextErrors.seriesOrYear = 'Veuillez préciser la série ou l’année.';
    }

    const normalizedVin = vin.trim().toUpperCase();
    if (normalizedVin.length > 0 && !VIN_REGEX.test(normalizedVin)) {
      nextErrors.vin =
        'Le VIN facultatif doit comporter exactement 17 caractères alphanumériques (sans I, O ni Q).';
    }

    if (partRequested.trim().length < 4) {
      nextErrors.partRequested =
        'Décrivez la pièce recherchée (au moins 4 caractères).';
    }
    return nextErrors;
  };

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    if (!file) {
      setPhotoName('');
      setPhotoPreviewUrl(null);
      return;
    }
    setPhotoName(file.name);
    setPhotoPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmittedRef(`VT-REQ-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setBrand('');
    setModel('');
    setEngine('');
    setSeriesOrYear('');
    setVin('');
    setPartRequested('');
    setPhotoName('');
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    setPhotoPreviewUrl(null);
    setInstallation('garage_partenaire');
    setTradeInOldPart(false);
    setErrors({});
    setSubmittedRef(null);
  };

  return (
    <div className="bg-[#0a0a0c]">
      <PageHeader
        eyebrow="Pièces rares & sur mesure"
        title="Demander une pièce"
        description="Modèle rare (ex. Dodge, Alfa Romeo) ou référence introuvable ? Décrivez votre véhicule pour vérifier la compatibilité. Les données ne sont envoyées nulle part (prototype local)."
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Bandeau confidentialité prototype */}
        <div
          role="note"
          className="mb-8 rounded-xl border border-[#2b2b36] bg-[#121216] p-4 text-sm text-[#d1d5db]"
        >
          <strong className="text-white">Mode prototype :</strong> ce formulaire valide vos informations localement dans votre navigateur.{' '}
          <span className="text-[#ff8a90] font-semibold">
            Les données ne sont envoyées nulle part.
          </span>
        </div>

        {submittedRef ? (
          <section
            aria-live="polite"
            className="rounded-xl border border-emerald-500/40 bg-[#111715] p-6 sm:p-8"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Confirmation locale · Aucun envoi réseau
            </p>
            <h2 className="vt-heading mt-2 text-2xl text-white sm:text-3xl">
              Demande simulée enregistrée ({submittedRef})
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#d1d5db]">
              Merci <strong>{fullName}</strong>. Votre fiche véhicule ({brand} {model} · {engine} · {seriesOrYear}) a bien été validée localement pour la pièce suivante : <strong>{partRequested}</strong>.
            </p>

            <dl className="mt-6 grid gap-3 rounded-lg border border-[#24322d] bg-[#0c110f] p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs uppercase text-[#9ca3af]">Téléphone</dt>
                <dd className="font-semibold text-white">{phone}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-[#9ca3af]">VIN renseigné</dt>
                <dd className="font-semibold text-white">
                  {vin.trim() ? vin.trim().toUpperCase() : 'Non renseigné'}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-[#9ca3af]">Installation souhaitée</dt>
                <dd className="font-semibold text-white">
                  {dict.installation[installation].label}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase text-[#9ca3af]">Reprise ancienne pièce</dt>
                <dd className="font-semibold text-white">
                  {tradeInOldPart ? 'Oui, demandée' : 'Non'}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#e3121d] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#c50f19]"
              >
                Faire une autre demande
              </button>
              <Link
                href="/suivi"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#343442] px-5 py-2.5 text-sm font-bold text-white hover:border-[#e3121d]"
              >
                Voir le suivi fictif
              </Link>
            </div>
          </section>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-6 rounded-xl border border-[#252530] bg-[#121216] p-6 sm:p-8"
          >
            {/* Coordonnées */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="req-name" className="text-sm font-semibold text-white">
                  Nom complet <span className="text-[#e3121d]">*</span>
                </label>
                <input
                  id="req-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'err-name' : undefined}
                  placeholder="Ex. : Yassine Benali"
                  className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3.5 text-sm text-white placeholder:text-[#7c7c8a]"
                />
                {errors.fullName && (
                  <p id="err-name" className="text-xs font-semibold text-[#ff6b72]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="req-phone" className="text-sm font-semibold text-white">
                  Téléphone <span className="text-[#e3121d]">*</span>
                </label>
                <input
                  id="req-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'err-phone' : undefined}
                  placeholder="Ex. : 06 12 34 56 78"
                  className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3.5 text-sm text-white placeholder:text-[#7c7c8a]"
                />
                {errors.phone && (
                  <p id="err-phone" className="text-xs font-semibold text-[#ff6b72]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            {/* Identification véhicule */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="req-brand" className="text-sm font-semibold text-white">
                  Marque <span className="text-[#e3121d]">*</span>
                </label>
                <input
                  id="req-brand"
                  type="text"
                  list="vt-brands-list"
                  required
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  aria-invalid={Boolean(errors.brand)}
                  aria-describedby={errors.brand ? 'err-brand' : undefined}
                  placeholder="Ex. : Dodge, Alfa Romeo..."
                  className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3.5 text-sm text-white placeholder:text-[#7c7c8a]"
                />
                <datalist id="vt-brands-list">
                  {BRANDS.map((b) => (
                    <option key={b.id} value={b.name} />
                  ))}
                </datalist>
                {errors.brand && (
                  <p id="err-brand" className="text-xs font-semibold text-[#ff6b72]">
                    {errors.brand}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="req-model" className="text-sm font-semibold text-white">
                  Modèle <span className="text-[#e3121d]">*</span>
                </label>
                <input
                  id="req-model"
                  type="text"
                  required
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  aria-invalid={Boolean(errors.model)}
                  aria-describedby={errors.model ? 'err-model' : undefined}
                  placeholder="Ex. : Charger, Giulia..."
                  className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3.5 text-sm text-white placeholder:text-[#7c7c8a]"
                />
                {errors.model && (
                  <p id="err-model" className="text-xs font-semibold text-[#ff6b72]">
                    {errors.model}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="req-engine" className="text-sm font-semibold text-white">
                  Motorisation <span className="text-[#e3121d]">*</span>
                </label>
                <input
                  id="req-engine"
                  type="text"
                  required
                  value={engine}
                  onChange={(e) => setEngine(e.target.value)}
                  aria-invalid={Boolean(errors.engine)}
                  aria-describedby={errors.engine ? 'err-engine' : undefined}
                  placeholder="Ex. : 5.7L V8 HEMI, 2.0L Turbo..."
                  className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3.5 text-sm text-white placeholder:text-[#7c7c8a]"
                />
                {errors.engine && (
                  <p id="err-engine" className="text-xs font-semibold text-[#ff6b72]">
                    {errors.engine}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="req-series" className="text-sm font-semibold text-white">
                  Série ou année <span className="text-[#e3121d]">*</span>
                </label>
                <input
                  id="req-series"
                  type="text"
                  required
                  value={seriesOrYear}
                  onChange={(e) => setSeriesOrYear(e.target.value)}
                  aria-invalid={Boolean(errors.seriesOrYear)}
                  aria-describedby={errors.seriesOrYear ? 'err-series' : undefined}
                  placeholder="Ex. : 2020 ou Type 952"
                  className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3.5 text-sm text-white placeholder:text-[#7c7c8a]"
                />
                {errors.seriesOrYear && (
                  <p id="err-series" className="text-xs font-semibold text-[#ff6b72]">
                    {errors.seriesOrYear}
                  </p>
                )}
              </div>
            </div>

            {/* VIN facultatif */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="req-vin" className="text-sm font-semibold text-white">
                  Numéro VIN / Châssis (facultatif, 17 caractères)
                </label>
                <span className="text-xs font-mono text-[#9ca3af]">
                  {vin.trim().length}/17
                </span>
              </div>
              <input
                id="req-vin"
                type="text"
                maxLength={17}
                value={vin}
                onChange={(e) => setVin(e.target.value.toUpperCase())}
                aria-invalid={Boolean(errors.vin)}
                aria-describedby={errors.vin ? 'err-vin' : 'hint-vin'}
                placeholder="Ex. : ZARFAEBN0K7612345"
                className="min-h-[44px] rounded-md border border-[#2f2f3b] bg-[#0a0a0c] px-3.5 font-mono text-sm uppercase text-white placeholder:font-sans placeholder:normal-case placeholder:text-[#7c7c8a]"
              />
              <p id="hint-vin" className="text-xs text-[#9ca3af]">
                Recommandé pour confirmer la référence exacte constructeur (caractères alphanumériques hors I, O, Q).
              </p>
              {errors.vin && (
                <p id="err-vin" className="text-xs font-semibold text-[#ff6b72]">
                  {errors.vin}
                </p>
              )}
            </div>

            {/* Pièce recherchée */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="req-part" className="text-sm font-semibold text-white">
                Pièce recherchée <span className="text-[#e3121d]">*</span>
              </label>
              <textarea
                id="req-part"
                rows={4}
                required
                value={partRequested}
                onChange={(e) => setPartRequested(e.target.value)}
                aria-invalid={Boolean(errors.partRequested)}
                aria-describedby={errors.partRequested ? 'err-part' : undefined}
                placeholder="Indiquez le nom de la pièce, le côté (gauche/droit) ou une référence OEM si vous l'avez..."
                className="rounded-md border border-[#2f2f3b] bg-[#0a0a0c] p-3.5 text-sm text-white placeholder:text-[#7c7c8a]"
              />
              {errors.partRequested && (
                <p id="err-part" className="text-xs font-semibold text-[#ff6b72]">
                  {errors.partRequested}
                </p>
              )}
            </div>

            {/* Photo facultative */}
            <div className="flex flex-col gap-2">
              <label htmlFor="req-photo" className="text-sm font-semibold text-white">
                Photo de la pièce ou de la référence (facultatif)
              </label>
              <input
                id="req-photo"
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="block w-full cursor-pointer rounded-md border border-[#2f2f3b] bg-[#0a0a0c] p-2.5 text-sm text-[#d1d5db] file:me-4 file:min-h-[36px] file:cursor-pointer file:rounded file:border-0 file:bg-[#e3121d] file:px-4 file:py-1.5 file:text-xs file:font-bold file:text-white hover:file:bg-[#c50f19]"
              />
              {photoPreviewUrl && (
                <div className="mt-2 flex items-center gap-3 rounded-lg border border-[#252530] bg-[#0c0c10] p-3">
                  {/* Aperçu local uniquement (objet blob navigateur) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photoPreviewUrl}
                    alt={`Aperçu local du fichier ${photoName}`}
                    className="h-16 w-16 rounded object-cover"
                  />
                  <div className="text-xs text-[#d1d5db]">
                    <p className="font-semibold text-white">{photoName}</p>
                    <p>Aperçu local uniquement — aucun fichier envoyé sur internet.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Installation souhaitée */}
            <fieldset className="space-y-2.5">
              <legend className="text-sm font-semibold text-white">
                Installation souhaitée
              </legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {(['sans_installation', 'domicile', 'garage_partenaire'] as InstallationOption[]).map(
                  (opt) => (
                    <label
                      key={opt}
                      className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border p-3 text-sm transition-colors ${
                        installation === opt
                          ? 'border-[#e3121d] bg-[#e3121d]/10 text-white'
                          : 'border-[#272732] bg-[#0a0a0c] text-[#d1d5db]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="req-installation"
                        value={opt}
                        checked={installation === opt}
                        onChange={() => setInstallation(opt)}
                        className="h-4 w-4 accent-[#e3121d]"
                      />
                      <span className="font-semibold">{dict.installation[opt].label}</span>
                    </label>
                  ),
                )}
              </div>
            </fieldset>

            {/* Reprise ancienne pièce */}
            <div className="rounded-lg border border-[#272732] bg-[#0d0d11] p-4">
              <label className="flex min-h-[44px] cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={tradeInOldPart}
                  onChange={(e) => setTradeInOldPart(e.target.checked)}
                  className="mt-1 h-5 w-5 shrink-0 accent-[#e3121d]"
                />
                <span>
                  <span className="block text-sm font-bold text-white">
                    Reprise de mon ancienne pièce
                  </span>
                  <span className="block text-xs text-[#b8b8c4]">
                    Soumettre votre ancienne pièce valorisable pour réemploi ou recyclage en échange d&apos;une réduction.
                  </span>
                </span>
              </label>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md bg-[#e3121d] px-6 py-3 text-sm font-extrabold uppercase tracking-wider text-white transition-colors hover:bg-[#c50f19] sm:w-auto"
              >
                Valider la demande (local)
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
