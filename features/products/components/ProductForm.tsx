'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Product } from '../types';
import { uploadFileWithProgress } from '../../../lib/supabaseClient';

interface ProductFormProps {
  onSubmit: (product: Omit<Product, 'id' | 'createdAt'>) => Promise<boolean>;
  initialData?: Product | null;
  onCancel: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    regularPrice: '',
    sellPrice: '',
    isActive: true,
    imageUrl: '',
  });
  
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const [submitting, setSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        description: initialData.description || '',
        regularPrice: initialData.regularPrice || initialData.price || '',
        sellPrice: initialData.sellPrice || initialData.price || '',
        isActive: initialData.isActive,
        imageUrl: initialData.imageUrl || '',
      });
      setPreviewUrl(initialData.imageUrl || '');
    } else {
      setFormData({
        name: '',
        description: '',
        regularPrice: '',
        sellPrice: '',
        isActive: true,
        imageUrl: '',
      });
      setPreviewUrl('');
    }
    setSelectedFile(null);
    setUploadError(null);
    setUploadProgress(0);
    setIsUploading(false);
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('অনুগ্রহ করে একটি ইমেজ ফাইল সিলেক্ট করুন।');
      return;
    }

    setSelectedFile(file);
    setUploadError(null);

    // Create local object URL for preview
    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const removeImage = () => {
    // Revoke object URL if it was generated locally
    if (previewUrl && previewUrl.startsWith('blob:')) {
      try {
        URL.revokeObjectURL(previewUrl);
      } catch (err) {
        console.error('Error revoking object URL:', err);
      }
    }
    setFormData((prev) => ({ ...prev, imageUrl: '' }));
    setPreviewUrl('');
    setSelectedFile(null);
    setUploadProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.sellPrice) return;

    const rPrice = Number(formData.regularPrice);
    const sPrice = Number(formData.sellPrice);

    if (formData.regularPrice && rPrice < sPrice) {
      setUploadError('রেগুলার প্রাইস অবশ্যই সেল প্রাইসের চেয়ে বেশি বা সমান হতে হবে।');
      return;
    }
    
    setSubmitting(true);
    setUploadError(null);
    setUploadProgress(0);

    try {
      let finalImageUrl = formData.imageUrl;

      // Upload file only on form submit
      if (selectedFile) {
        setIsUploading(true);
        const publicUrl = await uploadFileWithProgress(
          selectedFile, 
          'razincraft', 
          'products', 
          (percent) => setUploadProgress(percent)
        );
        setIsUploading(false);

        if (publicUrl) {
          finalImageUrl = publicUrl;
        } else {
          setUploadError('ইমেজ আপলোড করতে সমস্যা হয়েছে। অনুগ্রহ করে নিশ্চিত করুন যে Supabase এ "razincraft" নামের একটি পাবলিক বাকেট তৈরি করা আছে এবং RLS পলিসি সেট করা আছে।');
          setSubmitting(false);
          return;
        }
      }

      const success = await onSubmit({
        ...formData,
        imageUrl: finalImageUrl
      });

      if (success && !initialData) {
        setFormData({ name: '', description: '', regularPrice: '', sellPrice: '', isActive: true, imageUrl: '' });
        setPreviewUrl('');
        setSelectedFile(null);
        setUploadProgress(0);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    } catch (err: any) {
      console.error('Error in product save workflow:', err);
      setUploadError(`সেভ করতে সমস্যা হয়েছে: ${err.message || 'কানেকশন চেক করুন'}`);
    } finally {
      setSubmitting(false);
      setIsUploading(false);
    }
  };

  const isFormLoading = submitting || isUploading;

  return (
    <form onSubmit={handleSubmit} className="bg-[#121216] border border-[#22222a] p-6 rounded-xl space-y-4 max-w-xl">
      <h3 className="text-lg font-bold text-gray-100 border-b border-[#22222a] pb-2 font-heading">
        {initialData ? 'Edit Product Details' : 'Add New Product'}
      </h3>

      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">Product Name</label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Minecraft Java Edition"
          className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm font-sans"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-400 text-xs font-semibold">Regular Price (Optional)</label>
          <input
            type="number"
            min="0"
            step="any"
            name="regularPrice"
            value={formData.regularPrice}
            onChange={handleChange}
            placeholder="e.g. 2000"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm font-sans"
          />
        </div>
        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-400 text-xs font-semibold">Sell Price</label>
          <input
            type="number"
            min="0"
            step="any"
            name="sellPrice"
            required
            value={formData.sellPrice}
            onChange={handleChange}
            placeholder="e.g. 1500"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm font-sans"
          />
        </div>
      </div>

      {/* Product Image Upload Section */}
      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">Product Image</label>
        
        {uploadError && (
          <p className="text-[#ff003c] text-xs font-semibold">{uploadError}</p>
        )}

        {previewUrl ? (
          <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-[#08080a] border border-[#22222a]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={previewUrl} 
              alt="Product Preview" 
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={removeImage}
              className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-full shadow-lg transition-colors cursor-pointer z-20"
              title="Remove Image"
              disabled={isFormLoading}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        ) : (
          <div 
            onClick={triggerFileInput}
            className="aspect-[2/1] w-full rounded-lg bg-[#08080a] border border-[#22222a] hover:border-[#ff003c]/50 transition-colors flex flex-col items-center justify-center cursor-pointer p-4 group"
          >
            <div className="text-center space-y-2">
              <svg className="w-6 h-6 text-gray-500 mx-auto group-hover:text-[#ff003c] transition-colors" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-gray-400 text-xs font-bold">Select Product Image</p>
            </div>
          </div>
        )}

        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
          disabled={isFormLoading}
        />
      </div>

      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">Description</label>
        <textarea
          name="description"
          rows={3}
          value={formData.description}
          onChange={handleChange}
          placeholder="Write product details..."
          className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm resize-none font-sans"
          disabled={isFormLoading}
        />
      </div>

      {/* Real-time Upload Progress Bar */}
      {isUploading && (
        <div className="space-y-2 pt-2 border-t border-[#22222a]/40">
          <div className="flex justify-between items-center text-[10px] text-gray-400 font-extrabold uppercase tracking-wider font-sans">
            <span>Uploading Image to Supabase</span>
            <span className="text-white font-mono">{uploadProgress}%</span>
          </div>
          <div className="w-full bg-[#0a0a0d] border border-[#22222a] rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-[#ff003c] h-full rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(255,0,60,0.5)]" 
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      <div className="flex justify-end space-x-3 pt-4 border-t border-[#22222a]">
        <button
          type="button"
          onClick={onCancel}
          disabled={isFormLoading}
          className="bg-transparent hover:bg-gray-800 text-gray-400 hover:text-white px-4 py-2 border border-[#22222a] rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isFormLoading}
          className="bg-[#ff003c] hover:bg-[#cc0030] text-white px-5 py-2 rounded-lg text-xs font-bold uppercase transition-all duration-300 disabled:opacity-50 cursor-pointer"
        >
          {submitting ? 'Saving...' : isUploading ? 'Uploading...' : 'Save Product'}
        </button>
      </div>
    </form>
  );
};
export default ProductForm;
