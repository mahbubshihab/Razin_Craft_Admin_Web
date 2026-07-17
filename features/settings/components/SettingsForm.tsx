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
    whatsappNumber: '8801768931711',
    siteTitle: 'RazinCraft - Official Website',
    aboutText: 'RazinCraft is a Bangladeshi gaming content creator focused on entertaining gameplay, exciting challenges, walkthroughs, tutorials, and gaming adventures across different games.',
    contactEmail: 'razincraft142@gmail.com',
    discordLink: 'https://discord.gg/razincraft',
    youtubeChannelUrl: 'https://www.youtube.com/@razincraft',
    privacyPolicy: 'We value your privacy. We only collect details that are necessary to verify winners and registrations for giveaways.',
    termsConditions: 'By using this website, you agree to comply with our event rules. Play fair, respect other players, and enjoy!',
    youtubeApiKey: 'AIzaSyARqfD6NgIU2g7q5bjmMXaovOW4pRakAGY',
    youtubeChannelId: 'UCC27GKzULucItT8cu519mig',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        whatsappNumber: initialData.whatsappNumber || '8801768931711',
        siteTitle: initialData.siteTitle || 'RazinCraft - Official Website',
        aboutText: initialData.aboutText || 'RazinCraft is a Bangladeshi gaming content creator focused on entertaining gameplay, exciting challenges, walkthroughs, tutorials, and gaming adventures across different games.',
        contactEmail: initialData.contactEmail || 'razincraft142@gmail.com',
        discordLink: initialData.discordLink || 'https://discord.gg/razincraft',
        youtubeChannelUrl: initialData.youtubeChannelUrl || 'https://www.youtube.com/@razincraft',
        privacyPolicy: initialData.privacyPolicy || 'We value your privacy. We only collect details that are necessary to verify winners and registrations for giveaways.',
        termsConditions: initialData.termsConditions || 'By using this website, you agree to comply with our event rules. Play fair, respect other players, and enjoy!',
        youtubeApiKey: initialData.youtubeApiKey || 'AIzaSyARqfD6NgIU2g7q5bjmMXaovOW4pRakAGY',
        youtubeChannelId: initialData.youtubeChannelId || 'UCC27GKzULucItT8cu519mig',
      });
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
        <div className="flex flex-col space-y-1.5 col-span-2">
          <h3 className="text-white font-bold text-base border-b border-[#22222a] pb-2">🌐 General Settings</h3>
        </div>

        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-300 text-sm font-semibold">WhatsApp Number</label>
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
          <label className="text-gray-300 text-sm font-semibold">Website Title</label>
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
          <label className="text-gray-300 text-sm font-semibold">Contact Email</label>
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
          <label className="text-gray-300 text-sm font-semibold">Discord Invite Link</label>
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
          <label className="text-gray-300 text-sm font-semibold">YouTube Channel Link</label>
          <input
            type="url"
            name="youtubeChannelUrl"
            value={formData.youtubeChannelUrl}
            onChange={handleChange}
            placeholder="e.g. https://youtube.com/@razincraft"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
          />
        </div>

        <div className="flex flex-col space-y-1.5 col-span-2 pt-4">
          <h3 className="text-white font-bold text-base border-b border-[#22222a] pb-2">🔑 YouTube API Configuration</h3>
        </div>

        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-300 text-sm font-semibold">YouTube API Key</label>
          <input
            type="text"
            name="youtubeApiKey"
            value={formData.youtubeApiKey}
            onChange={handleChange}
            placeholder="AIzaSy..."
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
          />
        </div>

        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-300 text-sm font-semibold">YouTube Channel ID</label>
          <input
            type="text"
            name="youtubeChannelId"
            value={formData.youtubeChannelId}
            onChange={handleChange}
            placeholder="UCC27GKzULucItT8cu519mig"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm"
          />
        </div>

        <div className="flex flex-col space-y-1.5 col-span-2 pt-4">
          <h3 className="text-white font-bold text-base border-b border-[#22222a] pb-2">📝 Pages Content</h3>
        </div>

        <div className="flex flex-col space-y-1.5 md:col-span-2">
          <label className="text-gray-300 text-sm font-semibold">About Text</label>
          <textarea
            name="aboutText"
            rows={4}
            value={formData.aboutText}
            onChange={handleChange}
            placeholder="Write about channel..."
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm resize-none"
          />
        </div>

        <div className="flex flex-col space-y-1.5 md:col-span-2">
          <label className="text-gray-300 text-sm font-semibold">Privacy Policy Page Content</label>
          <textarea
            name="privacyPolicy"
            rows={5}
            value={formData.privacyPolicy}
            onChange={handleChange}
            placeholder="Privacy policy content..."
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm resize-none"
          />
        </div>

        <div className="flex flex-col space-y-1.5 md:col-span-2">
          <label className="text-gray-300 text-sm font-semibold">Terms & Conditions Content</label>
          <textarea
            name="termsConditions"
            rows={5}
            value={formData.termsConditions}
            onChange={handleChange}
            placeholder="Terms conditions content..."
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
          {submitting ? 'Saving Settings...' : 'Save Settings'}
        </button>
      </div>
    </form>
  );
};
export default SettingsForm;
