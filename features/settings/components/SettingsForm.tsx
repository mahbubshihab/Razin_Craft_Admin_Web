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
  const [isLocked, setIsLocked] = useState(true);

  const [formData, setFormData] = useState<SiteSettings>({
    siteTitle: 'RazinCraft - Official Website',
    aboutText: 'RazinCraft is a Bangladeshi gaming content creator focused on entertaining gameplay, exciting challenges, walkthroughs, tutorials, and gaming adventures across different games.',
    contactEmail: 'razincraft142@gmail.com',
    privacyPolicy: 'We value your privacy. We only collect details that are necessary to verify winners and registrations for giveaways.',
    termsConditions: 'By using this website, you agree to comply with our event rules. Play fair, respect other players, and enjoy!',
    bannerUrl: '',
    bannerUrls: [],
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
        aboutText: initialData.aboutText || '',
        contactEmail: initialData.contactEmail || 'razincraft142@gmail.com',
        privacyPolicy: initialData.privacyPolicy || '',
        termsConditions: initialData.termsConditions || '',
        bannerUrl: initialData.bannerUrl || '',
        bannerUrls: initialData.bannerUrls || [],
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
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggle = (name: keyof SiteSettings) => {
    if (isLocked) return;
    setFormData((prev: any) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;
    await onSubmit(formData);
    setIsLocked(true);
  };

  const inputStyle = `w-full px-4 py-3 rounded-xl outline-none text-sm transition-all duration-300 font-medium ${
    isLocked
      ? 'bg-[#0f0f13] border border-[#1e1e26] text-gray-300 cursor-default shadow-inner'
      : 'bg-[#060608] border border-[#3b3b4f] focus:border-[#ff003c] text-white focus:shadow-[0_0_15px_rgba(255,0,60,0.15)]'
  }`;

  return (
    <form 
      onSubmit={handleSubmit} 
      className="space-y-6 bg-[#121216] border border-[#22222a] p-4 sm:p-8 rounded-2xl w-full max-w-3xl mx-auto relative overflow-hidden"
    >
      
      {/* Header section with clean Edit Toggle button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#22222a] pb-5 gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white">Website Configuration</h2>
          <p className="text-gray-400 text-xs mt-1">Configure metadata details and active social channels.</p>
        </div>

        <button
          type="button"
          onClick={() => setIsLocked(!isLocked)}
          className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
            isLocked 
              ? 'bg-[#ff003c]/10 hover:bg-[#ff003c]/20 text-[#ff003c] border border-[#ff003c]/20' 
              : 'bg-green-600/10 hover:bg-green-600/20 text-green-400 border border-green-600/20 shadow-[0_0_15px_rgba(34,197,94,0.15)]'
          }`}
        >
          {isLocked ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              <span>Edit Settings</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Lock Editing</span>
            </>
          )}
        </button>
      </div>

      {/* Main input flow (Vertical Stack to guarantee mobile responsiveness) */}
      <div className="flex flex-col space-y-5">
        
        {/* SECTION: Site metadata */}
        <div className="flex flex-col space-y-1">
          <h3 className="text-white font-bold text-sm tracking-wider uppercase border-b border-[#22222a]/50 pb-2">🌐 Site Metadata</h3>
        </div>

        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-400 text-xs font-bold uppercase tracking-wider">Website Title</label>
          <input
            type="text"
            name="siteTitle"
            required
            readOnly={isLocked}
            value={formData.siteTitle}
            onChange={handleChange}
            placeholder="Website Title"
            className={inputStyle}
          />
        </div>

        <div className="flex flex-col space-y-1.5">
          <label className="text-gray-400 text-xs font-bold uppercase tracking-wider">Contact Email</label>
          <input
            type="email"
            name="contactEmail"
            required
            readOnly={isLocked}
            value={formData.contactEmail}
            onChange={handleChange}
            placeholder="Contact Email Address"
            className={inputStyle}
          />
        </div>

        {/* SECTION: Social connections configuration */}
        <div className="flex flex-col space-y-1 pt-3">
          <h3 className="text-white font-bold text-sm tracking-wider uppercase border-b border-[#22222a]/50 pb-2">📱 Social Media Integrations</h3>
        </div>

        {/* YouTube */}
        <div className="bg-[#08080a]/50 border border-[#22222a]/60 p-4 sm:p-5 rounded-2xl flex flex-col space-y-3.5 w-full">
          <div className="flex justify-between items-center w-full">
            <span className="flex items-center space-x-2 text-gray-300 text-xs font-bold uppercase tracking-wider">
              <svg className="w-5 h-5 text-red-500 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.52 3.5 12 3.5 12 3.5s-7.52 0-9.388.556a3.002 3.002 0 0 0-2.11 2.107C0 8.028 0 12 0 12s0 3.972.502 5.837a3.003 3.003 0 0 0 2.11 2.107C4.48 20.5 12 20.5 12 20.5s7.52 0 9.388-.556a3.002 3.002 0 0 0 2.11-2.107C24 15.972 24 12 24 12s0-3.972-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span>YouTube Channel Link</span>
            </span>
            
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('youtubeActive')}
              className={`w-12 h-6 rounded-full transition-colors relative duration-300 ease-in-out cursor-pointer outline-none focus:outline-none flex-shrink-0 ${
                formData.youtubeActive ? 'bg-green-600' : 'bg-[#22222a]'
              } ${isLocked ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-[2px] transition-transform duration-300 ease-in-out shadow-[0_2px_5px_rgba(0,0,0,0.2)] ${
                formData.youtubeActive ? 'left-[26px]' : 'left-[2px]'
              }`} />
            </button>
          </div>
          <input
            type="url"
            name="youtubeChannelUrl"
            readOnly={isLocked || !formData.youtubeActive}
            value={formData.youtubeChannelUrl}
            onChange={handleChange}
            placeholder="https://youtube.com/@razincraft"
            className={inputStyle}
          />
        </div>

        {/* WhatsApp */}
        <div className="bg-[#08080a]/50 border border-[#22222a]/60 p-4 sm:p-5 rounded-2xl flex flex-col space-y-3.5 w-full">
          <div className="flex justify-between items-center w-full">
            <span className="flex items-center space-x-2 text-gray-300 text-xs font-bold uppercase tracking-wider">
              <svg className="w-5 h-5 text-green-500 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.739-1.446L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.968C16.528 2.012 14.07 1 11.993 1c-5.441 0-9.866 4.372-9.87 9.802 0 1.714.47 3.387 1.357 4.881l-.988 3.606 3.753-.972-.188-.11zM17.88 14.54c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.51-.16-.73.16-.22.31-.84 1.04-1.03 1.25-.19.22-.39.24-.71.08-3.08-1.51-4.73-2.73-5.63-4.29-.24-.41-.02-.63.18-.83.18-.18.4-.47.6-.71.2-.24.27-.41.41-.69.14-.27.07-.51-.03-.71-.1-.2-.84-2.03-1.15-2.78-.3-.73-.61-.63-.84-.64-.21-.01-.46-.01-.71-.01-.25 0-.66.09-.99.47-.35.38-1.32 1.29-1.32 3.15s1.35 3.65 1.54 3.91c.19.26 2.65 4.05 6.43 5.69.9.39 1.6.62 2.14.79.9.29 1.72.25 2.37.15.72-.11 1.89-.77 2.16-1.48.27-.71.27-1.32.19-1.45-.08-.13-.3-.21-.62-.37z"/>
              </svg>
              <span>WhatsApp Contact</span>
            </span>
            
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('whatsappActive')}
              className={`w-12 h-6 rounded-full transition-colors relative duration-300 ease-in-out cursor-pointer outline-none focus:outline-none flex-shrink-0 ${
                formData.whatsappActive ? 'bg-green-600' : 'bg-[#22222a]'
              } ${isLocked ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-[2px] transition-transform duration-300 ease-in-out shadow-[0_2px_5px_rgba(0,0,0,0.2)] ${
                formData.whatsappActive ? 'left-[26px]' : 'left-[2px]'
              }`} />
            </button>
          </div>
          <input
            type="text"
            name="whatsappNumber"
            readOnly={isLocked || !formData.whatsappActive}
            value={formData.whatsappNumber}
            onChange={handleChange}
            placeholder="e.g. 8801768931711"
            className={inputStyle}
          />
        </div>

        {/* Discord */}
        <div className="bg-[#08080a]/50 border border-[#22222a]/60 p-4 sm:p-5 rounded-2xl flex flex-col space-y-3.5 w-full">
          <div className="flex justify-between items-center w-full">
            <span className="flex items-center space-x-2 text-gray-300 text-xs font-bold uppercase tracking-wider">
              <svg className="w-5 h-5 text-indigo-500 fill-current" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.094 13.094 0 0 1-1.873-.894.077.077 0 0 1-.008-.128c.126-.093.252-.19.372-.287a.075.075 0 0 1 .077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.073 0 0 1 .078.009c.12.099.246.197.373.289a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.955 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z"/>
              </svg>
              <span>Discord Invite</span>
            </span>
            
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('discordActive')}
              className={`w-12 h-6 rounded-full transition-colors relative duration-300 ease-in-out cursor-pointer outline-none focus:outline-none flex-shrink-0 ${
                formData.discordActive ? 'bg-green-600' : 'bg-[#22222a]'
              } ${isLocked ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-[2px] transition-transform duration-300 ease-in-out shadow-[0_2px_5px_rgba(0,0,0,0.2)] ${
                formData.discordActive ? 'left-[26px]' : 'left-[2px]'
              }`} />
            </button>
          </div>
          <input
            type="url"
            name="discordLink"
            readOnly={isLocked || !formData.discordActive}
            value={formData.discordLink}
            onChange={handleChange}
            placeholder="https://discord.gg/razincraft"
            className={inputStyle}
          />
        </div>

        {/* Facebook */}
        <div className="bg-[#08080a]/50 border border-[#22222a]/60 p-4 sm:p-5 rounded-2xl flex flex-col space-y-3.5 w-full">
          <div className="flex justify-between items-center w-full">
            <span className="flex items-center space-x-2 text-gray-300 text-xs font-bold uppercase tracking-wider">
              <svg className="w-5 h-5 text-blue-600 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              <span>Facebook Page</span>
            </span>
            
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('facebookActive')}
              className={`w-12 h-6 rounded-full transition-colors relative duration-300 ease-in-out cursor-pointer outline-none focus:outline-none flex-shrink-0 ${
                formData.facebookActive ? 'bg-green-600' : 'bg-[#22222a]'
              } ${isLocked ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-[2px] transition-transform duration-300 ease-in-out shadow-[0_2px_5px_rgba(0,0,0,0.2)] ${
                formData.facebookActive ? 'left-[26px]' : 'left-[2px]'
              }`} />
            </button>
          </div>
          <input
            type="url"
            name="facebookLink"
            readOnly={isLocked || !formData.facebookActive}
            value={formData.facebookLink}
            onChange={handleChange}
            placeholder="https://facebook.com/razincraft"
            className={inputStyle}
          />
        </div>

        {/* TikTok */}
        <div className="bg-[#08080a]/50 border border-[#22222a]/60 p-4 sm:p-5 rounded-2xl flex flex-col space-y-3.5 w-full">
          <div className="flex justify-between items-center w-full">
            <span className="flex items-center space-x-2 text-gray-300 text-xs font-bold uppercase tracking-wider">
              <svg className="w-5 h-5 text-pink-500 fill-current" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.59 4.18.94 1.09 2.27 1.8 3.71 1.99.01 1.3-.01 2.6.01 3.91-1.72-.01-3.35-.74-4.53-2.02-.01 1.64.01 3.27-.01 4.91-.07 4.62-4 8.35-8.62 8.04-3.79-.19-7.05-3.32-7.06-7.14C1.49 9.87 5.16 6.1 9.24 6.77c.72.1 1.41.36 2.01.76.01 1.4-.01 2.8.01 4.2-.6-.32-1.27-.47-1.95-.42-2.1.18-3.66 2.08-3.41 4.18.23 1.84 1.86 3.19 3.71 3.03 1.94-.09 3.39-1.81 3.23-3.73-.01-5.18-.01-10.36-.01-15.54z"/>
              </svg>
              <span>TikTok Profile</span>
            </span>
            
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('tiktokActive')}
              className={`w-12 h-6 rounded-full transition-colors relative duration-300 ease-in-out cursor-pointer outline-none focus:outline-none flex-shrink-0 ${
                formData.tiktokActive ? 'bg-green-600' : 'bg-[#22222a]'
              } ${isLocked ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-[2px] transition-transform duration-300 ease-in-out shadow-[0_2px_5px_rgba(0,0,0,0.2)] ${
                formData.tiktokActive ? 'left-[26px]' : 'left-[2px]'
              }`} />
            </button>
          </div>
          <input
            type="url"
            name="tiktokLink"
            readOnly={isLocked || !formData.tiktokActive}
            value={formData.tiktokLink}
            onChange={handleChange}
            placeholder="https://tiktok.com/@razincraft"
            className={inputStyle}
          />
        </div>

        {/* Instagram */}
        <div className="bg-[#08080a]/50 border border-[#22222a]/60 p-4 sm:p-5 rounded-2xl flex flex-col space-y-3.5 w-full">
          <div className="flex justify-between items-center w-full">
            <span className="flex items-center space-x-2 text-gray-300 text-xs font-bold uppercase tracking-wider">
              <svg className="w-5 h-5 text-pink-400 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
              <span>Instagram Profile</span>
            </span>
            
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('instagramActive')}
              className={`w-12 h-6 rounded-full transition-colors relative duration-300 ease-in-out cursor-pointer outline-none focus:outline-none flex-shrink-0 ${
                formData.instagramActive ? 'bg-green-600' : 'bg-[#22222a]'
              } ${isLocked ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-[2px] transition-transform duration-300 ease-in-out shadow-[0_2px_5px_rgba(0,0,0,0.2)] ${
                formData.instagramActive ? 'left-[26px]' : 'left-[2px]'
              }`} />
            </button>
          </div>
          <input
            type="url"
            name="instagramLink"
            readOnly={isLocked || !formData.instagramActive}
            value={formData.instagramLink}
            onChange={handleChange}
            placeholder="https://instagram.com/razincraft"
            className={inputStyle}
          />
        </div>

        {/* Twitter / X */}
        <div className="bg-[#08080a]/50 border border-[#22222a]/60 p-4 sm:p-5 rounded-2xl flex flex-col space-y-3.5 w-full">
          <div className="flex justify-between items-center w-full">
            <span className="flex items-center space-x-2 text-gray-300 text-xs font-bold uppercase tracking-wider">
              <svg className="w-5 h-5 text-gray-200 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span>Twitter / X Profile</span>
            </span>
            
            <button
              type="button"
              disabled={isLocked}
              onClick={() => handleToggle('twitterActive')}
              className={`w-12 h-6 rounded-full transition-colors relative duration-300 ease-in-out cursor-pointer outline-none focus:outline-none flex-shrink-0 ${
                formData.twitterActive ? 'bg-green-600' : 'bg-[#22222a]'
              } ${isLocked ? 'opacity-40 cursor-not-allowed' : ''}`}
            >
              <span className={`w-5 h-5 bg-white rounded-full absolute top-[2px] transition-transform duration-300 ease-in-out shadow-[0_2px_5px_rgba(0,0,0,0.2)] ${
                formData.twitterActive ? 'left-[26px]' : 'left-[2px]'
              }`} />
            </button>
          </div>
          <input
            type="url"
            name="twitterLink"
            readOnly={isLocked || !formData.twitterActive}
            value={formData.twitterLink}
            onChange={handleChange}
            placeholder="https://twitter.com/razincraft"
            className={inputStyle}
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
