import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginWithGoogle } from '../services/authService';

export const useAuth = () => {
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const signIn = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await loginWithGoogle();
      if (res.success) {
        router.push('/dashboard/');
      } else {
        setError(res.error || 'লগইন করতে সমস্যা হয়েছে।');
      }
    } catch (err) {
      setError('লগইন করতে সমস্যা হয়েছে। নেটওয়ার্ক চেক করুন।');
    } finally {
      setSubmitting(false);
    }
  };

  return { signIn, submitting, error };
};
