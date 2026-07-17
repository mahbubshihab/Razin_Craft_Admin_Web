'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebaseClient';
import { onAuthStateChanged } from 'firebase/auth';
import LoginForm from '../../features/auth/components/LoginForm';

export default function LoginPage() {
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    // Check if already logged in
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      // Check if user is whitelisted
      if (user && user.email === 'razincraft142@gmail.com') {
        router.push('/dashboard/');
      } else {
        setIsCheckingAuth(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0d0d0f]">
        <div className="text-center space-y-4">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#ff003c] border-t-transparent mx-auto"></div>
          <p className="text-gray-400 text-sm font-semibold tracking-wider animate-pulse uppercase">
            Checking session...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050507] px-4 relative overflow-hidden">
      {/* Background Decorative Neon Glows */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#ff003c] opacity-10 blur-[130px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-96 w-96 rounded-full bg-[#ff003c] opacity-5 blur-[150px]"></div>

      {/* Renders our newly styled premium login form */}
      <LoginForm />
    </div>
  );
}
