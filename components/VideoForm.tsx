'use client';

import React, { useState, useEffect } from 'react';
import { Video } from '../lib/services/videoService';

interface VideoFormProps {
  video?: Video;
  onSubmit: (videoData: {
    title: string;
    url: string;
    type: 'long' | 'short';
    isPopular: boolean;
  }) => Promise<void>;
  onCancel: () => void;
}

// Utility to extract YouTube video ID or shortcode
function getYouTubeId(url: string): string | null {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  
  if (match && match[2].length === 11) {
    return match[2];
  }
  
  // Also support shorts url format: youtube.com/shorts/ID
  const shortsRegExp = /youtube\.com\/shorts\/([^#\&\?]*)/;
  const shortsMatch = url.match(shortsRegExp);
  if (shortsMatch && shortsMatch[1].length === 11) {
    return shortsMatch[1];
  }

  return null;
}

export default function VideoForm({ video, onSubmit, onCancel }: VideoFormProps) {
  const [title, setTitle] = useState(video?.title || '');
  const [url, setUrl] = useState(video?.url || '');
  const [type, setType] = useState<'long' | 'short'>(video?.type || 'long');
  const [isPopular, setIsPopular] = useState(video?.isPopular || false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [youtubeId, setYoutubeId] = useState<string | null>(null);

  // Monitor URL changes to update thumbnail preview
  useEffect(() => {
    setYoutubeId(getYouTubeId(url));
  }, [url]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    if (!url.trim()) {
      setError('YouTube URL is required');
      return;
    }
    
    const parsedId = getYouTubeId(url);
    if (!parsedId) {
      setError('Please enter a valid YouTube URL (e.g., https://youtube.com/watch?v=... or https://youtu.be/...)');
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        url: url.trim(),
        type,
        isPopular,
      });
    } catch (err: any) {
      setError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 bg-red-950/40 border border-red-500/40 rounded-lg text-red-200 text-sm">
          {error}
        </div>
      )}

      {/* Video Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
          Video Title
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Minecraft Bedrock Edition Survival Episode 1"
          className="w-full bg-[var(--bg-body)] border border-[var(--border)] rounded-lg py-3 px-4 text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--primary)] focus:outline-none transition-colors"
          required
        />
      </div>

      {/* Video URL */}
      <div>
        <label htmlFor="url" className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
          YouTube URL
        </label>
        <input
          type="url"
          id="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ"
          className="w-full bg-[var(--bg-body)] border border-[var(--border)] rounded-lg py-3 px-4 text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:border-[var(--primary)] focus:outline-none transition-colors"
          required
        />
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Supports watch links, short URLs, and YouTube Shorts.
        </p>
      </div>

      {/* Live Preview Card (Wow Factor) */}
      {youtubeId && (
        <div className="p-4 bg-[var(--bg-body)] border border-[var(--border)] rounded-xl flex items-start gap-4">
          <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-lg bg-black border border-[var(--border)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://img.youtube.com/vi/${youtubeId}/mqdefault.jpg`}
              alt="Thumbnail preview"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-xs font-semibold text-[var(--primary)] uppercase tracking-wider">
              Live Preview
            </span>
            <h4 className="text-sm font-medium text-[var(--text-primary)] truncate mt-1">
              {title || 'Untitled Video'}
            </h4>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              ID: {youtubeId}
            </p>
          </div>
        </div>
      )}

      {/* Video Type and Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
            Video Type
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className={`flex items-center justify-center p-4 border rounded-xl cursor-pointer transition-all ${
              type === 'long'
                ? 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--text-primary)] font-semibold'
                : 'border-[var(--border)] bg-[var(--bg-body)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]'
            }`}>
              <input
                type="radio"
                name="type"
                value="long"
                checked={type === 'long'}
                onChange={() => setType('long')}
                className="sr-only"
              />
              <span>Long Video</span>
            </label>

            <label className={`flex items-center justify-center p-4 border rounded-xl cursor-pointer transition-all ${
              type === 'short'
                ? 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--text-primary)] font-semibold'
                : 'border-[var(--border)] bg-[var(--bg-body)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]'
            }`}>
              <input
                type="radio"
                name="type"
                value="short"
                checked={type === 'short'}
                onChange={() => setType('short')}
                className="sr-only"
              />
              <span>Short / Clip</span>
            </label>
          </div>
        </div>

        {/* Popular Toggle */}
        <div className="flex flex-col justify-end">
          <label className="flex items-center p-4 border border-[var(--border)] bg-[var(--bg-body)] rounded-xl cursor-pointer hover:border-[var(--text-muted)] transition-all select-none">
            <input
              type="checkbox"
              checked={isPopular}
              onChange={(e) => setIsPopular(e.target.checked)}
              className="sr-only peer"
            />
            <div className="relative w-11 h-6 bg-[var(--border)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-[var(--text-secondary)] after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--primary)] peer-checked:after:bg-[var(--text-primary)]"></div>
            <div className="ms-3">
              <span className="text-sm font-medium text-[var(--text-primary)] block">Feature in Popular</span>
              <span className="text-xs text-[var(--text-secondary)]">Show this video in the Popular section on the user site</span>
            </div>
          </label>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-4 pt-4 border-t border-[var(--border)]">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="px-5 py-3 border border-[var(--border)] hover:bg-[var(--bg-body)] text-[var(--text-secondary)] font-medium rounded-lg transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="px-6 py-3 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-medium rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {submitting ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Saving...
            </>
          ) : video ? 'Update Video' : 'Add Video'}
        </button>
      </div>
    </form>
  );
}
