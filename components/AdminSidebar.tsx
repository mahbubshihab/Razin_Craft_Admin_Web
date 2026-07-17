'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebaseClient';

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  // Menu items config (No Dashboard Link, starts with videos)
  const menuItems = [
    { 
      label: 'Videos', 
      path: '/dashboard/videos/',
      icon: (
        <svg className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )
    },
    { 
      label: 'Store Products', 
      path: '/dashboard/products/',
      icon: (
        <svg className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      )
    },
    { 
      label: 'Registrations', 
      path: '/dashboard/registrations/',
      icon: (
        <svg className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      )
    },
    { 
      label: 'Winners', 
      path: '/dashboard/winners/',
      icon: (
        <svg className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm-2 2h4M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8" />
        </svg>
      )
    },
    { 
      label: 'Settings', 
      path: '/dashboard/settings/',
      icon: (
        <svg className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
  ];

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
    <>
      {/* 1. DESKTOP VIEW SIDEBAR (Visible on md and larger) */}
      <aside className="hidden md:flex w-64 bg-[#111115] border-r border-[#22222a] flex-col justify-between min-h-screen text-gray-300">
        <div className="p-6 space-y-8">
          <div className="flex items-center space-x-2">
            <span className="font-extrabold text-xl tracking-wider text-white">
              RAZIN<span className="text-[#ff003c]">CRAFT</span> <span className="text-xs text-gray-500 font-normal">ADMIN</span>
            </span>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const isActive = pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center space-x-3 font-semibold py-3 px-4 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-[#ff003c] text-white shadow-[0_0_15px_rgba(255,0,60,0.2)]'
                      : 'hover:bg-[#16161c] hover:text-white'
                  }`}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-6 border-t border-[#22222a]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center space-x-2 bg-[#1c1c24] hover:bg-[#ff003c] hover:text-white border border-[#2d2d3d] hover:border-transparent text-gray-300 py-3 rounded-xl font-bold text-sm tracking-wider uppercase transition-all duration-300 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* 2. MOBILE VIEW BOTTOM NAV (Visible on small screens, fixed to bottom, icons only) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#111115] border-t border-[#22222a] flex items-center justify-around z-50 px-4 py-2 text-gray-400">
        {menuItems.map((item) => {
          const isActive = pathname.startsWith(item.path);
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`p-2 rounded-xl transition-all duration-300 flex items-center justify-center ${
                isActive
                  ? 'bg-[#ff003c]/20 text-[#ff003c] shadow-[0_0_15px_rgba(255,0,60,0.1)] border border-[#ff003c]/30'
                  : 'hover:bg-[#16161c] hover:text-white'
              }`}
            >
              {item.icon}
            </Link>
          );
        })}
        <button
          onClick={handleLogout}
          className="p-2 rounded-xl text-gray-400 hover:bg-[#ff003c]/20 hover:text-[#ff003c] transition-all duration-300 cursor-pointer"
        >
          <svg className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
        </button>
      </nav>
    </>
  );
};
export default AdminSidebar;
