'use client';

import React, { useState } from 'react';
import { Video } from '../lib/services/videoService';

interface VideoTableProps {
  videos: Video[];
  loading: boolean;
  onEdit: (video: Video) => void;
  onDelete: (id: string) => Promise<void>;
}

// Helper to extract YouTube video ID
function getYouTubeId(url: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  if (match && match[2].length === 11) {
    return match[2];
  }
  const shortsRegExp = /youtube\.com\/shorts\/([^#\&\?]*)/;
  const shortsMatch = url.match(shortsRegExp);
  if (shortsMatch && shortsMatch[1].length === 11) {
    return shortsMatch[1];
  }
  return null;
}

export default function VideoTable({ videos, loading, onEdit, onDelete }: VideoTableProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this video? This action cannot be undone.')) {
      setDeletingId(id);
      try {
        await onDelete(id);
      } catch (err) {
        alert('Failed to delete video');
      } finally {
        setDeletingId(null);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl">
        <svg className="animate-spin h-10 w-10 text-[var(--primary)] mb-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span className="text-[var(--text-secondary)] font-medium">Loading videos...</span>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="text-center py-20 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-[var(--bg-body)] flex items-center justify-center border border-[var(--border)] mb-4">
          <svg className="w-8 h-8 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">No videos found</h3>
        <p className="text-[var(--text-secondary)] text-sm mt-1 max-w-xs">
          Get started by adding your first long or short YouTube video to the system.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--bg-sidebar)]">
              <th className="py-4 px-6 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Video</th>
              <th className="py-4 px-6 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Type</th>
              <th className="py-4 px-6 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider">Popular Status</th>
              <th className="py-4 px-6 text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {videos.map((video) => {
              const ytId = getYouTubeId(video.url);
              return (
                <tr key={video.id} className="hover:bg-[var(--bg-body)]/40 transition-colors group">
                  {/* Title & Thumbnail */}
                  <td className="py-4 px-6 flex items-start gap-4 min-w-[320px]">
                    <div className="relative aspect-video w-24 shrink-0 rounded-lg overflow-hidden bg-black border border-[var(--border)] group-hover:border-[var(--text-muted)] transition-colors">
                      {ytId ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={`https://img.youtube.com/vi/${ytId}/mqdefault.jpg`}
                          alt={video.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[var(--bg-body)]">
                          <svg className="w-6 h-6 text-[var(--text-muted)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-[var(--text-primary)] leading-snug group-hover:text-white transition-colors truncate max-w-md">
                        {video.title}
                      </h4>
                      <a
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors flex items-center gap-1 mt-1 truncate"
                      >
                        {video.url}
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </td>

                  {/* Type */}
                  <td className="py-4 px-6 align-middle">
                    {video.type === 'short' ? (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-950/40 border border-purple-500/40 text-purple-200">
                        Short / Clip
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-950/40 border border-blue-500/40 text-blue-200">
                        Long Video
                      </span>
                    )}
                  </td>

                  {/* Popular Status */}
                  <td className="py-4 px-6 align-middle">
                    {video.isPopular ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/40 border border-emerald-500/40 text-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        Featured Popular
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-zinc-900 border border-zinc-700 text-zinc-400">
                        Standard
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-right align-middle">
                    <div className="flex items-center justify-end gap-3">
                      <button
                        onClick={() => onEdit(video)}
                        disabled={deletingId === video.id}
                        className="p-2 border border-[var(--border)] hover:border-[var(--text-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                        title="Edit Video"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(video.id!)}
                        disabled={deletingId === video.id}
                        className="p-2 border border-red-950/40 hover:border-red-500/40 text-red-400 hover:text-red-300 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
                        title="Delete Video"
                      >
                        {deletingId === video.id ? (
                          <svg className="animate-spin h-4 w-4 text-red-400" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                        ) : (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
