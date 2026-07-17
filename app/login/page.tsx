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
    const unsubscribe = onAuthStateChanged(auth, (user) => {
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#050508] px-4 relative overflow-hidden">
      {/* 1. Moving Aurora Tech Grids */}
      <div className="absolute inset-0 tech-grid opacity-60 z-0"></div>

      {/* 2. High-Level Premium Animated Glow Spheres */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#ff003c] opacity-[0.07] blur-[150px] animate-float-1 z-0"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#ff003c] opacity-[0.05] blur-[180px] animate-float-2 z-0"></div>

      {/* 3. Futuristic Scanline Overlay effect */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,6px_100%] z-10 opacity-20"></div>

      {/* Login Card */}
      <div className="relative z-20 transition-all duration-700 animate-fade-in">
        <LoginForm />
      </div>
    </div>
  );
}
