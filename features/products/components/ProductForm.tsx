import React, { useState, useEffect } from 'react';
import { Product } from '../types';

interface ProductFormProps {
  onSubmit: (product: Omit<Product, 'id' | 'createdAt'>) => Promise<boolean>;
  initialData?: Product | null;
  onCancel: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    isActive: true,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        description: initialData.description || '',
        price: initialData.price,
        isActive: initialData.isActive,
      });
    } else {
      setFormData({
        name: '',
        description: '',
        price: '',
        isActive: true,
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;
    setSubmitting(true);
    const success = await onSubmit(formData);
    setSubmitting(false);
    if (success && !initialData) {
      setFormData({ name: '', description: '', price: '', isActive: true });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#121216] border border-[#22222a] p-6 rounded-xl space-y-4 max-w-xl">
      <h3 className="text-lg font-bold text-gray-100 border-b border-[#22222a] pb-2">
        {initialData ? 'প্রোডাক্ট তথ্য সংশোধন' : 'নতুন প্রোডাক্ট যোগ করুন'}
      </h3>

      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">প্রোডাক্ট নাম</label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Minecraft Java Edition"
          className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
        />
      </div>

      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">মূল্য (Price)</label>
        <input
          type="text"
          name="price"
          required
          value={formData.price}
          onChange={handleChange}
          placeholder="e.g. ৳ ১,৫০০"
          className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
        />
      </div>

      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">ডেসক্রিপশন / বিবরণ</label>
        <textarea
          name="description"
          rows={3}
          value={formData.description}
          onChange={handleChange}
          placeholder="প্রোডাক্টের বিবরণ লিখুন..."
          className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm resize-none"
        />
      </div>

      <div className="flex items-center space-x-2 pt-2">
        <input
          type="checkbox"
          name="isActive"
          id="isActive"
          checked={formData.isActive}
          onChange={handleChange}
          className="w-4 h-4 rounded text-[#ff003c] focus:ring-[#ff003c] bg-[#08080a] border-[#22222a]"
        />
        <label htmlFor="isActive" className="text-gray-300 text-sm font-semibold select-none cursor-pointer">
          স্টোরে লাইভ দেখাবে (Active)
        </label>
      </div>

      <div className="flex justify-end space-x-3 pt-4 border-t border-[#22222a]">
        <button
          type="button"
          onClick={onCancel}
          className="bg-transparent hover:bg-gray-800 text-gray-400 hover:text-white px-4 py-2 border border-[#22222a] rounded-lg text-xs font-bold uppercase transition-colors"
        >
          বাতিল
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="bg-[#ff003c] hover:bg-[#cc0030] text-white px-5 py-2 rounded-lg text-xs font-bold uppercase transition-all duration-300 disabled:opacity-50"
        >
          {submitting ? 'সংরক্ষণ করা হচ্ছে...' : 'সংরক্ষণ করুন'}
        </button>
      </div>
    </form>
  );
};
export default ProductForm;
