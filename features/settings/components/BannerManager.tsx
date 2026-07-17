'use client';

import React, { useState, useRef, useEffect } from 'react';
import { SiteSettings } from '../types';
import { uploadFileWithProgress } from '../../../lib/supabaseClient';
import { ConfirmModal } from '../../../components';

interface BannerManagerProps {
  settings: SiteSettings | null;
  onSave: (updatedSettings: SiteSettings) => Promise<void>;
  submitting: boolean;
}

export const BannerManager: React.FC<BannerManagerProps> = ({
  settings,
  onSave,
  submitting,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [bannerToDelete, setBannerToDelete] = useState<string | null>(null);
  const [localUploading, setLocalUploading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync state when settings are loaded/refreshed
  useEffect(() => {
    setSelectedFile(null);
    setError(null);
    setUploadProgress(0);
    setIsUploading(false);
    setPreviewUrl(null);
  }, [settings]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('অনুগ্রহ করে একটি ইমেজ ফাইল নির্বাচন করুন।');
      return;
    }

    setSelectedFile(file);
    setError(null);

    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);
  };

  const handleSave = async () => {
    // Instantiate template if settings is not initialized yet in database
    const currentSettings: SiteSettings = settings || {
      siteTitle: 'RazinCraft',
      aboutText: 'Your ultimate destination for Minecraft challenges, gameplay, official digital store items, and community giveaways!',
      contactEmail: '',
      privacyPolicy: '',
      termsConditions: '',
      bannerUrl: '',
      bannerUrls: [],
      whatsappNumber: '',
      whatsappActive: false,
      discordLink: '',
      discordActive: false,
      youtubeChannelUrl: '',
      youtubeActive: false,
      facebookLink: '',
      facebookActive: false,
      tiktokLink: '',
      tiktokActive: false,
      instagramLink: '',
      instagramActive: false,
      twitterLink: '',
      twitterActive: false,
    };

    if (!selectedFile && !previewUrl) {
      setError('অনুগ্রহ করে একটি ইমেজ নির্বাচন করুন।');
      return;
    }

    setError(null);
    setLocalUploading(true);
    setUploadProgress(0);

    try {
      let finalUrl = previewUrl || '';

      if (selectedFile) {
        setIsUploading(true);
        const publicUrl = await uploadFileWithProgress(
          selectedFile, 
          'razincraft', 
          'banners', 
          (percent) => setUploadProgress(percent)
        );
        setIsUploading(false);

        if (publicUrl) {
          finalUrl = publicUrl;
        } else {
          setError('ইমেজ আপলোড করতে ব্যর্থ হয়েছে। অনুগ্রহ করে নিশ্চিত করুন যে Supabase এ "razincraft" বাকেটটি কনফিগার করা আছে।');
          setLocalUploading(false);
          return;
        }
      }

      // Append new URL to bannerUrls array
      const existingUrls = currentSettings.bannerUrls || [];
      const updatedUrls = [...existingUrls, finalUrl];

      await onSave({
        ...currentSettings,
        bannerUrl: finalUrl, // Update fallback bannerUrl as the latest uploaded one
        bannerUrls: updatedUrls,
      });

      setSuccessMsg('নতুন ব্যানার সফলভাবে যুক্ত করা হয়েছে!');
      setSelectedFile(null);
      setUploadProgress(0);
      setPreviewUrl(null);
      setIsModalOpen(false); // Close modal on success
      
      // Auto-hide success message after 4 seconds
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: any) {
      console.error('Settings save error:', err);
      setError(`Firestore-এ ব্যানার সেটিংস সেভ করতে সমস্যা হয়েছে: ${err.message || 'কানেকশন চেক করুন'}`);
    } finally {
      setLocalUploading(false);
      setIsUploading(false);
    }
  };

  const triggerDeleteBanner = (url: string) => {
    setBannerToDelete(url);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!settings || !bannerToDelete) return;

    setIsDeleteModalOpen(false);
    setLocalUploading(true);
    try {
      const existingUrls = settings.bannerUrls || [];
      const updatedUrls = existingUrls.filter(u => u !== bannerToDelete);
      
      // If deleted banner was the fallback, set another active banner as fallback, if any
      const newFallback = settings.bannerUrl === bannerToDelete ? (updatedUrls[0] || '') : settings.bannerUrl;

      await onSave({
        ...settings,
        bannerUrl: newFallback,
        bannerUrls: updatedUrls,
      });

      setSuccessMsg('ব্যানারটি সফলভাবে মুছে ফেলা হয়েছে!');
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: any) {
      console.error('Error deleting banner:', err);
      setError(`ব্যানার ডিলিট করতে সমস্যা হয়েছে: ${err.message || ''}`);
    } finally {
      setLocalUploading(false);
      setBannerToDelete(null);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const clearPreview = () => {
    if (previewUrl && previewUrl.startsWith('blob:')) {
      try {
        URL.revokeObjectURL(previewUrl);
      } catch (err) {
        console.error('Error revoking object URL:', err);
      }
    }
    setPreviewUrl(null);
    setSelectedFile(null);
    setUploadProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    clearPreview();
    setError(null);
  };

  const isWorking = submitting || localUploading || isUploading;
  const activeBanners = settings?.bannerUrls || (settings?.bannerUrl ? [settings.bannerUrl] : []);

  return (
    <div className="bg-[#121216] border border-[#22222a] p-6 sm:p-8 rounded-2xl w-full max-w-3xl mx-auto space-y-6">
      {/* Tab Header Row featuring just the Add Banner button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#22222a] pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-white font-heading">Hero Banner Settings</h2>
          <p className="text-gray-400 text-xs mt-1 font-sans">
            Manage the user-website main hero slider banners. Add multiple banners.
          </p>
        </div>
        <div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full sm:w-auto bg-[#ff003c] hover:bg-[#cc0030] text-white px-6 py-3 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all duration-300 shadow-[0_0_15px_rgba(255,0,60,0.2)] cursor-pointer"
          >
            Add Banner
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-500 px-4 py-3 rounded-lg text-xs font-semibold text-center font-sans animate-fade-in">
          {error}
        </div>
      )}

      {successMsg && (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg text-xs font-semibold text-center font-sans animate-fade-in">
          {successMsg}
        </div>
      )}

      {/* Render banner previews list */}
      {activeBanners.length > 0 ? (
        <div className="space-y-4">
          <span className="text-[10px] text-gray-500 font-sans font-bold uppercase tracking-wider block border-b border-[#22222a]/30 pb-2">
            Active Hero Banners ({activeBanners.length})
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {activeBanners.map((url, idx) => (
              <div key={url + idx} className="bg-[#0a0a0d] border border-[#22222a] rounded-xl overflow-hidden shadow-lg space-y-3 group flex flex-col justify-between">
                <div className="relative aspect-video w-full bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={url} 
                    alt={`Hero Banner ${idx + 1}`} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/75 border border-[#22222a] text-[10px] font-bold text-gray-300 rounded font-sans">
                    #{idx + 1}
                  </div>
                </div>
                <div className="px-4 pb-4 flex items-center justify-between">
                  <span className="text-[10px] text-gray-500 font-sans font-semibold truncate max-w-[150px]">{url}</span>
                  <button
                    onClick={() => triggerDeleteBanner(url)}
                    disabled={isWorking}
                    className="text-red-500 hover:text-red-400 text-xs font-bold uppercase cursor-pointer disabled:opacity-50"
                  >
                    Delete Banner
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-6 text-gray-500 text-xs font-sans">
          No hero banners configured yet. Click the &quot;Add Banner&quot; button above to upload banner images.
        </div>
      )}

      {/* Upload/Edit Banner Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#121216] border border-[#22222a] w-full max-w-2xl rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6 flex flex-col max-h-[95vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex justify-between items-center border-b border-[#22222a] pb-4">
              <h3 className="text-lg font-extrabold text-white font-heading">
                Add New Hero Banner
              </h3>
              <button 
                onClick={closeModal} 
                className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                disabled={isWorking}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-500 px-4 py-3 rounded-lg text-xs font-semibold text-center font-sans">
                {error}
              </div>
            )}

            {/* Selector/Preview Section */}
            <div className="space-y-4">
              <label className="text-gray-400 text-xs font-bold uppercase tracking-wider block font-sans">
                Banner Image Preview
              </label>

              <div 
                onClick={isWorking ? undefined : triggerFileInput}
                className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#0a0a0d] border-2 border-dashed border-[#22222a] hover:border-[#ff003c]/50 transition-colors duration-300 flex flex-col items-center justify-center cursor-pointer group"
              >
                {previewUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={previewUrl} 
                      alt="Banner Preview" 
                      className="w-full h-full object-cover group-hover:opacity-90 transition-opacity duration-300"
                    />
                    {!isWorking && (
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                        <span className="text-white text-xs font-bold uppercase tracking-wider">Change Image</span>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center p-6 space-y-3">
                    <div className="w-12 h-12 rounded-full bg-[#ff003c]/10 flex items-center justify-center mx-auto text-[#ff003c]">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-200 text-sm font-bold font-heading">Select Banner Image</p>
                      <p className="text-gray-500 text-xs mt-1 font-sans">Drag and drop or click to browse</p>
                    </div>
                    <p className="text-gray-600 text-[10px] font-semibold uppercase tracking-wider font-sans">Recommended 1920x1080 (16:9)</p>
                  </div>
                )}
              </div>

              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
                disabled={isWorking}
              />
            </div>

            {/* Progress Bar inside Modal */}
            {isUploading && (
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-extrabold uppercase tracking-wider font-sans">
                  <span>Uploading to Supabase...</span>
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

            {/* Modal Actions */}
            <div className="flex justify-end items-center pt-4 border-t border-[#22222a]">
              {previewUrl && !isWorking && (
                <button
                  type="button"
                  onClick={clearPreview}
                  className="text-gray-500 hover:text-gray-300 text-xs font-bold uppercase transition-colors cursor-pointer mr-4"
                >
                  Clear Preview
                </button>
              )}
              <div className="flex-grow"></div>
              <button
                type="button"
                onClick={closeModal}
                disabled={isWorking}
                className="bg-[#22222a] hover:bg-gray-800 text-gray-300 font-semibold px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer mr-2"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={isWorking || !previewUrl}
                className="bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-6 py-2.5 rounded-lg text-xs uppercase tracking-wider transition-all duration-300 disabled:opacity-30 shadow-[0_0_15px_rgba(255,0,60,0.2)] cursor-pointer"
              >
                {submitting ? 'Saving...' : isUploading ? 'Uploading...' : 'Save Banner'}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Confirm Banner Deletion"
        message="আপনি কি নিশ্চিত যে আপনি এই ব্যানারটি মুছে ফেলতে চান?"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsDeleteModalOpen(false)}
      />
    </div>
  );
};

export default BannerManager;
