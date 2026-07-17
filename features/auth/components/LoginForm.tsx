'use client';

import React from 'react';
import { useAuth } from '../hooks/useAuth';

export const LoginForm: React.FC = () => {
  const { signIn, submitting, error } = useAuth();

  const handleGoogleLogin = () => {
    signIn();
  };

  return (
    <div className="relative p-[1.5px] rounded-3xl overflow-hidden w-full max-w-md shadow-[0_0_50px_rgba(255,0,60,0.15)] group">
      {/* 1. The rotating laser border light strip */}
      <div className="absolute inset-[-1000%] animate-spin-slow bg-[conic-gradient(from_90deg_at_50%_50%,#ff003c_0%,#a855f7_25%,transparent_50%,transparent_100%)] z-0" />

      {/* 2. The inner glassmorphic card container */}
      <div className="relative z-10 w-full bg-[#0a0a0f]/90 backdrop-blur-3xl rounded-[23px] p-8 md:p-10 space-y-8 flex flex-col justify-between">
        
        {/* Dynamic diagonal shine effect */}
        <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/5 opacity-40 group-hover:animate-shimmer" />

        {/* Header section with gaming logo design */}
        <div className="text-center space-y-3 relative z-10">
          <div className="inline-block px-3 py-1 bg-[#ff003c]/15 text-[#ff003c] border border-[#ff003c]/30 rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse">
            Terminal Access
          </div>
          
          <div className="flex justify-center mb-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/logo.png" 
              alt="RazinCraft Logo" 
              className="w-16 h-16 rounded-full border border-[#ff003c]/30 shadow-[0_0_15px_rgba(255,0,60,0.4)] object-cover"
            />
          </div>
          
          <h2 className="text-4xl font-black text-white tracking-widest uppercase">
            RAZIN<span className="text-[#ff003c] glow-text-primary">CRAFT</span>
          </h2>
          
          <div className="flex justify-center items-center space-x-2">
            <span className="h-[2px] w-8 bg-gradient-to-r from-transparent to-[#ff003c]"></span>
            <p className="text-gray-400 text-xs tracking-widest uppercase font-black">
              Management Portal
            </p>
            <span className="h-[2px] w-8 bg-gradient-to-l from-transparent to-[#ff003c]"></span>
          </div>
        </div>

        {error && (
          <div className="bg-[#ff003c]/10 border border-[#ff003c]/30 text-[#ff003c] px-4 py-3.5 rounded-xl text-xs text-center font-bold relative z-10 animate-shake">
            {error}
          </div>
        )}

        {/* Warning/Guide message */}
        <div className="space-y-6 relative z-10">
          <p className="text-gray-400 text-xs text-center leading-relaxed font-semibold">
            Access to this workstation is restricted. Please authenticate using authorized administrator credentials to launch the control dashboard.
          </p>

          {/* Premium Dark Glass Google Sign-in button (No solid white block) */}
          <button
            onClick={handleGoogleLogin}
            disabled={submitting}
            className="w-full flex items-center justify-center space-x-3 bg-black/40 hover:bg-[#ff003c]/10 text-white border border-[#22222a] hover:border-[#ff003c] py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 disabled:opacity-50 shadow-[0_0_15px_rgba(0,0,0,0.3)] hover:shadow-[0_0_25px_rgba(255,0,60,0.25)] cursor-pointer"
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
            <span className="font-extrabold tracking-widest">{submitting ? 'Authenticating...' : 'Sign In with Google'}</span>
          </button>
        </div>

        {/* Small subtle tech details */}
        <div className="pt-2 text-center relative z-10 flex justify-center items-center space-x-1.5 text-[9px] text-[#55556a] font-bold tracking-widest uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping"></span>
          <span>Secure Connection Established</span>
        </div>

      </div>
    </div>
  );
};
export default LoginForm;
