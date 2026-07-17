'use client';

import React from 'react';
import { Video } from '../types';
import Link from 'next/link';

interface VideoTableProps {
  videos: Video[];
  onEdit: (video: Video) => void;
  onDelete: (id: string) => void;
}

// Helper: Check if video is short by duration or keywords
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

export const VideoTable: React.FC<VideoTableProps> = ({ videos }) => {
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

  // Helper: Format statistics string values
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

  // Helper: Format upload date to Year, Month, Day (e.g., Jul 17, 2026)
  const formatPublishDate = (publishedAtStr?: string) => {
    if (!publishedAtStr) return '';
    try {
      const date = new Date(publishedAtStr);
      return date.toLocaleDateString(undefined, { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      });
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
        const isShort = video.isShort ?? isVideoShort(content.duration, snippet.title, snippet.description);
        const duration = formatDuration(content.duration);
        const publishDate = formatPublishDate(snippet.publishedAt);
        const thumbnailUrl = getThumbnailUrl(video);

        return (
          <div 
            key={video.id} 
            className="bg-[#121216]/95 backdrop-blur-md border border-[#22222a] hover:border-[#ff003c]/30 rounded-2xl overflow-hidden flex flex-col justify-between h-full group transition-all duration-500 hover:-translate-y-1.5 shadow-2xl hover:shadow-[#ff003c]/5 relative"
          >
            {/* Top right glow on hover */}
            <div className="absolute -right-16 -top-16 w-32 h-32 bg-[#ff003c]/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* Thumbnail preview - links to details */}
            <Link 
              href={`/dashboard/videos/details/?id=${video.id}`}
              className="relative aspect-video w-full bg-black overflow-hidden border-b border-[#22222a]/80 block cursor-pointer"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={thumbnailUrl} 
                alt={snippet.title}
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                loading="lazy"
              />
              
              {/* Duration Badge */}
              {duration && (
                <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider backdrop-blur-md border bg-black/75 text-gray-300 border-white/5">
                  {duration}
                </span>
              )}

              {/* Type Badge */}
              <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-md text-[9px] font-black uppercase tracking-wider ${
                isShort 
                  ? 'bg-red-600 text-white shadow-[0_0_8px_rgba(220,38,38,0.3)]' 
                  : 'bg-green-600 text-white shadow-[0_0_8px_rgba(22,163,74,0.3)]'
              }`}>
                {isShort ? 'Shorts' : 'Long'}
              </span>
            </Link>

            {/* Video Details */}
            <div className="p-5 flex-grow flex flex-col justify-between space-y-4 relative z-10">
              <div className="space-y-1">
                {/* Title */}
                <h4 className="font-extrabold text-white text-sm line-clamp-2 leading-snug hover:text-[#ff003c] transition-colors duration-200">
                  <Link href={`/dashboard/videos/details/?id=${video.id}`}>
                    {snippet.title}
                  </Link>
                </h4>
              </div>

              {/* Stats & Actions Footer */}
              <div className="space-y-4 pt-3 border-t border-[#22222a]/50">
                {/* Analytics Counters */}
                <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                  <div className="flex items-center space-x-3 font-semibold">
                    
                    {/* Views Count */}
                    <span className="flex items-center space-x-1" title="Views">
                      <svg className="w-3.5 h-3.5 text-gray-400 stroke-current" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      <span>{formatNumber(stats.viewCount)}</span>
                    </span>
                    
                    <span>•</span>
                    
                    {/* Likes Count */}
                    <span className="flex items-center space-x-1" title="Likes">
                      <svg className="w-3.5 h-3.5 text-gray-400 stroke-current" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                      </svg>
                      <span>{formatNumber(stats.likeCount)}</span>
                    </span>
                    
                    <span>•</span>
                    
                    {/* Comments Count */}
                    <span className="flex items-center space-x-1" title="Comments">
                      <svg className="w-3.5 h-3.5 text-gray-400 stroke-current" fill="none" strokeWidth="2.5" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      </svg>
                      <span>{formatNumber(stats.commentCount)}</span>
                    </span>

                  </div>
                  {publishDate && (
                    <span className="text-gray-500 font-normal">
                      {publishDate}
                    </span>
                  )}
                </div>

                {/* Buttons Action bar */}
                <div className="flex items-center gap-3">
                  <Link
                    href={`/dashboard/videos/details/?id=${video.id}`}
                    className="flex-1 flex items-center justify-center bg-white/5 hover:bg-white/10 border border-[#22222a] hover:border-gray-700 text-white font-extrabold py-2.5 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 text-center cursor-pointer"
                  >
                    <span>Details</span>
                  </Link>

                  <a
                    href={videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center space-x-1.5 bg-[#ff003c]/10 hover:bg-[#ff003c] border border-[#ff003c]/20 hover:border-transparent text-[#ff003c] hover:text-white font-extrabold py-2.5 rounded-xl text-xs uppercase tracking-widest transition-all duration-300"
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                      <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.522 3.5 12 3.5 12 3.5s-7.522 0-9.388.556a3.002 3.002 0 0 0-2.11 2.107C0 8.029 0 12 0 12s0 3.971.502 5.837a3.003 3.003 0 0 0 2.11 2.107C4.478 20.5 12 20.5 12 20.5s7.522 0 9.388-.556a3.003 3.003 0 0 0 2.11-2.107C24 15.971 24 12 24 12s0-3.971-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                    <span>Watch</span>
                  </a>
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
