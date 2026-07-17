'use client';

import React, { useState } from 'react';
import { useVideoAdmin } from '../../../features/videos/hooks/useVideoAdmin';
import { VideoTable } from '../../../features/videos/components/VideoTable';
import { syncYouTubeVideos } from '../../../features/videos/services/videoSyncService';
import { LoadingSpinner, ConfirmModal } from '../../../components';

export default function AdminVideosPage() {
  const { 
    videos, 
    loading, 
    loadingMore, 
    hasMore, 
    type, 
    setType, 
    sortBy, 
    setSortBy, 
    stats, 
    loadingStats,
    fetchNextPage, 
    refresh, 
    removeVideo 
  } = useVideoAdmin();

  // Sync State
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDeleteConfirm = async () => {
    if (deleteId) {
      await removeVideo(deleteId);
      setDeleteId(null);
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    setSyncMessage(null);
    const result = await syncYouTubeVideos();
    setSyncing(false);
    setSyncMessage(result.message);
    if (result.success) {
      refresh();
    }
  };

  const formatLastSync = (timestamp?: any) => {
    if (!timestamp) return 'Never';
    try {
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      const day = date.getDate();
      const month = date.toLocaleDateString('en-US', { month: 'long' });
      const year = date.getFullYear();
      
      let hours = date.getHours();
      const minutes = date.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'pm' : 'am';
      hours = hours % 12;
      hours = hours ? hours : 12;
      
      return `${day} ${month} ${year} at ${hours}:${minutes} ${ampm}`;
    } catch {
      return 'Never';
    }
  };

  // Cached aggregate stats values
  const totalCount = stats?.total ?? 0;
  const longCount = stats?.long ?? 0;
  const shortsCount = stats?.shorts ?? 0;
  const lastSyncDate = stats?.lastSyncedAt;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Top action row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-white uppercase tracking-wider">Video Catalog</h1>
          {lastSyncDate && (
            <p className="text-gray-500 text-xs mt-1">
              Last Sync: <span className="text-gray-300 font-semibold">{formatLastSync(lastSyncDate)}</span>
            </p>
          )}
        </div>
        <button
          onClick={handleSync}
          disabled={syncing}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.3)] cursor-pointer flex-shrink-0"
        >
          {syncing ? 'Syncing...' : '🔄 Sync YouTube Channel'}
        </button>
      </div>

      {/* Sync Success/Error Message */}
      {syncMessage && (
        <div className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-5 py-3.5 rounded-xl text-sm font-semibold max-w-5xl text-center">
          {syncMessage}
        </div>
      )}

      {/* Clickable Interactive Filter Tabs Grid */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-6">
        
        {/* Tab 1: Total Videos */}
        <div 
          onClick={() => setType('all')}
          className={`border p-3 sm:p-6 rounded-xl sm:rounded-2xl cursor-pointer transition-all duration-300 hover:scale-102 select-none ${
            type === 'all'
              ? 'bg-white/5 border-white shadow-[0_0_15px_rgba(255,255,255,0.08)]'
              : 'bg-[#121216] border-[#22222a] hover:border-gray-700'
          }`}
        >
          <span className="text-gray-500 text-[9px] sm:text-xs font-black uppercase tracking-wider block truncate">Total Videos</span>
          {loadingStats ? (
            <span className="text-gray-600 text-lg sm:text-xl font-bold mt-1 block">...</span>
          ) : (
            <span className="text-white text-xl sm:text-3xl font-black font-heading mt-1 block">{totalCount}</span>
          )}
        </div>

        {/* Tab 2: Long Videos */}
        <div 
          onClick={() => setType('long')}
          className={`border p-3 sm:p-6 rounded-xl sm:rounded-2xl cursor-pointer transition-all duration-300 hover:scale-102 select-none ${
            type === 'long'
              ? 'bg-blue-500/5 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
              : 'bg-[#121216] border-[#22222a] hover:border-gray-700'
          }`}
        >
          <span className="text-gray-500 text-[9px] sm:text-xs font-black uppercase tracking-wider block truncate">Long Videos</span>
          {loadingStats ? (
            <span className="text-gray-600 text-lg sm:text-xl font-bold mt-1 block">...</span>
          ) : (
            <span className="text-blue-400 text-xl sm:text-3xl font-black font-heading mt-1 block">{longCount}</span>
          )}
        </div>

        {/* Tab 3: Shorts */}
        <div 
          onClick={() => setType('short')}
          className={`border p-3 sm:p-6 rounded-xl sm:rounded-2xl cursor-pointer transition-all duration-300 hover:scale-102 select-none ${
            type === 'short'
              ? 'bg-[#ff003c]/5 border-[#ff003c] shadow-[0_0_15px_rgba(255,0,60,0.15)]'
              : 'bg-[#121216] border-[#22222a] hover:border-gray-700'
          }`}
        >
          <span className="text-gray-500 text-[9px] sm:text-xs font-black uppercase tracking-wider block truncate">Shorts</span>
          {loadingStats ? (
            <span className="text-gray-600 text-lg sm:text-xl font-bold mt-1 block">...</span>
          ) : (
            <span className="text-[#ff003c] text-xl sm:text-3xl font-black font-heading mt-1 block">{shortsCount}</span>
          )}
        </div>

      </div>

      {/* Sorting Tabs Section (Latest, Popular, Oldest) */}
      <div className="flex border-b border-[#22222a] max-w-md">
        <button
          onClick={() => setSortBy('latest')}
          className={`flex-1 py-3 text-xs font-extrabold uppercase tracking-wider transition-colors duration-200 border-b-2 text-center cursor-pointer ${
            sortBy === 'latest'
              ? 'border-[#ff003c] text-[#ff003c] bg-[#ff003c]/5'
              : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          Latest
        </button>
        <button
          onClick={() => setSortBy('popular')}
          className={`flex-1 py-3 text-xs font-extrabold uppercase tracking-wider transition-colors duration-200 border-b-2 text-center cursor-pointer ${
            sortBy === 'popular'
              ? 'border-[#ff003c] text-[#ff003c] bg-[#ff003c]/5'
              : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          Popular
        </button>
        <button
          onClick={() => setSortBy('oldest')}
          className={`flex-1 py-3 text-xs font-extrabold uppercase tracking-wider transition-colors duration-200 border-b-2 text-center cursor-pointer ${
            sortBy === 'oldest'
              ? 'border-[#ff003c] text-[#ff003c] bg-[#ff003c]/5'
              : 'border-transparent text-gray-500 hover:text-gray-300'
          }`}
        >
          Oldest
        </button>
      </div>

      {/* Video Content Grid */}
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="space-y-8">
          <VideoTable
            videos={videos}
            onEdit={() => {}}
            onDelete={(id) => setDeleteId(id)}
          />

          {/* Load More Button */}
          {hasMore && (
            <div className="flex justify-center pt-4">
              <button
                onClick={fetchNextPage}
                disabled={loadingMore}
                className="bg-[#121216] hover:bg-[#181822] border border-[#22222a] hover:border-gray-500 text-white font-bold px-8 py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 disabled:opacity-50 cursor-pointer"
              >
                {loadingMore ? 'Loading More...' : 'Load More'}
              </button>
            </div>
          )}
        </div>
      )}

      <ConfirmModal
        isOpen={deleteId !== null}
        title="Confirm Video Deletion"
        message="Are you sure you want to delete this video from the website? This action will not affect your actual YouTube channel."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
