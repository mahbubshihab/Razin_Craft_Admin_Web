'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { auth } from '@/lib/firebaseClient';
import { signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    // Check if already logged in
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push('/dashboard');
      } else if (localStorage.getItem('razincraft_demo_logged_in') === 'true') {
        router.push('/dashboard');
      } else {
        setIsCheckingAuth(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/dashboard');
    } catch (err: any) {
      console.error('Firebase Auth error:', err);
      // Fallback for Demo credentials in case Firebase Auth is not set up
      if (email === 'admin@razincraft.com' && password === 'admin123') {
        localStorage.setItem('razincraft_demo_logged_in', 'true');
        router.push('/dashboard');
      } else {
        let msg = 'Invalid credentials or connection error.';
        if (err.code === 'auth/invalid-credential') {
          msg = 'Invalid email or password.';
        } else if (err.code === 'auth/network-request-failed') {
          msg = 'Network error. Please check your internet connection.';
        }
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    localStorage.setItem('razincraft_demo_logged_in', 'true');
    router.push('/dashboard');
  };

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0d0d0f]">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#ff003c] border-t-transparent mx-auto"></div>
          <p className="mt-4 text-[#8888aa] text-sm">Checking authentication status...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0d0d0f] px-4">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-[#ff003c] opacity-5 blur-[120px]"></div>
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-80 w-80 rounded-full bg-[#ff003c] opacity-5 blur-[150px]"></div>

      <div className="w-full max-w-md rounded-2xl border border-[#22222a] bg-[#111115]/95 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Razin<span className="text-[#ff003c]">Craft</span>
          </h1>
          <p className="mt-2 text-sm text-[#8888aa]">Admin Portal Control Center</p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg border border-[#ff003c]/20 bg-[#ff003c]/10 p-3 text-sm text-[#ff003c]">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#8888aa] mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@razincraft.com"
              required
              className="w-full rounded-lg border border-[#22222a] bg-[#16161c] px-4 py-3 text-sm text-white placeholder-[#55556a] transition-colors focus:border-[#ff003c] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#8888aa] mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full rounded-lg border border-[#22222a] bg-[#16161c] px-4 py-3 text-sm text-white placeholder-[#55556a] transition-colors focus:border-[#ff003c] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="relative w-full overflow-hidden rounded-lg bg-[#ff003c] py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-[#cc0030] hover:shadow-[#ff003c]/20 focus:outline-none active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                Signing In...
              </span>
            ) : (
              'Sign In to Dashboard'
            )}
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#22222a]"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[#111115] px-3 text-[#55556a]">OR TEST WITH</span>
          </div>
        </div>

        <button
          onClick={handleDemoLogin}
          className="w-full rounded-lg border border-[#22222a] bg-[#16161c] py-3 text-sm font-semibold text-white hover:bg-[#22222a]/50 transition-colors focus:outline-none active:scale-[0.98]"
        >
          Quick Demo Bypass (Local Storage)
        </button>

        <p className="mt-6 text-center text-xs text-[#55556a]">
          Default demo login: <code className="text-[#8888aa]">admin@razincraft.com</code> / <code className="text-[#8888aa]">admin123</code>
        </p>
      </div>
    </div>
  );
}
