import React, { useState, useEffect } from 'react';
import { Winner } from '../types';

interface WinnerFormProps {
  onSubmit: (winner: Omit<Winner, 'id' | 'createdAt'>) => Promise<boolean>;
  initialData?: Winner | null;
  onCancel: () => void;
}

export const WinnerForm: React.FC<WinnerFormProps> = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    eventName: '',
    prize: '',
    announcedAt: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        eventName: initialData.eventName,
        prize: initialData.prize,
        announcedAt: initialData.announcedAt,
      });
    } else {
      // Set to local date yyyy-mm-dd
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        name: '',
        eventName: '',
        prize: '',
        announcedAt: today,
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.eventName || !formData.prize || !formData.announcedAt) return;
    setSubmitting(true);
    const success = await onSubmit(formData);
    setSubmitting(false);
    if (success && !initialData) {
      const today = new Date().toISOString().split('T')[0];
      setFormData({ name: '', eventName: '', prize: '', announcedAt: today });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#121216] border border-[#22222a] p-6 rounded-xl space-y-4 max-w-xl">
      <h3 className="text-lg font-bold text-gray-100 border-b border-[#22222a] pb-2">
        {initialData ? 'বিজয়ী তথ্য সংশোধন' : 'নতুন বিজয়ী যোগ করুন'}
      </h3>

      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">বিজয়ীর নাম</label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Mahbub Shihab"
          className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
        />
      </div>

      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">ইভেন্টের নাম</label>
        <input
          type="text"
          name="eventName"
          required
          value={formData.eventName}
          onChange={handleChange}
          placeholder="e.g. Cape Giveaway / Epic Minecraft Tournament"
          className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
        />
      </div>

      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">পুরস্কার</label>
        <input
          type="text"
          name="prize"
          required
          value={formData.prize}
          onChange={handleChange}
          placeholder="e.g. Custom Cape / Jersey"
          className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
        />
      </div>

      <div className="flex flex-col space-y-1.5">
        <label className="text-gray-400 text-xs font-semibold">ঘোষণার তারিখ</label>
        <input
          type="date"
          name="announcedAt"
          required
          value={formData.announcedAt}
          onChange={handleChange}
          className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
        />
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
export default WinnerForm;
