'use client';

import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '../../lib/firebaseClient';
import AuthGuard from '../../components/AuthGuard';
import AdminSidebar from '../../components/AdminSidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  // Get active short title based on path
  const getPageTitle = () => {
    if (pathname.includes('/videos')) return 'Videos';
    if (pathname.includes('/products')) return 'Store';
    if (pathname.includes('/registrations')) return 'Registrations';
    if (pathname.includes('/winners')) return 'Winners';
    if (pathname.includes('/settings')) return 'Settings';
    return 'Console';
  };

  const handleLogout = async () => {
    try {
      if (confirm('Are you sure you want to log out?')) {
        await signOut(auth);
        router.replace('/');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <AuthGuard>
      <div className="flex flex-col md:flex-row min-h-screen bg-[#0d0d0f]">
        {/* Sidebar (Desktop) or Bottom Nav (Mobile) */}
        <AdminSidebar />

        {/* Main Content & Top AppBar Wrapper */}
        <div className="flex-grow flex flex-col max-h-screen overflow-hidden">
          
          {/* UNIVERSAL STICKY TOP APPBAR (Added flex-shrink-0 to guarantee consistent height) */}
          <header className="h-20 flex-shrink-0 border-b border-[#22222a] bg-[#111115]/95 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 md:px-10 sticky top-0 z-40">
            
            {/* Dynamic Universal Short Page Title */}
            <div className="flex items-center space-x-2.5">
              <span className="h-2 w-2 rounded-full bg-[#ff003c] shadow-[0_0_10px_#ff003c]"></span>
              <span className="font-black text-lg sm:text-xl tracking-wider text-white uppercase">
                {getPageTitle()}
              </span>
            </div>

            {/* Logout Button inside AppBar */}
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1.5 bg-[#ff003c]/10 hover:bg-[#ff003c] text-[#ff003c] hover:text-white border border-[#ff003c]/25 hover:border-transparent px-3 py-2 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="hidden sm:inline">Log Out</span>
            </button>
          </header>

          {/* Page Content viewport - Padding optimized for full width fit on mobile */}
          <main className="flex-grow p-3 sm:p-6 md:p-10 pb-24 md:pb-10 overflow-y-auto">
            <div className="max-w-7xl mx-auto space-y-6 sm:space-y-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
