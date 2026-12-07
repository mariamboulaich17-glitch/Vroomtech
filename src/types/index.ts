/**
 * Types centraux de l'application VroomTech.
 * Préparés pour la prise en charge multilingue future (français / arabe).
 */

export type Locale = 'fr' | 'ar';
export type TextDirection = 'ltr' | 'rtl';

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface VehicleModel {
  id: string;
  name: string;
  series: string;
  engines: string[];
}

export interface Brand {
  id: string;
  name: string;
  isRareFocus?: boolean;
  models: VehicleModel[];
}

export interface CompatibilityEntry {
  brandId: string;
  brandName: string;
  modelId: string;
  modelName: string;
  series: string;
  engines: string[];
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categoryId: string;
  categoryName: string;
  priceDh: number;
  shortCompatibility: string;
  description: string;
  highlights: string[];
  images: string[];
  tradeInEligible: boolean;
  tradeInNote: string;
  compatibilities: CompatibilityEntry[];
}

export type InstallationOption =
  | 'sans_installation'
  | 'domicile'
  | 'garage_partenaire';

export interface CartItem {
  productId: string;
  slug: string;
  sku: string;
  name: string;
  priceDh: number;
  image: string;
  quantity: number;
  tradeInOldPart: boolean;
  tradeInEligible: boolean;
}

export type TrackingStepKey =
  | 'recue'
  | 'recherche'
  | 'proposition'
  | 'livraison'
  | 'installation';

export interface TrackingRequest {
  code: string;
  vehicle: string;
  partName: string;
  city: string;
  installationMode: string;
  tradeInRequested: boolean;
  currentStep: TrackingStepKey;
  updatedAtLabel: string;
  note: string;
}
