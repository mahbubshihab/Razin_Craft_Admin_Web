'use client';

import React, { useState } from 'react';
import { useVideoAdmin } from '../../../features/videos/hooks/useVideoAdmin';
import { VideoTable, isVideoShort } from '../../../features/videos/components/VideoTable';
import { syncYouTubeVideos } from '../../../features/videos/services/videoSyncService';
import { LoadingSpinner, ConfirmModal } from '../../../components';

export default function AdminVideosPage() {
  const { videos, loading, removeVideo, refresh } = useVideoAdmin();

  // Active filter tab: 'all' | 'long' | 'short'
  const [activeFilter, setActiveFilter] = useState<'all' | 'long' | 'short'>('all');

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

  // Video Stats computed dynamically from pure Youtube resource fields
  const totalVideos = videos.length;
  
  const longVideosCount = videos.filter((v) => {
    const snippet = v.snippet || {};
    const content = v.contentDetails || {};
    return !isVideoShort(content.duration, snippet.title, snippet.description);
  }).length;

  const shortsCount = videos.filter((v) => {
    const snippet = v.snippet || {};
    const content = v.contentDetails || {};
    return isVideoShort(content.duration, snippet.title, snippet.description);
  }).length;

  // Filtered video list to display
  const filteredVideos = videos.filter((v) => {
    if (activeFilter === 'all') return true;
    const snippet = v.snippet || {};
    const content = v.contentDetails || {};
    const isShort = isVideoShort(content.duration, snippet.title, snippet.description);
    return activeFilter === 'short' ? isShort : !isShort;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Top action row */}
      <div className="flex justify-end items-center">
        <button
          onClick={handleSync}
          disabled={syncing}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.3)] cursor-pointer"
        >
          {syncing ? 'Syncing...' : '🔄 Sync YouTube Channel'}
        </button>
      </div>

      {/* Sync Success/Error Message */}
      {syncMessage && (
        <div className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-5 py-3.5 rounded-xl text-sm font-semibold max-w-4xl text-center">
          {syncMessage}
        </div>
      )}

      {/* Clickable Interactive Filter Tabs Grid */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-6">
        
        {/* Tab 1: Total Videos */}
        <div 
          onClick={() => setActiveFilter('all')}
          className={`border p-3 sm:p-6 rounded-xl sm:rounded-2xl cursor-pointer transition-all duration-300 hover:scale-102 select-none ${
            activeFilter === 'all'
              ? 'bg-white/5 border-white shadow-[0_0_15px_rgba(255,255,255,0.08)]'
              : 'bg-[#121216] border-[#22222a] hover:border-gray-700'
          }`}
        >
          <span className="text-gray-500 text-[9px] sm:text-xs font-black uppercase tracking-wider block truncate">Total Videos</span>
          <span className="text-white text-xl sm:text-3xl font-black font-heading mt-1 block">{totalVideos}</span>
        </div>

        {/* Tab 2: Long Videos */}
        <div 
          onClick={() => setActiveFilter('long')}
          className={`border p-3 sm:p-6 rounded-xl sm:rounded-2xl cursor-pointer transition-all duration-300 hover:scale-102 select-none ${
            activeFilter === 'long'
              ? 'bg-blue-500/5 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.15)]'
              : 'bg-[#121216] border-[#22222a] hover:border-gray-700'
          }`}
        >
          <span className="text-gray-500 text-[9px] sm:text-xs font-black uppercase tracking-wider block truncate">Long Videos</span>
          <span className="text-blue-400 text-xl sm:text-3xl font-black font-heading mt-1 block">{longVideosCount}</span>
        </div>

        {/* Tab 3: Shorts */}
        <div 
          onClick={() => setActiveFilter('short')}
          className={`border p-3 sm:p-6 rounded-xl sm:rounded-2xl cursor-pointer transition-all duration-300 hover:scale-102 select-none ${
            activeFilter === 'short'
              ? 'bg-[#ff003c]/5 border-[#ff003c] shadow-[0_0_15px_rgba(255,0,60,0.15)]'
              : 'bg-[#121216] border-[#22222a] hover:border-gray-700'
          }`}
        >
          <span className="text-gray-500 text-[9px] sm:text-xs font-black uppercase tracking-wider block truncate">Shorts</span>
          <span className="text-[#ff003c] text-xl sm:text-3xl font-black font-heading mt-1 block">{shortsCount}</span>
        </div>

      </div>

      {/* Video Content Grid */}
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="pt-2">
          <VideoTable
            videos={filteredVideos}
            onEdit={() => {}}
            onDelete={(id) => setDeleteId(id)}
          />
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
