import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { Product, CategoryInfo } from '../src/types';
import { PRODUCTS_DATA, CATEGORIES_DATA } from '../src/data/products';

export interface DbUser {
  id: string;
  username: string;
  email: string;
  name: string;
  passwordHash: string;
  role: 'admin' | 'user';
  createdAt: string;
}

export interface DatabaseSchema {
  users: DbUser[];
  products: Product[];
  categories: CategoryInfo[];
  updatedAt: string;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');

// Ensure data folder exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (err) {
    console.error('Error creating data directory:', err);
  }
}

// Initial Admin User Seed
function getInitialAdminUser(): DbUser {
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminPassword = process.env.ADMIN_PASSWORD || 'admin1234password';
  const salt = bcrypt.genSaltSync(10);
  const passwordHash = bcrypt.hashSync(adminPassword, salt);

  return {
    id: 'user-admin-01',
    username: adminUsername,
    email: 'admin@chadorahmadi.ir',
    name: 'مدیر فروشگاه چادر سرای احمدی',
    passwordHash,
    role: 'admin',
    createdAt: new Date().toISOString(),
  };
}

let inMemoryDb: DatabaseSchema | null = null;

function loadDatabase(): DatabaseSchema {
  if (inMemoryDb) {
    return inMemoryDb;
  }

  try {
    if (fs.existsSync(DB_FILE)) {
      const fileData = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(fileData);
      if (parsed && Array.isArray(parsed.products) && Array.isArray(parsed.users)) {
        inMemoryDb = parsed;
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error reading database file, resetting to defaults:', err);
  }

  // Seed default data
  const initialDb: DatabaseSchema = {
    users: [getInitialAdminUser()],
    products: PRODUCTS_DATA.map((p) => ({
      ...p,
      shortDescription: p.description.slice(0, 110) + '...',
      createdAt: new Date().toISOString(),
    })),
    categories: CATEGORIES_DATA,
    updatedAt: new Date().toISOString(),
  };

  saveDatabase(initialDb);
  inMemoryDb = initialDb;
  return initialDb;
}

function saveDatabase(db: DatabaseSchema): boolean {
  try {
    db.updatedAt = new Date().toISOString();
    inMemoryDb = db;
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error saving database to file:', err);
    return false;
  }
}

/* User Methods */
export function findUserByUsernameOrEmail(identifier: string): DbUser | null {
  const db = loadDatabase();
  const cleanId = identifier.trim().toLowerCase();
  return (
    db.users.find(
      (u) =>
        u.username.toLowerCase() === cleanId ||
        u.email.toLowerCase() === cleanId
    ) || null
  );
}

export function findUserById(id: string): DbUser | null {
  const db = loadDatabase();
  return db.users.find((u) => u.id === id) || null;
}

export function getAllUsers(): Omit<DbUser, 'passwordHash'>[] {
  const db = loadDatabase();
  return db.users.map(({ passwordHash, ...user }) => user);
}

/* Product Methods */
export function getAllProducts(): Product[] {
  const db = loadDatabase();
  return db.products;
}

export function getProductById(id: string): Product | null {
  const db = loadDatabase();
  return db.products.find((p) => p.id === id) || null;
}

export function createProduct(productData: Omit<Product, 'id'> & { id?: string }): Product {
  const db = loadDatabase();
  const newProduct: Product = {
    ...productData,
    id: productData.id || `chador-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  db.products.unshift(newProduct);
  saveDatabase(db);
  return newProduct;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const db = loadDatabase();
  const index = db.products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const existing = db.products[index];
  const updated: Product = {
    ...existing,
    ...updates,
    id: existing.id, // preserve ID
    updatedAt: new Date().toISOString(),
  };

  db.products[index] = updated;
  saveDatabase(db);
  return updated;
}

export function deleteProduct(id: string): boolean {
  const db = loadDatabase();
  const index = db.products.findIndex((p) => p.id === id);
  if (index === -1) return false;

  db.products.splice(index, 1);
  saveDatabase(db);
  return true;
}

export function resetProducts(): Product[] {
  const db = loadDatabase();
  db.products = PRODUCTS_DATA.map((p) => ({
    ...p,
    shortDescription: p.description.slice(0, 110) + '...',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }));
  saveDatabase(db);
  return db.products;
}

/* Category Methods */
export function getAllCategories(): CategoryInfo[] {
  const db = loadDatabase();
  return db.categories;
}

export function createCategory(cat: CategoryInfo): CategoryInfo {
  const db = loadDatabase();
  const exists = db.categories.find((c) => c.id === cat.id);
  if (exists) {
    throw new Error('دسته‌بندی با این شناسه از قبل وجود دارد');
  }
  db.categories.push(cat);
  saveDatabase(db);
  return cat;
}

export function updateCategory(id: string, updates: Partial<CategoryInfo>): CategoryInfo | null {
  const db = loadDatabase();
  const index = db.categories.findIndex((c) => c.id === id);
  if (index === -1) return null;

  const updated: CategoryInfo = {
    ...db.categories[index],
    ...updates,
    id: db.categories[index].id,
  };
  db.categories[index] = updated;
  saveDatabase(db);
  return updated;
}

export function deleteCategory(id: string): boolean {
  const db = loadDatabase();
  const index = db.categories.findIndex((c) => c.id === id);
  if (index === -1) return false;

  db.categories.splice(index, 1);
  saveDatabase(db);
  return true;
}
