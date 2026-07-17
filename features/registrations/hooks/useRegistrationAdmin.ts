import { useState, useEffect } from 'react';
import { Registration } from '../types';
import { getRegistrations, deleteRegistration } from '../services/registrationAdminService';

export const useRegistrationAdmin = () => {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRegistrations = async () => {
    setLoading(true);
    try {
      const data = await getRegistrations();
      setRegistrations(data);
    } catch (err) {
      setError('রেজিস্ট্রেশন তালিকা লোড করতে ব্যর্থ হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const removeRegistration = async (id: string) => {
    const success = await deleteRegistration(id);
    if (success) await fetchRegistrations();
    return success;
  };

  return { registrations, loading, error, removeRegistration, refresh: fetchRegistrations };
};
