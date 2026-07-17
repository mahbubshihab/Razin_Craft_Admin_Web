'use client';

import React from 'react';
import { useAuth } from '../hooks/useAuth';

export const LoginForm: React.FC = () => {
  const { signIn, submitting, error } = useAuth();

  const handleGoogleLogin = () => {
    signIn();
  };

  return (
    <div className="bg-[#121216] border border-[#22222a] p-8 rounded-2xl w-full max-w-md shadow-2xl space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white">RAZINCRAFT</h2>
        <p className="text-gray-400 text-xs tracking-wider uppercase font-semibold">এডমিন প্যানেল কন্ট্রোল</p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-500 px-4 py-2.5 rounded-lg text-xs text-center font-bold">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <p className="text-gray-400 text-xs text-center leading-relaxed">
          সুরক্ষিত ড্যাশবোর্ডে অ্যাক্সেস পেতে গুগল লগইন করুন। শুধুমাত্র রেজিস্টার্ড এডমিন ইমেইল (<span className="text-[#ff003c]">razincraft142@gmail.com</span>) লগইন করতে পারবে।
        </p>

        <button
          onClick={handleGoogleLogin}
          disabled={submitting}
          className="w-full flex items-center justify-center space-x-3 bg-white hover:bg-gray-100 text-gray-900 py-3 rounded-lg font-bold text-sm tracking-wider uppercase transition-all duration-300 disabled:opacity-50 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
        >
          {/* Google Icon SVG */}
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>{submitting ? 'ভেরিফাই করা হচ্ছে...' : 'Sign In with Google'}</span>
        </button>
      </div>
    </div>
  );
};
export default LoginForm;
