'use client';

import React, { useState } from 'react';
import { useVideoAdmin } from '../../../features/videos/hooks/useVideoAdmin';
import { VideoTable, VideoForm } from '../../../features/videos/components';
import { LoadingSpinner, ConfirmModal } from '../../../components';
import { Video } from '../../../features/videos/types';

export default function AdminVideosPage() {
  const { videos, loading, createVideo, editVideo, removeVideo } = useVideoAdmin();

  const [formOpen, setFormOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);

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

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">🎥 ভিডিও ম্যানেজমেন্ট</h1>
          <p className="text-gray-400 text-sm mt-1">ইউটিউব লং ভিডিও, শর্টস এবং পপুলার ভিডিও মিক্স কন্ট্রোল করুন।</p>
        </div>

        {!formOpen && (
          <button
            onClick={() => {
              setEditingVideo(null);
              setFormOpen(true);
            }}
            className="bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-6 py-2.5 rounded-lg text-sm transition-all duration-300 shadow-[0_0_15px_rgba(255,0,60,0.2)]"
          >
            নতুন ভিডিও যোগ করুন
          </button>
        )}
      </div>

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
        message="আপনি কি নিশ্চিত যে এই ভিডিওটি ডাটাবেস থেকে স্থায়ীভাবে ডিলিট করতে চান? এই অ্যাকশনটি রিভার্ট করা যাবে না।"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
