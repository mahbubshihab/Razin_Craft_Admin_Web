'use client';

import React, { useState } from 'react';
import { useVideoAdmin } from '../../../features/videos/hooks/useVideoAdmin';
import { VideoTable } from '../../../features/videos/components';
import { syncYouTubeVideos } from '../../../features/videos/services/videoSyncService';
import { LoadingSpinner, ConfirmModal } from '../../../components';
import { Video } from '../../../features/videos/types';

export default function AdminVideosPage() {
  const { videos, loading, removeVideo, refresh } = useVideoAdmin();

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

  // Video Stats
  const totalVideos = videos.length;
  const longVideosCount = videos.filter((v) => v.type === 'long').length;
  const shortsCount = videos.filter((v) => v.type === 'short').length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">🎥 YouTube Videos Management</h1>
          <p className="text-gray-400 text-sm mt-1">Sync your YouTube uploads automatically and manage them below.</p>
        </div>

        <button
          onClick={handleSync}
          disabled={syncing}
          className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold px-6 py-3 rounded-xl text-sm transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
        >
          {syncing ? 'Syncing YouTube...' : '🔄 Sync YouTube Channel'}
        </button>
      </div>

      {/* Sync Success/Error Message */}
      {syncMessage && (
        <div className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-5 py-3.5 rounded-xl text-sm font-semibold max-w-4xl text-center">
          {syncMessage}
        </div>
      )}

      {/* Stats Counter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-[#121216] border border-[#22222a] p-6 rounded-2xl">
          <span className="text-gray-500 text-xs font-black uppercase tracking-wider block">Total Videos</span>
          <span className="text-white text-3xl font-black font-heading mt-1 block">{totalVideos}</span>
        </div>
        <div className="bg-[#121216] border border-[#22222a] p-6 rounded-2xl">
          <span className="text-gray-500 text-xs font-black uppercase tracking-wider block">YouTube Long Videos</span>
          <span className="text-blue-400 text-3xl font-black font-heading mt-1 block">{longVideosCount}</span>
        </div>
        <div className="bg-[#121216] border border-[#22222a] p-6 rounded-2xl">
          <span className="text-gray-500 text-xs font-black uppercase tracking-wider block">YouTube Shorts</span>
          <span className="text-[#ff003c] text-3xl font-black font-heading mt-1 block">{shortsCount}</span>
        </div>
      </div>

      {/* Live Video list */}
      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="pt-2">
          <VideoTable
            videos={videos}
            onEdit={() => {}} // No editing required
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
