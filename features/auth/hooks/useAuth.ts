import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginAdmin } from '../services/authService';
import { LoginCredentials } from '../types';

export const useAuth = () => {
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const login = async (credentials: LoginCredentials) => {
    setSubmitting(true);
    setError(null);
    try {
      const success = await loginAdmin(credentials);
      if (success) {
        router.push('/dashboard/');
      } else {
        setError('ভুল ইমেইল অথবা পাসওয়ার্ড! আবার চেষ্টা করুন।');
      }
    } catch (err) {
      setError('লগইন করতে সমস্যা হয়েছে। নেটওয়ার্ক চেক করুন।');
    } finally {
      setSubmitting(false);
    }
  };

  return { login, submitting, error };
};
