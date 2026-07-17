'use client';

import React from 'react';
import { Video } from '../types';

interface VideoTableProps {
  videos: Video[];
  onEdit: (video: Video) => void;
  onDelete: (id: string) => void;
}

// Client-side helper to identify Shorts by duration (<= 60 seconds) or snippet hashtags
export const isVideoShort = (durationStr?: string, title?: string, desc?: string): boolean => {
  const checkTexts = `${title || ''} ${desc || ''}`.toLowerCase();
  if (checkTexts.includes('#shorts') || checkTexts.includes('short')) return true;
  
  if (!durationStr) return false;
  const matches = durationStr.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!matches) return false;
  const hours = parseInt(matches[1] || '0', 10);
  const minutes = parseInt(matches[2] || '0', 10);
  const seconds = parseInt(matches[3] || '0', 10);
  const totalSeconds = (hours * 3600) + (minutes * 60) + seconds;
  return totalSeconds > 0 && totalSeconds <= 60;
};

export const VideoTable: React.FC<VideoTableProps> = ({ videos, onDelete }) => {
  if (videos.length === 0) {
    return (
      <div className="text-center py-16 bg-[#121216]/40 border border-[#22222a] rounded-2xl text-gray-400 font-semibold w-full">
        No videos found in this category.
      </div>
    );
  }

  // Helper: Format ISO 8601 Duration (e.g., PT15M33S -> 15:33)
  const formatDuration = (durationStr?: string) => {
    if (!durationStr) return '';
    const matches = durationStr.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!matches) return '';
    const hours = parseInt(matches[1] || '0', 10);
    const minutes = parseInt(matches[2] || '0', 10);
    const seconds = parseInt(matches[3] || '0', 10);

    let result = '';
    if (hours > 0) {
      result += `${hours}:${minutes.toString().padStart(2, '0')}:`;
    } else {
      result += `${minutes}:`;
    }
    result += seconds.toString().padStart(2, '0');
    return result;
  };

  // Helper: Format statistics string values (e.g. "15400" -> 15.4K)
  const formatNumber = (numStr?: string) => {
    if (!numStr) return '0';
    const num = parseInt(numStr, 10);
    if (isNaN(num)) return '0';
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  // Helper: Format upload relative age
  const formatRelativeTime = (publishedAtStr?: string) => {
    if (!publishedAtStr) return '';
    try {
      const diff = new Date().getTime() - new Date(publishedAtStr).getTime();
      const sec = Math.floor(diff / 1000);
      const min = Math.floor(sec / 60);
      const hours = Math.floor(min / 60);
      const days = Math.floor(hours / 24);
      const months = Math.floor(days / 30);
      const years = Math.floor(days / 365);

      if (sec < 60) return 'Just now';
      if (min < 60) return `${min}m ago`;
      if (hours < 24) return `${hours}h ago`;
      if (days < 30) return `${days}d ago`;
      if (months < 12) return `${months}mo ago`;
      return `${years}y ago`;
    } catch {
      return '';
    }
  };

  const getThumbnailUrl = (video: Video) => {
    if (!video.snippet?.thumbnails) return 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=640';
    const thumbs = video.snippet.thumbnails;
    return thumbs.high?.url || thumbs.medium?.url || thumbs.standard?.url || thumbs.default?.url || '';
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
      {videos.map((video) => {
        const snippet = video.snippet || {};
        const stats = video.statistics || {};
        const content = video.contentDetails || {};

        const videoUrl = `https://www.youtube.com/watch?v=${video.id}`;
        const isShort = isVideoShort(content.duration, snippet.title, snippet.description);
        const duration = isShort ? 'Shorts' : formatDuration(content.duration);
        const relativeTime = formatRelativeTime(snippet.publishedAt);
        const thumbnailUrl = getThumbnailUrl(video);

        return (
          <div 
            key={video.id} 
            className="bg-[#121216] border border-[#22222a] hover:border-gray-800 rounded-2xl overflow-hidden flex flex-col justify-between h-full group transition-all duration-300 shadow-xl"
          >
            {/* Thumbnail preview */}
            <div className="relative aspect-video w-full bg-black overflow-hidden border-b border-[#22222a]/80">
              <img 
                src={thumbnailUrl} 
                alt={snippet.title}
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                loading="lazy"
              />
              
              {/* Duration Badge */}
              {duration && (
                <span className={`absolute bottom-3 right-3 px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                  isShort ? 'bg-[#ff003c] text-white shadow-[0_0_8px_#ff003c]' : 'bg-black/80 text-gray-300'
                }`}>
                  {duration}
                </span>
              )}

              {/* Type Badge */}
              <span className={`absolute top-3 left-3 px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-widest border ${
                isShort 
                  ? 'bg-red-500/10 text-red-500 border-red-500/20' 
                  : 'bg-blue-500/10 text-blue-500 border-blue-500/20'
              }`}>
                {isShort ? 'short' : 'long'}
              </span>
            </div>

            {/* Video Details */}
            <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                {/* Title */}
                <h4 className="font-extrabold text-white text-sm line-clamp-2 leading-snug">
                  {snippet.title}
                </h4>

                {/* Description Snippet */}
                {snippet.description && (
                  <p className="text-gray-500 text-[11px] line-clamp-2 leading-relaxed">
                    {snippet.description}
                  </p>
                )}

                {/* Tags Section */}
                {snippet.tags && snippet.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {snippet.tags.slice(0, 3).map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="text-[9px] font-bold bg-[#1e1e26] border border-[#2d2d3a] px-2 py-0.5 rounded text-gray-400 uppercase tracking-wide truncate max-w-[90px]"
                        title={tag}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Stats & Actions Footer */}
              <div className="space-y-4 pt-3 border-t border-[#22222a]/50">
                {/* Analytics Counters */}
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                  <div className="flex items-center space-x-2.5">
                    <span className="flex items-center space-x-1" title="Views">
                      <span>👁️</span>
                      <span>{formatNumber(stats.viewCount)}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1" title="Likes">
                      <span>👍</span>
                      <span>{formatNumber(stats.likeCount)}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center space-x-1" title="Comments">
                      <span>💬</span>
                      <span>{formatNumber(stats.commentCount)}</span>
                    </span>
                  </div>
                  {relativeTime && (
                    <span className="text-gray-500 font-normal">
                      {relativeTime}
                    </span>
                  )}
                </div>

                {/* Buttons Action bar */}
                <div className="flex items-center gap-2">
                  <a
                    href={videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-grow flex items-center justify-center space-x-1 bg-white/5 hover:bg-white/10 border border-[#22222a] hover:border-gray-700 text-white font-bold py-2 rounded-xl text-xs transition-colors duration-200"
                  >
                    <span>Watch</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  
                  <button
                    onClick={() => onDelete(video.id)}
                    className="bg-[#ff003c]/10 hover:bg-[#ff003c] border border-[#ff003c]/20 hover:border-transparent text-[#ff003c] hover:text-white p-2 rounded-xl transition-all duration-200 cursor-pointer"
                    title="Delete Video"
                  >
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default VideoTable;
