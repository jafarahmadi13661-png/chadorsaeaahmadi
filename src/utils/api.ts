import { Product, CategoryInfo, User } from '../types';

const TOKEN_KEY = 'chador_ahmadi_auth_token';

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch (err) {
    console.error('Storage error:', err);
  }
}

function getAuthHeaders(): HeadersInit {
  const token = getStoredToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export async function loginApi(usernameOrEmail: string, password: string): Promise<{ success: boolean; token?: string; user?: User; message?: string }> {
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usernameOrEmail, password }),
    });
    const data = await res.json();
    if (data.success && data.token) {
      setStoredToken(data.token);
    }
    return data;
  } catch (err: any) {
    return {
      success: false,
      message: 'برقراری ارتباط با سرور امکان‌پذیر نیست. لطفاً اتصال اینترنت خود را بررسی نمایید.',
    };
  }
}

export async function getMeApi(): Promise<{ success: boolean; user?: User; message?: string }> {
  const token = getStoredToken();
  if (!token) {
    return { success: false, message: 'کاربر وارد نشده است.' };
  }
  try {
    const res = await fetch('/api/auth/me', {
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      setStoredToken(null);
      return { success: false, message: 'نشست کاربری منقضی شده است.' };
    }
    return await res.json();
  } catch (err) {
    return { success: false, message: 'خطا در بررسی نشست کاربری' };
  }
}

export async function logoutApi(): Promise<void> {
  try {
    await fetch('/api/auth/logout', {
      method: 'POST',
      headers: getAuthHeaders(),
    });
  } catch {
    // Ignore network error on logout
  } finally {
    setStoredToken(null);
  }
}

export async function fetchProductsApi(): Promise<Product[]> {
  try {
    const res = await fetch('/api/products');
    if (!res.ok) throw new Error('خطا در دریافت محصولات');
    const data = await res.json();
    return data.products || [];
  } catch (err) {
    console.error('Fetch products error:', err);
    throw err;
  }
}

export async function createProductApi(product: Partial<Product>): Promise<{ success: boolean; product?: Product; message?: string }> {
  try {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(product),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, message: 'خطا در ثبت اطلاعات در سرور' };
  }
}

export async function updateProductApi(id: string, product: Partial<Product>): Promise<{ success: boolean; product?: Product; message?: string }> {
  try {
    const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(product),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, message: 'خطا در ذخیره تغییرات روی سرور' };
  }
}

export async function deleteProductApi(id: string): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, message: 'خطا در حذف محصول از سرور' };
  }
}

export async function resetProductsApi(): Promise<{ success: boolean; products?: Product[]; message?: string }> {
  try {
    const res = await fetch('/api/products/reset', {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, message: 'خطا در بازنشانی اطلاعات سرور' };
  }
}

export async function fetchCategoriesApi(): Promise<CategoryInfo[]> {
  try {
    const res = await fetch('/api/categories');
    if (!res.ok) throw new Error('خطا در دریافت دسته‌بندی‌ها');
    const data = await res.json();
    return data.categories || [];
  } catch (err) {
    console.error('Fetch categories error:', err);
    throw err;
  }
}

export async function createCategoryApi(cat: CategoryInfo): Promise<{ success: boolean; category?: CategoryInfo; message?: string }> {
  try {
    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(cat),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, message: 'خطا در ایجاد دسته‌بندی' };
  }
}

export async function updateCategoryApi(id: string, cat: Partial<CategoryInfo>): Promise<{ success: boolean; category?: CategoryInfo; message?: string }> {
  try {
    const res = await fetch(`/api/categories/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(cat),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, message: 'خطا در ویرایش دسته‌بندی' };
  }
}

export async function deleteCategoryApi(id: string): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch(`/api/categories/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return await res.json();
  } catch (err: any) {
    return { success: false, message: 'خطا در حذف دسته‌بندی' };
  }
}
