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
      <div className="flex min-h-screen bg-[#0d0d0f]">
        {/* Sidebar */}
        <AdminSidebar />

        {/* Dashboard Pages Main Content Area */}
        <main className="flex-grow p-6 md:p-8 overflow-y-auto max-h-screen">
          <div className="max-w-7xl mx-auto space-y-8">
            {children}
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
