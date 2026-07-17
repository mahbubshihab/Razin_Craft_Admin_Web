'use client';

import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../lib/firebaseClient';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function DashboardOverviewPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    videos: 0,
    products: 0,
    registrations: 0,
    winners: 0,
  });

  useEffect(() => {
    let active = true;
    const fetchCounts = async () => {
      try {
        const [vidSnap, prodSnap, regSnap, winSnap] = await Promise.all([
          getDocs(collection(db, 'videos')),
          getDocs(collection(db, 'products')),
          getDocs(collection(db, 'registrations')),
          getDocs(collection(db, 'winners')),
        ]);

        if (active) {
          setStats({
            videos: vidSnap.size,
            products: prodSnap.size,
            registrations: regSnap.size,
            winners: winSnap.size,
          });
        }
      } catch (error) {
        console.error('Error loading overview stats:', error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchCounts();
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: '🎥 মোট ভিডিও', count: stats.videos, color: 'text-red-500', bg: 'bg-red-500/10 border-red-500/20' },
    { title: '🛒 স্টোর প্রোডাক্টস', count: stats.products, color: 'text-blue-500', bg: 'bg-blue-500/10 border-blue-500/20' },
    { title: '📝 মোট রেজিস্ট্রেশন', count: stats.registrations, color: 'text-yellow-500', bg: 'bg-yellow-500/10 border-yellow-500/20' },
    { title: '🏆 মোট বিজয়ী', count: stats.winners, color: 'text-green-500', bg: 'bg-green-500/10 border-green-500/20' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">ড্যাশবোর্ড সারসংক্ষেপ</h1>
        <p className="text-gray-400 text-sm mt-1">RazinCraft সাইটের রিয়েল-টাইম পরিসংখ্যান এবং ডাটাবেস রেকর্ডস।</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card, idx) => (
          <div
            key={idx}
            className={`border rounded-xl p-6 flex flex-col justify-between transition-all duration-300 ${card.bg}`}
          >
            <span className="text-sm font-semibold text-gray-400 uppercase tracking-wider">{card.title}</span>
            <span className={`text-4xl font-extrabold mt-4 font-heading ${card.color}`}>{card.count}</span>
          </div>
        ))}
      </div>

      <div className="bg-[#121216] border border-[#22222a] p-6 rounded-xl space-y-4">
        <h3 className="text-lg font-bold text-gray-200">এডমিন কুইক গাইড</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          বাম পাশের নেভিগেশন মেনু ব্যবহার করে নির্দিষ্ট সেকশন ম্যানেজ করুন। যেকোনো তথ্য যোগ, সংশোধন বা ডিলিট করার সাথে সাথে ইউজার সাইটে আপডেট হয়ে যাবে। কোনো রিস্টার্ট বা রি-ডেপ্লয়মেন্ট করার প্রয়োজন নেই।
        </p>
      </div>
    </div>
  );
}
