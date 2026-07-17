'use client';

import React, { useState } from 'react';
import { useSettingsAdmin } from '../../../features/settings/hooks/useSettingsAdmin';
import { SettingsForm, BannerManager } from '../../../features/settings/components';
import { LoadingSpinner } from '../../../components';

export default function AdminSettingsPage() {
  const { settings, loading, submitting, error, success, saveSettings } = useSettingsAdmin();
  const [activeTab, setActiveTab] = useState<'banner' | 'config'>('banner');

  return (
    <div className="space-y-8">
      {/* Settings status messages (Title header moved to global AppBar) */}
      {success && (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg text-sm font-semibold max-w-3xl mx-auto text-center">
          Success! Site settings have been successfully updated and saved.
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-500 px-4 py-3 rounded-lg text-sm font-semibold max-w-3xl mx-auto text-center">
          {error}
        </div>
      )}

      {/* Tabs Header */}
      <div className="flex border-b border-[#22222a] max-w-3xl mx-auto">
        <button
          onClick={() => setActiveTab('banner')}
          className={`flex-1 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-colors duration-300 border-b-2 text-center cursor-pointer ${
            activeTab === 'banner'
              ? 'border-[#ff003c] text-[#ff003c] bg-[#ff003c]/5'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          }`}
        >
          🖼️ Banner Settings
        </button>
        <button
          onClick={() => setActiveTab('config')}
          className={`flex-1 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-colors duration-300 border-b-2 text-center cursor-pointer ${
            activeTab === 'config'
              ? 'border-[#ff003c] text-[#ff003c] bg-[#ff003c]/5'
              : 'border-transparent text-gray-400 hover:text-gray-200'
          }`}
        >
          ⚙️ Site Configuration
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="pt-2">
          {activeTab === 'banner' ? (
            <BannerManager
              settings={settings}
              onSave={saveSettings}
              submitting={submitting}
            />
          ) : (
            <SettingsForm
              initialData={settings}
              onSubmit={saveSettings}
              submitting={submitting}
            />
          )}
        </div>
      )}
    </div>
  );
}

