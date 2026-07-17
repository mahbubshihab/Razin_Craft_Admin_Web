'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { signOut } from 'firebase/auth';
import { auth } from '../lib/firebaseClient';

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { label: '📊 ড্যাশবোর্ড', path: '/dashboard/' },
    { label: '🎥 ভিডিও ম্যানেজমেন্ট', path: '/dashboard/videos/' },
    { label: '🛒 স্টোর প্রোডাক্টস', path: '/dashboard/products/' },
    { label: '📝 রেজিস্ট্রেশন তালিকা', path: '/dashboard/registrations/' },
    { label: '🏆 বিজয়ীদের তালিকা', path: '/dashboard/winners/' },
    { label: '⚙ সাইট সেটিংস', path: '/dashboard/settings/' },
  ];

  const handleLogout = async () => {
    try {
      if (confirm('আপনি কি লগআউট করতে চান?')) {
        await signOut(auth);
        router.replace('/');
      }
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <aside className="w-64 bg-[#111115] border-r border-[#22222a] flex flex-col justify-between min-h-screen text-gray-300">
      <div className="p-6 space-y-8">
        {/* Brand */}
        <div className="flex items-center space-x-2">
          <span className="font-extrabold text-xl tracking-wider text-white">
            RAZIN<span className="text-[#ff003c]">CRAFT</span> <span className="text-xs text-gray-500 font-normal">ADMIN</span>
          </span>
        </div>

        {/* Links */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.path || (item.path !== '/dashboard/' && pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                href={item.path}
                className={`block font-semibold py-3 px-4 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-[#ff003c] text-white shadow-[0_0_15px_rgba(255,0,60,0.2)]'
                    : 'hover:bg-[#16161c] hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Logout Footer */}
      <div className="p-6 border-t border-[#22222a]">
        <button
          onClick={handleLogout}
          className="w-full bg-[#1c1c24] hover:bg-[#ff003c] hover:text-white border border-[#2d2d3d] hover:border-transparent text-gray-300 py-3 rounded-xl font-bold text-sm tracking-wider uppercase transition-all duration-300"
        >
          লগআউট করুন
        </button>
      </div>
    </aside>
  );
};
export default AdminSidebar;
