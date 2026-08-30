export type ChadorCategory =
  | 'all'
  | 'khabarnegar'
  | 'abaya'
  | 'shaldar'
  | 'negindar'
  | 'sadeh'
  | 'majlesi';

export type SortOption =
  | 'newest'
  | 'cheapest'
  | 'expensive'
  | 'popular';

export interface Product {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  model: string;
  fabric: string;
  color: string;
  sizes: string[];
  price: number;
  originalPrice?: number;
  inStock: boolean;
  stockStatus: string;
  shortDescription?: string;
  description: string;
  features: string[];
  imageUrl: string;
  additionalImages?: string[];
  isPopular?: boolean;
  isNew?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryInfo {
  id: string;
  name: string;
  title: string;
  description: string;
  imageUrl: string;
  itemCount: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
  iconName: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  iconName: string;
}

export type ActivePage =
  | 'home'
  | 'products'
  | 'categories'
  | 'about'
  | 'how-to-order'
  | 'support'
  | 'contact'
  | 'faq'
  | 'terms'
  | 'privacy'
  | 'login'
  | 'admin';
