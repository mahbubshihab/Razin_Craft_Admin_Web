'use client';

import React, { useState, useEffect } from 'react';
import { SiteSettings } from '../types';

interface SettingsFormProps {
  initialData: SiteSettings | null;
  onSubmit: (settings: SiteSettings) => Promise<void>;
  submitting: boolean;
}

export const SettingsForm: React.FC<SettingsFormProps> = ({
  initialData,
  onSubmit,
  submitting,
}) => {
  const [formData, setFormData] = useState<SiteSettings>({
    whatsappNumber: '',
    siteTitle: '',
    aboutText: '',
    contactEmail: '',
    discordLink: '',
    youtubeChannelUrl: '',
    privacyPolicy: '',
    termsConditions: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-[#121216] border border-[#22222a] p-6 md:p-8 rounded-xl max-w-4xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-300 text-sm font-semibold">হোয়াটসঅ্যাপ নম্বর (সরাসরি লিঙ্ক তৈরির জন্য)</label>
          <input
            type="text"
            name="whatsappNumber"
            required
            value={formData.whatsappNumber}
            onChange={handleChange}
            placeholder="e.g. 8801768931711"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
          />
        </div>

        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-300 text-sm font-semibold">ওয়েবসাইট টাইটেল (ইউজার সাইটের নাম)</label>
          <input
            type="text"
            name="siteTitle"
            required
            value={formData.siteTitle}
            onChange={handleChange}
            placeholder="e.g. RazinCraft - Official Website"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
          />
        </div>

        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-300 text-sm font-semibold">যোগাযোগের ইমেইল অ্যাড্রেস</label>
          <input
            type="email"
            name="contactEmail"
            required
            value={formData.contactEmail}
            onChange={handleChange}
            placeholder="e.g. contact@razincraft.com"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
          />
        </div>

        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-300 text-sm font-semibold">ডিসকর্ড জয়েন লিঙ্ক (Discord Invite Link)</label>
          <input
            type="url"
            name="discordLink"
            value={formData.discordLink}
            onChange={handleChange}
            placeholder="e.g. https://discord.gg/xxxxxx"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
          />
        </div>

        <div className="flex flex-col space-y-1.5 md:col-span-2">
          <label className="text-gray-300 text-sm font-semibold">ইউটিউব চ্যানেল ইউআরএল (YouTube Channel Link)</label>
          <input
            type="url"
            name="youtubeChannelUrl"
            value={formData.youtubeChannelUrl}
            onChange={handleChange}
            placeholder="e.g. https://youtube.com/@razincraft"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
          />
        </div>

        <div className="flex flex-col space-y-1.5 md:col-span-2">
          <label className="text-gray-300 text-sm font-semibold">আমাদের সম্পর্কে (About Text)</label>
          <textarea
            name="aboutText"
            rows={4}
            value={formData.aboutText}
            onChange={handleChange}
            placeholder="চ্যানেলের বিস্তারিত বিবরণ এখানে লিখুন..."
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm resize-none"
          />
        </div>

        <div className="flex flex-col space-y-1.5 md:col-span-2">
          <label className="text-gray-300 text-sm font-semibold">প্রাইভেসি পলিসি বিবরণ (Privacy Policy Page Content)</label>
          <textarea
            name="privacyPolicy"
            rows={5}
            value={formData.privacyPolicy}
            onChange={handleChange}
            placeholder="প্রাইভেসি পলিসি টেক্সট..."
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm resize-none"
          />
        </div>

        <div className="flex flex-col space-y-1.5 md:col-span-2">
          <label className="text-gray-300 text-sm font-semibold">শর্তাবলী ও নীতিমালা বিবরণ (Terms & Conditions Content)</label>
          <textarea
            name="termsConditions"
            rows={5}
            value={formData.termsConditions}
            onChange={handleChange}
            placeholder="শর্তাবলী টেক্সট..."
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm resize-none"
          />
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-[#22222a]">
        <button
          type="submit"
          disabled={submitting}
          className="bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-8 py-3 rounded-lg text-sm uppercase tracking-wider transition-all duration-300 disabled:opacity-50 shadow-[0_0_15px_rgba(255,0,60,0.2)]"
        >
          {submitting ? 'সংরক্ষণ করা হচ্ছে...' : 'সেটিংস সংরক্ষণ করুন'}
        </button>
      </div>
    </form>
  );
};
export default SettingsForm;
