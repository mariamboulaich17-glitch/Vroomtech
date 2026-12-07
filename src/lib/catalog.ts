import catalogData from '@/data/catalog.json';
import type { Brand, Category, Product, TrackingRequest } from '@/types';

/**
 * Accesseurs typés pour les données fictives du catalogue VroomTech.
 */
export const PROTOTYPE_NOTICE: string = catalogData.prototypeNotice;
export const CATEGORIES: Category[] = catalogData.categories as Category[];
export const BRANDS: Brand[] = catalogData.brands as Brand[];
export const PRODUCTS: Product[] = catalogData.products as Product[];
export const SAMPLE_TRACKING_REQUESTS: TrackingRequest[] =
  catalogData.sampleTrackingRequests as TrackingRequest[];

/**
 * Formate un montant fictif en dirhams marocains (DH).
 */
export function formatPriceDh(amount: number): string {
  return `${new Intl.NumberFormat('fr-MA').format(amount)} DH`;
}

/**
 * Retourne un produit par son slug.
 */
export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

/**
 * Retourne les modèles associés à une marque donnée (ou tous les modèles).
 */
export function getModelsForBrand(brandId: string) {
  if (!brandId) {
    return BRANDS.flatMap((brand) =>
      brand.models.map((model) => ({
        ...model,
        brandId: brand.id,
        brandName: brand.name,
      })),
    );
  }
  const brand = BRANDS.find((b) => b.id === brandId);
  if (!brand) return [];
  return brand.models.map((model) => ({
    ...model,
    brandId: brand.id,
    brandName: brand.name,
  }));
}
