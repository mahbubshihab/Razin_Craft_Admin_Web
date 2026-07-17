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
  // Control edit permissions lock state
  const [isLocked, setIsLocked] = useState(true);

  const [formData, setFormData] = useState<SiteSettings>({
    siteTitle: 'RazinCraft - Official Website',
    aboutText: 'RazinCraft is a Bangladeshi gaming content creator focused on entertaining gameplay, exciting challenges, walkthroughs, tutorials, and gaming adventures across different games.',
    contactEmail: 'razincraft142@gmail.com',
    privacyPolicy: 'We value your privacy. We only collect details that are necessary to verify winners and registrations for giveaways.',
    termsConditions: 'By using this website, you agree to comply with our event rules. Play fair, respect other players, and enjoy!',
    whatsappNumber: '8801768931711',
    whatsappActive: true,
    discordLink: 'https://discord.gg/razincraft',
    discordActive: true,
    youtubeChannelUrl: 'https://www.youtube.com/@razincraft',
    youtubeActive: true,
    facebookLink: '',
    facebookActive: false,
    tiktokLink: '',
    tiktokActive: false,
    instagramLink: '',
    instagramActive: false,
    twitterLink: '',
    twitterActive: false,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        siteTitle: initialData.siteTitle || 'RazinCraft - Official Website',
        aboutText: initialData.aboutText || 'RazinCraft is a Bangladeshi gaming content creator focused on entertaining gameplay, exciting challenges, walkthroughs, tutorials, and gaming adventures across different games.',
        contactEmail: initialData.contactEmail || 'razincraft142@gmail.com',
        privacyPolicy: initialData.privacyPolicy || 'We value your privacy. We only collect details that are necessary to verify winners and registrations for giveaways.',
        termsConditions: initialData.termsConditions || 'By using this website, you agree to comply with our event rules. Play fair, respect other players, and enjoy!',
        whatsappNumber: initialData.whatsappNumber || '8801768931711',
        whatsappActive: initialData.whatsappActive ?? true,
        discordLink: initialData.discordLink || 'https://discord.gg/razincraft',
        discordActive: initialData.discordActive ?? true,
        youtubeChannelUrl: initialData.youtubeChannelUrl || 'https://www.youtube.com/@razincraft',
        youtubeActive: initialData.youtubeActive ?? true,
        facebookLink: initialData.facebookLink || '',
        facebookActive: initialData.facebookActive ?? false,
        tiktokLink: initialData.tiktokLink || '',
        tiktokActive: initialData.tiktokActive ?? false,
        instagramLink: initialData.instagramLink || '',
        instagramActive: initialData.instagramActive ?? false,
        twitterLink: initialData.twitterLink || '',
        twitterActive: initialData.twitterActive ?? false,
      });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggle = (name: keyof SiteSettings) => {
    if (isLocked) return; // Prevent toggle actions when form is locked
    setFormData((prev: any) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;
    await onSubmit(formData);
    setIsLocked(true); // Lock it back after saving successfully
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-[#121216] border border-[#22222a] p-6 md:p-8 rounded-2xl max-w-4xl relative overflow-hidden">
      
      {/* Header with locking toggle status bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#22222a] pb-6 gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white">⚙️ Website Configuration Panel</h2>
          <p className="text-gray-400 text-xs mt-1">Configure metadata details and active social channels.</p>
        </div>

        <button
          type="button"
          onClick={() => setIsLocked(!isLocked)}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
            isLocked 
              ? 'bg-[#ff003c]/15 text-[#ff003c] border border-[#ff003c]/30 hover:bg-[#ff003c]/30' 
              : 'bg-green-600 hover:bg-green-500 text-white shadow-[0_0_15px_rgba(22,163,74,0.3)]'
          }`}
        >
          {isLocked ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>🔒 Edit Locked</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
              </svg>
              <span>🔓 Editing Enabled</span>
            </>
          )}
        </button>
      </div>

      {/* Main input grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* SECTION: Site metadata */}
        <div className="flex flex-col space-y-1.5 col-span-2">
          <h3 className="text-white font-bold text-sm tracking-wider uppercase border-b border-[#22222a]/50 pb-2">🌐 Site Metadata</h3>
        </div>

        <div className="flex flex-col space-y-1.5 col-span-2">
          <label className="text-gray-400 text-xs font-semibold">Website Title</label>
          <input
            type="text"
            name="siteTitle"
            required
            disabled={isLocked}
            value={formData.siteTitle}
            onChange={handleChange}
            placeholder="Website Title"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm disabled:opacity-40 transition-opacity"
          />
        </div>

        <div className="flex flex-col space-y-1.5 col-span-2">
          <label className="text-gray-400 text-xs font-semibold">Contact Email</label>
          <input
            type="email"
            name="contactEmail"
            required
            disabled={isLocked}
            value={formData.contactEmail}
            onChange={handleChange}
            placeholder="Contact Email Address"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm disabled:opacity-40 transition-opacity"
          />
        </div>

        {/* SECTION: Social connections configuration */}
        <div className="flex flex-col space-y-1.5 col-span-2 pt-4">
          <h3 className="text-white font-bold text-sm tracking-wider uppercase border-b border-[#22222a]/50 pb-2">📱 Social Media Integrations</h3>
        </div>

        {/* YouTube */}
        <div className="flex flex-col space-y-1.5 md:col-span-2 bg-[#08080a]/50 border border-[#22222a]/60 p-4 rounded-xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-300 text-xs font-bold uppercase tracking-wider">YouTube Channel Link</span>
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('youtubeActive')}
              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase transition-all duration-300 ${
                formData.youtubeActive 
                  ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                  : 'bg-[#ff003c]/10 text-[#ff003c] border border-[#ff003c]/20'
              }`}
            >
              {formData.youtubeActive ? 'ON' : 'OFF'}
            </button>
          </div>
          <input
            type="url"
            name="youtubeChannelUrl"
            disabled={isLocked || !formData.youtubeActive}
            value={formData.youtubeChannelUrl}
            onChange={handleChange}
            placeholder="https://youtube.com/@razincraft"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm disabled:opacity-30 transition-opacity w-full"
          />
        </div>

        {/* WhatsApp */}
        <div className="flex flex-col space-y-1.5 md:col-span-2 bg-[#08080a]/50 border border-[#22222a]/60 p-4 rounded-xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-300 text-xs font-bold uppercase tracking-wider">WhatsApp Contact Number</span>
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('whatsappActive')}
              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase transition-all duration-300 ${
                formData.whatsappActive 
                  ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                  : 'bg-[#ff003c]/10 text-[#ff003c] border border-[#ff003c]/20'
              }`}
            >
              {formData.whatsappActive ? 'ON' : 'OFF'}
            </button>
          </div>
          <input
            type="text"
            name="whatsappNumber"
            disabled={isLocked || !formData.whatsappActive}
            value={formData.whatsappNumber}
            onChange={handleChange}
            placeholder="e.g. 8801768931711"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm disabled:opacity-30 transition-opacity w-full"
          />
        </div>

        {/* Discord */}
        <div className="flex flex-col space-y-1.5 md:col-span-2 bg-[#08080a]/50 border border-[#22222a]/60 p-4 rounded-xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-300 text-xs font-bold uppercase tracking-wider">Discord Invite Link</span>
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('discordActive')}
              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase transition-all duration-300 ${
                formData.discordActive 
                  ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                  : 'bg-[#ff003c]/10 text-[#ff003c] border border-[#ff003c]/20'
              }`}
            >
              {formData.discordActive ? 'ON' : 'OFF'}
            </button>
          </div>
          <input
            type="url"
            name="discordLink"
            disabled={isLocked || !formData.discordActive}
            value={formData.discordLink}
            onChange={handleChange}
            placeholder="https://discord.gg/razincraft"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm disabled:opacity-30 transition-opacity w-full"
          />
        </div>

        {/* Facebook */}
        <div className="flex flex-col space-y-1.5 md:col-span-2 bg-[#08080a]/50 border border-[#22222a]/60 p-4 rounded-xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-300 text-xs font-bold uppercase tracking-wider">Facebook Page Link</span>
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('facebookActive')}
              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase transition-all duration-300 ${
                formData.facebookActive 
                  ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                  : 'bg-[#ff003c]/10 text-[#ff003c] border border-[#ff003c]/20'
              }`}
            >
              {formData.facebookActive ? 'ON' : 'OFF'}
            </button>
          </div>
          <input
            type="url"
            name="facebookLink"
            disabled={isLocked || !formData.facebookActive}
            value={formData.facebookLink}
            onChange={handleChange}
            placeholder="https://facebook.com/razincraft"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm disabled:opacity-30 transition-opacity w-full"
          />
        </div>

        {/* TikTok */}
        <div className="flex flex-col space-y-1.5 md:col-span-2 bg-[#08080a]/50 border border-[#22222a]/60 p-4 rounded-xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-300 text-xs font-bold uppercase tracking-wider">TikTok Profile Link</span>
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('tiktokActive')}
              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase transition-all duration-300 ${
                formData.tiktokActive 
                  ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                  : 'bg-[#ff003c]/10 text-[#ff003c] border border-[#ff003c]/20'
              }`}
            >
              {formData.tiktokActive ? 'ON' : 'OFF'}
            </button>
          </div>
          <input
            type="url"
            name="tiktokLink"
            disabled={isLocked || !formData.tiktokActive}
            value={formData.tiktokLink}
            onChange={handleChange}
            placeholder="https://tiktok.com/@razincraft"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm disabled:opacity-30 transition-opacity w-full"
          />
        </div>

        {/* Instagram */}
        <div className="flex flex-col space-y-1.5 md:col-span-2 bg-[#08080a]/50 border border-[#22222a]/60 p-4 rounded-xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-300 text-xs font-bold uppercase tracking-wider">Instagram Profile Link</span>
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('instagramActive')}
              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase transition-all duration-300 ${
                formData.instagramActive 
                  ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                  : 'bg-[#ff003c]/10 text-[#ff003c] border border-[#ff003c]/20'
              }`}
            >
              {formData.instagramActive ? 'ON' : 'OFF'}
            </button>
          </div>
          <input
            type="url"
            name="instagramLink"
            disabled={isLocked || !formData.instagramActive}
            value={formData.instagramLink}
            onChange={handleChange}
            placeholder="https://instagram.com/razincraft"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm disabled:opacity-30 transition-opacity w-full"
          />
        </div>

        {/* Twitter / X */}
        <div className="flex flex-col space-y-1.5 md:col-span-2 bg-[#08080a]/50 border border-[#22222a]/60 p-4 rounded-xl space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-300 text-xs font-bold uppercase tracking-wider">Twitter / X Profile Link</span>
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('twitterActive')}
              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase transition-all duration-300 ${
                formData.twitterActive 
                  ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                  : 'bg-[#ff003c]/10 text-[#ff003c] border border-[#ff003c]/20'
              }`}
            >
              {formData.twitterActive ? 'ON' : 'OFF'}
            </button>
          </div>
          <input
            type="url"
            name="twitterLink"
            disabled={isLocked || !formData.twitterActive}
            value={formData.twitterLink}
            onChange={handleChange}
            placeholder="https://twitter.com/razincraft"
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm disabled:opacity-30 transition-opacity w-full"
          />
        </div>

        {/* SECTION: Pages content */}
        <div className="flex flex-col space-y-1.5 col-span-2 pt-4">
          <h3 className="text-white font-bold text-sm tracking-wider uppercase border-b border-[#22222a]/50 pb-2">📝 Pages Text Content</h3>
        </div>

        <div className="flex flex-col space-y-1.5 md:col-span-2">
          <label className="text-gray-400 text-xs font-semibold">About Channel Description</label>
          <textarea
            name="aboutText"
            rows={4}
            disabled={isLocked}
            value={formData.aboutText}
            onChange={handleChange}
            placeholder="Write channel description..."
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm resize-none disabled:opacity-40 transition-opacity"
          />
        </div>

        <div className="flex flex-col space-y-1.5 md:col-span-2">
          <label className="text-gray-400 text-xs font-semibold">Privacy Policy Page Content</label>
          <textarea
            name="privacyPolicy"
            rows={5}
            disabled={isLocked}
            value={formData.privacyPolicy}
            onChange={handleChange}
            placeholder="Privacy policy content..."
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm resize-none disabled:opacity-40 transition-opacity"
          />
        </div>

        <div className="flex flex-col space-y-1.5 md:col-span-2">
          <label className="text-gray-400 text-xs font-semibold">Terms & Conditions Content</label>
          <textarea
            name="termsConditions"
            rows={5}
            disabled={isLocked}
            value={formData.termsConditions}
            onChange={handleChange}
            placeholder="Terms conditions content..."
            className="bg-[#08080a] border border-[#22222a] focus:border-[#ff003c] text-white px-4 py-2.5 rounded-lg outline-none text-sm resize-none disabled:opacity-40 transition-opacity"
          />
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-[#22222a]">
        <button
          type="submit"
          disabled={submitting || isLocked}
          className="bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-8 py-3 rounded-lg text-sm uppercase tracking-wider transition-all duration-300 disabled:opacity-30 shadow-[0_0_15px_rgba(255,0,60,0.2)]"
        >
          {submitting ? 'Saving Settings...' : 'Save Settings'}
        </button>
      </div>
    </form>
  );
};
export default SettingsForm;
