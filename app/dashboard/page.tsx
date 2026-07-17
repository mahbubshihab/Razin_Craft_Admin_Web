'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardOverviewPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect directly to video management page as the landing page
    router.replace('/dashboard/videos/');
  }, [router]);

  return null;
}
