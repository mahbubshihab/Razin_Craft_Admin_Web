'use client';

import React from 'react';
import AuthGuard from '../../components/AuthGuard';
import AdminSidebar from '../../components/AdminSidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex flex-col md:flex-row min-h-screen bg-[#0d0d0f]">
        {/* Sidebar (Desktop) or Bottom Nav (Mobile) */}
        <AdminSidebar />

        {/* Dashboard Pages Main Content Area */}
        <main className="flex-grow p-6 md:p-8 pb-24 md:pb-8 overflow-y-auto max-h-screen">
          <div className="max-w-7xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
