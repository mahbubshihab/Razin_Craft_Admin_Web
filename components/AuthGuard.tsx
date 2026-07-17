'use client';

import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../lib/firebaseClient';
import { useRouter } from 'next/navigation';
import LoadingSpinner from './LoadingSpinner';

export const AuthGuard = ({ children }: { children: React.ReactNode }) => {
  const [loading, setLoading] = useState(true);
  const [authed, setAuthed] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Double check email whitelist in router guard
        if (user.email === 'razincraft142@gmail.com') {
          setAuthed(true);
        } else {
          // Force signout other users
          await signOut(auth);
          setAuthed(false);
          router.replace('/');
        }
      } else {
        router.replace('/');
      }
      setLoading(false);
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

  if (!authed) return null;
  return <>{children}</>;
};

export default AuthGuard;
