'use client';

import React from 'react';
import { useSettingsAdmin } from '../../../features/settings/hooks/useSettingsAdmin';
import { SettingsForm } from '../../../features/settings/components';
import { LoadingSpinner } from '../../../components';

export default function AdminSettingsPage() {
  const { settings, loading, submitting, error, success, saveSettings } = useSettingsAdmin();

  return (
    <div className="space-y-8">
      {/* Settings status messages (Title header moved to global AppBar) */}
      {success && (
        <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg text-sm font-semibold max-w-4xl text-center">
          Success! Site settings have been successfully updated and saved.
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
