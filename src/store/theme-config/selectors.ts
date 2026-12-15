import { PRODUCT_MAP } from "@/data/products";
import { deepEqual } from "@/lib/equal";
import type { Product } from "@/types/product";
import type { FeaturedProductsSettings } from "@/types/theme-config";
import type { HistoryState } from "./reducer";

export function selectIsDirty(state: HistoryState): boolean {
  return !deepEqual(state.present, state.saved);
}

export function selectVisibleFeaturedProducts(
  settings: FeaturedProductsSettings
): Product[] {
  const count = Math.min(settings.displayCount, settings.selectedProductIds.length);
  if (count <= 0) return [];

  const result: Product[] = [];
  for (const id of settings.selectedProductIds) {
    const product = PRODUCT_MAP.get(id);
    if (product) {
      result.push(product);
      if (result.length >= count) break;
    }
  }
  return result;
}

