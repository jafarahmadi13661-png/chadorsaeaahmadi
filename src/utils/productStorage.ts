import { Product } from '../types';
import { PRODUCTS_DATA } from '../data/products';

const STORAGE_KEY = 'chador_ahmadi_products_v1';

/**
 * Loads products from localStorage or defaults to static PRODUCTS_DATA
 */
export function getStoredProducts(): Product[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      return PRODUCTS_DATA;
    }
    const parsed = JSON.parse(data);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (error) {
    console.error('Failed to load products from localStorage:', error);
  }
  return PRODUCTS_DATA;
}

/**
 * Saves products list to localStorage
 */
export function saveStoredProducts(products: Product[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    return true;
  } catch (error) {
    console.error('Failed to save products to localStorage:', error);
    return false;
  }
}

/**
 * Resets products to initial default data
 */
export function resetStoredProducts(): Product[] {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to reset products:', error);
  }
  return PRODUCTS_DATA;
}

/**
 * Triggers a JSON file download for backup
 */
export function exportProductsToJSON(products: Product[]) {
  try {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(products, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `chador-ahmadi-products-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  } catch (error) {
    console.error('Export failed:', error);
  }
}
