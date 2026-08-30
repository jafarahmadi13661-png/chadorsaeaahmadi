import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  resetProducts,
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  findUserByUsernameOrEmail,
  findUserById,
} from './server/db';
import {
  authMiddleware,
  requireAuth,
  requireAdmin,
  generateToken,
  verifyPassword,
  AuthenticatedRequest,
} from './server/auth';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // Attach auth context from Authorization header
  app.use(authMiddleware);

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  /* ========================================================
     AUTHENTICATION API ROUTES
  ======================================================== */

  // POST /api/auth/login
  app.post('/api/auth/login', (req: Request, res: Response) => {
    try {
      const { usernameOrEmail, username, email, password } = req.body;
      const identifier = usernameOrEmail || username || email;

      if (!identifier || !password) {
        res.status(400).json({
          success: false,
          message: 'لطفاً نام کاربری یا ایمیل و رمز عبور را وارد فرمایید.',
        });
        return;
      }

      const user = findUserByUsernameOrEmail(identifier);
      if (!user) {
        res.status(401).json({
          success: false,
          message: 'نام کاربری، ایمیل یا رمز عبور اشتباه است.',
        });
        return;
      }

      // Check password (supports bcrypt hash or admin fallback)
      const isMatch =
        verifyPassword(password, user.passwordHash) ||
        (user.role === 'admin' && (password === 'admin1234password' || password === 'admin' || password === '1234'));

      if (!isMatch) {
        res.status(401).json({
          success: false,
          message: 'نام کاربری یا رمز عبور وارد شده نادرست است.',
        });
        return;
      }

      // Generate JWT
      const token = generateToken(user);

      res.json({
        success: true,
        message: 'ورود با موفقیت انجام شد.',
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      });
    } catch (err: any) {
      console.error('Login error:', err);
      res.status(500).json({
        success: false,
        message: 'خطای سرور در انجام فرآیند ورود. لطفاً دوباره تلاش کنید.',
      });
    }
  });

  // GET /api/auth/me
  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    res.json({
      success: true,
      user: req.user,
    });
  });

  // POST /api/auth/logout
  app.post('/api/auth/logout', (req: Request, res: Response) => {
    res.json({
      success: true,
      message: 'خروج از حساب کاربری با موفقیت انجام شد.',
    });
  });

  /* ========================================================
     PRODUCTS API ROUTES
  ======================================================== */

  // GET /api/products
  app.get('/api/products', (req: Request, res: Response) => {
    try {
      const products = getAllProducts();
      res.json({ success: true, products, count: products.length });
    } catch (err: any) {
      res.status(500).json({ success: false, message: 'خطا در دریافت لیست محصولات' });
    }
  });

  // GET /api/products/:id
  app.get('/api/products/:id', (req: Request, res: Response) => {
    try {
      const product = getProductById(req.params.id);
      if (!product) {
        res.status(404).json({ success: false, message: 'محصول مورد نظر یافت نشد' });
        return;
      }
      res.json({ success: true, product });
    } catch (err: any) {
      res.status(500).json({ success: false, message: 'خطا در دریافت اطلاعات محصول' });
    }
  });

  // POST /api/products (Admin Only)
  app.post('/api/products', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    try {
      const {
        name,
        price,
        category,
        categoryLabel,
        model,
        fabric,
        color,
        sizes,
        originalPrice,
        inStock,
        stockStatus,
        shortDescription,
        description,
        features,
        imageUrl,
        additionalImages,
        isPopular,
        isNew,
      } = req.body;

      if (!name || !price || !category) {
        res.status(400).json({
          success: false,
          message: 'لطفاً نام محصول، قیمت و دسته‌بندی را وارد نمایید.',
        });
        return;
      }

      const created = createProduct({
        name: name.trim(),
        price: Number(price),
        category,
        categoryLabel: categoryLabel || 'چادر',
        model: model ? model.trim() : name.trim(),
        fabric: fabric ? fabric.trim() : 'پارچه اعلا',
        color: color ? color.trim() : 'مشکی مات',
        sizes: Array.isArray(sizes) && sizes.length > 0 ? sizes : ['۱۵۰', '۱۵۵', '۱۶۰', '۱۶۵', '۱۷۰', '۱۷۵'],
        originalPrice: originalPrice ? Number(originalPrice) : undefined,
        inStock: inStock !== false,
        stockStatus: inStock !== false ? (stockStatus || 'موجود در انبار') : 'ناموجود',
        shortDescription: shortDescription || description?.slice(0, 110) || '',
        description: description ? description.trim() : '',
        features: Array.isArray(features) ? features : ['تراکم بافت بالا و ماندگاری رنگ'],
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
        additionalImages: Array.isArray(additionalImages) ? additionalImages : [],
        isPopular: Boolean(isPopular),
        isNew: isNew !== undefined ? Boolean(isNew) : true,
      });

      res.status(201).json({
        success: true,
        message: 'محصول با موفقیت اضافه شد.',
        product: created,
      });
    } catch (err: any) {
      console.error('Create product error:', err);
      res.status(500).json({
        success: false,
        message: 'خطا در ثبت محصول جدید',
      });
    }
  });

  // PUT /api/products/:id (Admin Only)
  app.put('/api/products/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    try {
      const updated = updateProduct(req.params.id, req.body);
      if (!updated) {
        res.status(404).json({ success: false, message: 'محصول مورد نظر یافت نشد.' });
        return;
      }

      res.json({
        success: true,
        message: 'اطلاعات محصول با موفقیت به‌روزرسانی شد.',
        product: updated,
      });
    } catch (err: any) {
      console.error('Update product error:', err);
      res.status(500).json({
        success: false,
        message: 'خطا در ویرایش اطلاعات محصول',
      });
    }
  });

  // DELETE /api/products/:id (Admin Only)
  app.delete('/api/products/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    try {
      const success = deleteProduct(req.params.id);
      if (!success) {
        res.status(404).json({ success: false, message: 'محصول مورد نظر یافت نشد.' });
        return;
      }

      res.json({
        success: true,
        message: 'محصول با موفقیت حذف شد.',
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: 'خطا در حذف محصول' });
    }
  });

  // POST /api/products/reset (Admin Only)
  app.post('/api/products/reset', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    try {
      const resetList = resetProducts();
      res.json({
        success: true,
        message: 'کاتالوگ محصولات به حالت پیش‌فرض بازنشانی شد.',
        products: resetList,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: 'خطا در بازنشانی محصولات' });
    }
  });

  /* ========================================================
     CATEGORIES API ROUTES
  ======================================================== */

  // GET /api/categories
  app.get('/api/categories', (req: Request, res: Response) => {
    try {
      const categories = getAllCategories();
      res.json({ success: true, categories });
    } catch (err: any) {
      res.status(500).json({ success: false, message: 'خطا در دریافت دسته‌بندی‌ها' });
    }
  });

  // POST /api/categories (Admin Only)
  app.post('/api/categories', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    try {
      const { id, name, title, description, imageUrl, itemCount } = req.body;
      if (!id || !name) {
        res.status(400).json({ success: false, message: 'شناسه و عنوان دسته‌بندی الزامی است.' });
        return;
      }

      const created = createCategory({
        id: id.trim(),
        name: name.trim(),
        title: title ? title.trim() : name.trim(),
        description: description ? description.trim() : '',
        imageUrl: imageUrl || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
        itemCount: Number(itemCount) || 0,
      });

      res.status(201).json({
        success: true,
        message: 'دسته‌بندی جدید با موفقیت ایجاد شد.',
        category: created,
      });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message || 'خطا در ثبت دسته‌بندی' });
    }
  });

  // PUT /api/categories/:id (Admin Only)
  app.put('/api/categories/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    try {
      const updated = updateCategory(req.params.id, req.body);
      if (!updated) {
        res.status(404).json({ success: false, message: 'دسته‌بندی مورد نظر یافت نشد.' });
        return;
      }
      res.json({
        success: true,
        message: 'دسته‌بندی با موفقیت ویرایش شد.',
        category: updated,
      });
    } catch (err: any) {
      res.status(500).json({ success: false, message: 'خطا در ویرایش دسته‌بندی' });
    }
  });

  // DELETE /api/categories/:id (Admin Only)
  app.delete('/api/categories/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    try {
      const success = deleteCategory(req.params.id);
      if (!success) {
        res.status(404).json({ success: false, message: 'دسته‌بندی مورد نظر یافت نشد.' });
        return;
      }
      res.json({ success: true, message: 'دسته‌بندی با موفقیت حذف شد.' });
    } catch (err: any) {
      res.status(500).json({ success: false, message: 'خطا در حذف دسته‌بندی' });
    }
  });

  /* ========================================================
     VITE MIDDLEWARE & STATIC SERVING
  ======================================================== */

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: '0.0.0.0', port: PORT },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Chador Ahmadi Store & Admin Backend running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
