'use client';

import React from 'react';
import { useSettingsAdmin } from '../../../features/settings/hooks/useSettingsAdmin';
import { SettingsForm } from '../../../features/settings/components';
import { LoadingSpinner } from '../../../components';

export default function AdminSettingsPage() {
  const { settings, loading, submitting, error, success, saveSettings } = useSettingsAdmin();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">⚙ সাইট সেটিংস কনফিগারেশন</h1>
        <p className="text-gray-400 text-sm mt-1">ইউজার সাইটের শিরোনাম, ডেসক্রিপশন, প্রাইভেসি পলিসি এবং সোশ্যাল মিডিয়া লিংক পরিবর্তন করুন।</p>
      </div>

      {success && (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg text-sm font-semibold max-w-4xl text-center">
          অভিনন্দন! সাইট সেটিংস সফলভাবে আপডেট ও সংরক্ষিত হয়েছে।
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-500 px-4 py-3 rounded-lg text-sm font-semibold max-w-4xl text-center">
          {error}
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="pt-2">
          <SettingsForm
            initialData={settings}
            onSubmit={saveSettings}
            submitting={submitting}
          />
        </div>
      )}
    </div>
  );
}
