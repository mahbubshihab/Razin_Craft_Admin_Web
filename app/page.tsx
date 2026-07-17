'use client';

import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebaseClient';
import { useRouter } from 'next/navigation';
import LoginForm from '../features/auth/components/LoginForm';
import LoadingSpinner from '../components/LoadingSpinner';

export default function LoginPage() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.replace('/dashboard/');
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0d0d0f]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="flex h-screen items-center justify-center bg-[#0d0d0f] px-6">
      <LoginForm />
    </div>
  );
}
