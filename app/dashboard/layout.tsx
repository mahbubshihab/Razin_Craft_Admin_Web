'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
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
          
          {/* STICKY TOP APPBAR */}
          <header className="h-16 border-b border-[#22222a] bg-[#111115]/80 backdrop-blur-md flex items-center justify-between px-6 md:px-8 sticky top-0 z-40">
            {/* Brand visible only on Mobile Header */}
            <div className="md:hidden">
              <span className="font-extrabold text-lg tracking-wider text-white">
                RAZIN<span className="text-[#ff003c]">CRAFT</span> <span className="text-[10px] text-gray-500 font-normal uppercase">Admin</span>
              </span>
            </div>
            
            {/* Desktop breadcrumb identifier */}
            <div className="hidden md:block text-xs font-semibold text-gray-500 uppercase tracking-widest">
              System Control Dashboard
            </div>

            {/* Logout Button inside AppBar */}
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-[#ff003c]/10 hover:bg-[#ff003c] text-[#ff003c] hover:text-white border border-[#ff003c]/25 hover:border-transparent px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="hidden sm:inline">Log Out</span>
            </button>
          </header>

          {/* Page Content viewport */}
          <main className="flex-grow p-6 md:p-8 pb-24 md:pb-8 overflow-y-auto">
            <div className="max-w-7xl mx-auto space-y-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
