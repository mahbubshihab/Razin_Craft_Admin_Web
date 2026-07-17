import { useState, useEffect } from 'react';
import { SiteSettings } from '../types';
import { getSiteSettings, updateSiteSettings } from '../services/settingsAdminService';

export const useSettingsAdmin = () => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const fetchSettings = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSiteSettings();
      setSettings(data);
    } catch (err) {
      setError('সাইট সেটিংস লোড করতে সমস্যা হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const saveSettings = async (updatedData: SiteSettings) => {
    setSubmitting(true);
    setSuccess(false);
    setError(null);
    try {
      const result = await updateSiteSettings(updatedData);
      if (result) {
        setSettings(updatedData);
        setSuccess(true);
      } else {
        setError('সেটিংস আপডেট করতে ব্যর্থ হয়েছে।');
      }
    } catch (err) {
      setError('সেটিংস আপডেট করতে সমস্যা হয়েছে।');
    } finally {
      setSubmitting(false);
    }
  };

  return { settings, loading, submitting, error, success, saveSettings, refresh: fetchSettings };
};
