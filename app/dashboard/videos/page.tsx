'use client';

import React, { useState } from 'react';
import { useVideos } from '../../../features/videos/hooks/useVideos';
import { VideoTable, VideoForm } from '../../../features/videos/components';
import { syncYouTubeVideos } from '../../../features/videos/services/videoSyncService';
import { LoadingSpinner, ConfirmModal } from '../../../components';
import { Video } from '../../../features/videos/types';

export default function AdminVideosPage() {
  const { videos, loading, createVideo, editVideo, removeVideo, refresh } = useVideos();

  const [formOpen, setFormOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);

  // Sync State
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleCreateOrUpdate = async (videoData: Omit<Video, 'id' | 'createdAt'>) => {
    let success = false;
    if (editingVideo) {
      success = await editVideo(editingVideo.id, videoData);
    } else {
      success = await createVideo(videoData);
    }
    if (success) {
      setFormOpen(false);
      setEditingVideo(null);
    }
    return success;
  };

  const handleEditClick = (video: Video) => {
    setEditingVideo(video);
    setFormOpen(true);
  };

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

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">🎥 ভিডিও ম্যানেজমেন্ট</h1>
          <p className="text-gray-400 text-sm mt-1">ইউটিউব এপিআই সিঙ্ক বা ম্যানুয়ালি নতুন ভিডিও যুক্ত করুন।</p>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={handleSync}
            disabled={syncing}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-all duration-300 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
          >
            {syncing ? 'Syncing...' : 'Sync YouTube Channel'}
          </button>

          {!formOpen && (
            <button
              onClick={() => {
                setEditingVideo(null);
                setFormOpen(true);
              }}
              className="bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-all duration-300 shadow-[0_0_15px_rgba(255,0,60,0.2)]"
            >
              ম্যানুয়াল ভিডিও যোগ করুন
            </button>
          )}
        </div>
      </div>

      {syncMessage && (
        <div className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-3 rounded-lg text-sm font-semibold max-w-4xl text-center">
          {syncMessage}
        </div>
      )}

      {formOpen && (
        <div className="bg-[#121216]/50 p-1 border border-[#22222a] rounded-xl">
          <VideoForm
            onSubmit={handleCreateOrUpdate}
            initialData={editingVideo}
            onCancel={() => {
              setFormOpen(false);
              setEditingVideo(null);
            }}
          />
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="pt-2">
          <VideoTable
            videos={videos}
            onEdit={handleEditClick}
            onDelete={(id) => setDeleteId(id)}
          />
        </div>
      )}

      <ConfirmModal
        isOpen={deleteId !== null}
        title="ভিডিও ডিলিট কনফার্মেশন"
        message="আপনি কি নিশ্চিত যে এই ভিডিওটি স্থায়ীভাবে ডিলিট করতে চান? এই অ্যাকশনটি রিভার্ট করা যাবে না।"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
