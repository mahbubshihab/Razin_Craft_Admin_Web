import React, { useState, useEffect } from 'react';
import { Video } from '../types';

interface VideoFormProps {
  onSubmit: (video: Omit<Video, 'id' | 'createdAt'>) => Promise<boolean>;
  initialData?: Video | null;
  onCancel: () => void;
}

export const VideoForm: React.FC<VideoFormProps> = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    type: 'long' as 'long' | 'short',
    isPopular: false,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        url: initialData.url,
        type: initialData.type,
        isPopular: initialData.isPopular,
      });
    } else {
      setFormData({
        title: '',
        url: '',
        type: 'long',
        isPopular: false,
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
    if (!formData.title || !formData.url) return;
    setSubmitting(true);
    const success = await onSubmit(formData);
    setSubmitting(false);
    if (success && !initialData) {
      setFormData({ title: '', url: '', type: 'long', isPopular: false });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#121216] border border-[#22222a] p-6 rounded-xl space-y-4 max-w-xl">
      <h3 className="text-lg font-bold text-gray-100 border-b border-[#22222a] pb-2">
        {initialData ? 'ভিডিও সংশোধন করুন' : 'নতুন ভিডিও যোগ করুন'}
      </h3>

      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">ভিডিও টাইটেল</label>
        <input
          type="text"
          name="title"
          required
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. মাইনক্রাফট সারভাইভাল এপিসোড ১"
          className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
        />
      </div>

      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">ইউটিউব ইউআরএল (URL)</label>
        <input
          type="url"
          name="url"
          required
          value={formData.url}
          onChange={handleChange}
          placeholder="e.g. https://www.youtube.com/watch?v=xxxxxx"
          className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-400 text-xs font-semibold">ভিডিওর ধরন (Type)</label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
          >
            <option value="long">Long Video (দীর্ঘ ভিডিও)</option>
            <option value="short">Short Video (শর্টস)</option>
          </select>
        </div>

        <div className="flex items-center space-x-2 pt-6">
          <input
            type="checkbox"
            name="isPopular"
            id="isPopular"
            checked={formData.isPopular}
            onChange={handleChange}
            className="w-4 h-4 rounded text-[#ff003c] focus:ring-[#ff003c] bg-[#08080a] border-[#22222a]"
          />
          <label htmlFor="isPopular" className="text-gray-300 text-sm font-semibold select-none cursor-pointer">
            পপুলার মিক্স সেকশনে দেখাবে
          </label>
        </div>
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
export default VideoForm;
