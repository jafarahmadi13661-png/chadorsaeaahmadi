import React, { useState } from 'react';
import {
  FolderPlus,
  Edit,
  Trash2,
  Image as ImageIcon,
  Check,
  X,
  Layers,
  AlertTriangle,
  Sparkles,
  Plus,
} from 'lucide-react';
import { CategoryInfo, Product } from '../types';
import { toPersianDigits } from '../utils/persian';

interface CategoryManagerProps {
  categories: CategoryInfo[];
  products: Product[];
  onCreateCategory: (cat: CategoryInfo) => void;
  onUpdateCategory: (id: string, updates: Partial<CategoryInfo>) => void;
  onDeleteCategory: (id: string) => void;
}

export const CategoryManager: React.FC<CategoryManagerProps> = ({
  categories,
  products,
  onCreateCategory,
  onUpdateCategory,
  onDeleteCategory,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<CategoryInfo | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<CategoryInfo | null>(null);

  // Form State
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const openAddModal = () => {
    setEditingCategory(null);
    setId('');
    setName('');
    setTitle('');
    setDescription('');
    setImageUrl('https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80');
    setErrorMessage('');
    setIsModalOpen(true);
  };

  const openEditModal = (cat: CategoryInfo) => {
    setEditingCategory(cat);
    setId(cat.id);
    setName(cat.name);
    setTitle(cat.title);
    setDescription(cat.description);
    setImageUrl(cat.imageUrl);
    setErrorMessage('');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('لطفاً نام دسته‌بندی را وارد نمایید.');
      return;
    }

    if (!editingCategory && !id.trim()) {
      setErrorMessage('لطفاً شناسه انگلیسی یا یکتای دسته‌بندی را وارد نمایید.');
      return;
    }

    if (editingCategory) {
      onUpdateCategory(editingCategory.id, {
        name: name.trim(),
        title: title.trim() || name.trim(),
        description: description.trim(),
        imageUrl: imageUrl.trim(),
      });
    } else {
      const cleanId = id.trim().toLowerCase().replace(/\s+/g, '-');
      onCreateCategory({
        id: cleanId,
        name: name.trim(),
        title: title.trim() || name.trim(),
        description: description.trim(),
        imageUrl: imageUrl.trim(),
        itemCount: 0,
      });
    }

    setIsModalOpen(false);
  };

  const getProductCountForCat = (catId: string) => {
    return products.filter((p) => p.category === catId).length;
  };

  return (
    <div className="space-y-6 text-right">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#121212] border border-[#C9A227]/30">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Layers className="w-5 h-5 text-[#C9A227]" />
            <h2 className="text-xl font-black text-white">مدیریت دسته‌بندی‌های چادر</h2>
          </div>
          <p className="text-xs text-[#E5C76B] font-light">
            مدیریت مدل‌های اصلی چادر (خبرنگاری، عبایی، شالدار، نگیندار، ساده، مجلسی و دسته‌های سفارشی)
          </p>
        </div>

        <button
          onClick={openAddModal}
          id="add-new-category-btn"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs text-[#080808] bg-[#C9A227] hover:bg-[#E5C76B] shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4 text-black" />
          <span>افزودن دسته‌بندی جدید</span>
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((category) => {
          const count = getProductCountForCat(category.id);
          return (
            <div
              key={category.id}
              className="bg-[#151515] border border-[#C9A227]/25 hover:border-[#C9A227] rounded-2xl p-4 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-16 h-20 rounded-xl overflow-hidden bg-[#0A0A0A] border border-[#C9A227]/30 flex-shrink-0">
                    <img
                      src={category.imageUrl}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-full bg-[#1C170B] border border-[#C9A227]/40 text-[#E5C76B] text-[10px] font-black">
                        شناسه: {category.id}
                      </span>
                      <span className="text-[11px] text-[#F5F0E6]/60 font-bold">
                        {toPersianDigits(count)} محصول
                      </span>
                    </div>
                    <h3 className="text-base font-black text-white truncate">
                      {category.name}
                    </h3>
                    <p className="text-xs text-[#E5C76B] font-medium truncate">
                      {category.title}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-[#F5F0E6]/70 line-clamp-2 leading-relaxed font-light">
                  {category.description || 'بدون توضیحات ثبت شده'}
                </p>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 mt-3 border-t border-[#C9A227]/15">
                <button
                  type="button"
                  onClick={() => openEditModal(category)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1C170B] border border-[#C9A227]/40 text-xs font-bold text-[#E5C76B] hover:bg-[#C9A227] hover:text-black transition-all cursor-pointer"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>ویرایش</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCategoryToDelete(category)}
                  className="p-1.5 rounded-xl bg-[#0D0D0D] border border-red-500/30 text-red-400 hover:bg-red-950/60 transition-all cursor-pointer"
                  title="حذف دسته‌بندی"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit / Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-lg bg-[#151515] border-2 border-[#C9A227]/40 rounded-3xl p-6 shadow-2xl space-y-5 text-right">
            <div className="flex items-center justify-between border-b border-[#C9A227]/20 pb-3">
              <div className="flex items-center gap-2 text-white">
                <Sparkles className="w-5 h-5 text-[#C9A227]" />
                <h3 className="text-lg font-black">
                  {editingCategory ? 'ویرایش دسته‌بندی' : 'افزودن دسته‌بندی جدید'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 text-[#F5F0E6]/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-red-200 text-xs font-bold">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {!editingCategory && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#F5F0E6]/90">
                    شناسه دسته‌بندی (کد انگلیسی یکتا) <span className="text-[#C9A227]">*</span>
                  </label>
                  <input
                    type="text"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    placeholder="مثال: khabarnegar, abaya, chador-arabi"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] font-mono"
                    required
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  نام دسته‌بندی <span className="text-[#C9A227]">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: چادر خبرنگاری"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227]"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  عنوان نمایشی کامل
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثال: چادر مدل خبرنگاری و دانشجویی"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  توضیحات معرفی دسته‌بندی
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="ویژگی‌ها و کاربردهای این دسته از چادرها..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#F5F0E6]/90">
                  آدرس اینترنتی تصویر شاخص
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#C9A227]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#C9A227] font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#C9A227]/20">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#0D0D0D] border border-[#C9A227]/30 text-xs font-bold text-[#F5F0E6]/80 hover:bg-[#1A1A1A]"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#C9A227] hover:bg-[#E5C76B] text-black font-black text-xs shadow-xl cursor-pointer"
                >
                  ذخیره تغییرات
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {categoryToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-[#151515] border-2 border-red-500/40 rounded-3xl p-6 shadow-2xl space-y-5 text-right">
            <div className="flex items-center gap-3 text-red-400">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-black text-white">تأیید حذف دسته‌بندی</h3>
            </div>
            <p className="text-xs sm:text-sm text-[#F5F0E6]/80 leading-relaxed font-light">
              آیا از حذف دسته‌بندی <strong className="text-[#E5C76B] font-bold">«{categoryToDelete.name}»</strong> اطمینان دارید؟
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCategoryToDelete(null)}
                className="px-5 py-2 rounded-xl bg-[#0D0D0D] border border-[#C9A227]/30 text-xs font-bold text-[#F5F0E6]/80"
              >
                انصراف
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteCategory(categoryToDelete.id);
                  setCategoryToDelete(null);
                }}
                className="px-6 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs shadow-xl cursor-pointer"
              >
                بله، حذف کن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
