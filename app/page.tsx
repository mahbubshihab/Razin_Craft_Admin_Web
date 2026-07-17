'use client';

import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebaseClient';
import { useRouter } from 'next/navigation';
import LoginForm from '../features/auth/components/LoginForm';
import LoadingSpinner from '../components/LoadingSpinner';

export default function RootPage() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user && user.email === 'razincraft142@gmail.com') {
        router.replace('/dashboard/');
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050508]">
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#030305] px-4 relative overflow-hidden">
      {/* 1. Moving Cyber Tech Grid */}
      <div className="absolute inset-0 tech-grid opacity-80 z-0"></div>

      {/* 2. Color-shifting Glowing Spheres */}
      <div className="absolute top-[-15%] left-[-15%] w-[60vw] h-[60vw] rounded-full blur-[140px] animate-float-1 z-0"></div>
      <div className="absolute bottom-[-15%] right-[-15%] w-[60vw] h-[60vw] rounded-full blur-[160px] animate-float-2 z-0"></div>

      {/* 3. Cyber Overlay CRT Scanline Effect */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[size:100%_4px] z-10 opacity-30"></div>

      {/* Login Card wrapper */}
      <div className="relative z-20 transition-all duration-700 animate-fade-in">
        <LoginForm />
      </div>
    </div>
  );
}
