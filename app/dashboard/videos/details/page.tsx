'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { getVideoById } from '../../../../features/videos/services/videoAdminService';
import { Video } from '../../../../features/videos/types';
import { LoadingSpinner } from '../../../../components';
import Link from 'next/link';

// Helper: Parse ISO 8601 duration (e.g. PT15M33S -> 15 mins 33 secs)
const formatDurationWords = (durationStr?: string): string => {
  if (!durationStr) return 'N/A';
  const matches = durationStr.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!matches) return 'N/A';
  const hours = parseInt(matches[1] || '0', 10);
  const minutes = parseInt(matches[2] || '0', 10);
  const seconds = parseInt(matches[3] || '0', 10);

  const parts = [];
  if (hours > 0) parts.push(`${hours} hr${hours > 1 ? 's' : ''}`);
  if (minutes > 0) parts.push(`${minutes} min${minutes > 1 ? 's' : ''}`);
  if (seconds > 0 || parts.length === 0) parts.push(`${seconds} sec${seconds > 1 ? 's' : ''}`);
  return parts.join(' ');
};

function VideoDetailContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    const fetchVideo = async () => {
      setLoading(true);
      const data = await getVideoById(id);
      setVideo(data);
      setLoading(false);
    };
    fetchVideo();
  }, [id]);

  if (loading) {
    return (
      <div className="py-20">
        <LoadingSpinner />
      </div>
    );
  }

  if (!id || !video) {
    return (
      <div className="text-center py-20 max-w-xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold text-white">Video Not Found</h2>
        <p className="text-gray-400">The video you are looking for does not exist in the database.</p>
        <Link 
          href="/dashboard/videos" 
          className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
        >
          Go Back to Videos
        </Link>
      </div>
    );
  }

  const snippet = video.snippet || {};
  const stats = video.statistics || {};
  const content = video.contentDetails || {};

  // YouTube Embed Link
  const embedUrl = `https://www.youtube.com/embed/${video.id}`;

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      {/* Back button link */}
      <div>
        <Link 
          href="/dashboard/videos"
          className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to Videos</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: IFrame Video Player & Description */}
        <div className="lg:col-span-2 space-y-6">
          {/* Theater Screen Aspect Ratio */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#22222a] shadow-2xl bg-black">
            <iframe
              src={embedUrl}
              title={snippet.title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* Description & Tags Card */}
          <div className="bg-[#121216] border border-[#22222a] p-6 rounded-2xl space-y-4">
            <h3 className="text-base font-extrabold text-white uppercase tracking-wider border-b border-[#22222a] pb-2.5">
              Video Description
            </h3>
            
            <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap font-medium font-sans">
              {snippet.description || 'No description provided.'}
            </p>

            {snippet.tags && snippet.tags.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="text-gray-500 text-xs font-bold uppercase tracking-wider block">Tags</span>
                <div className="flex flex-wrap gap-2">
                  {snippet.tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="text-xs bg-[#1e1e26] border border-[#2d2d3a] px-3 py-1 rounded-lg text-gray-400 font-semibold uppercase tracking-wide"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Information Panel */}
        <div className="space-y-6">
          
          {/* Metadata Card */}
          <div className="bg-[#121216] border border-[#22222a] p-6 rounded-2xl space-y-6">
            <div>
              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                video.isShort
                  ? 'bg-red-500/10 text-red-500 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]'
                  : 'bg-blue-500/10 text-blue-500 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.1)]'
              }`}>
                {video.isShort ? 'YouTube Shorts' : 'Long Video'}
              </span>
              <h2 className="text-xl font-extrabold text-white leading-snug mt-3 font-heading">
                {snippet.title}
              </h2>
              <p className="text-gray-500 text-xs mt-1.5 font-semibold uppercase tracking-wider font-sans">
                Published: {new Date(snippet.publishedAt).toLocaleDateString(undefined, { dateStyle: 'long' })}
              </p>
            </div>

            {/* Statistics Dashboard */}
            <div className="space-y-3.5 pt-4 border-t border-[#22222a]/50">
              <span className="text-gray-500 text-[10px] font-black uppercase tracking-wider block">Video Stats</span>
              
              {/* Duration */}
              <div className="flex justify-between items-center bg-[#0a0a0d] border border-[#22222a]/50 p-3.5 rounded-xl">
                <span className="text-gray-400 text-xs font-semibold font-sans">⏱️ Video Duration</span>
                <span className="text-[#ff003c] text-sm font-black font-heading">
                  {formatDurationWords(content.duration)}
                </span>
              </div>

              {/* Views */}
              <div className="flex justify-between items-center bg-[#0a0a0d] border border-[#22222a]/50 p-3.5 rounded-xl">
                <span className="text-gray-400 text-xs font-semibold font-sans">👁️ Total Views</span>
                <span className="text-white text-sm font-black font-heading">
                  {parseInt(stats.viewCount || '0').toLocaleString()}
                </span>
              </div>

              {/* Likes */}
              <div className="flex justify-between items-center bg-[#0a0a0d] border border-[#22222a]/50 p-3.5 rounded-xl">
                <span className="text-gray-400 text-xs font-semibold font-sans">👍 Total Likes</span>
                <span className="text-white text-sm font-black font-heading">
                  {parseInt(stats.likeCount || '0').toLocaleString()}
                </span>
              </div>

              {/* Comments */}
              <div className="flex justify-between items-center bg-[#0a0a0d] border border-[#22222a]/50 p-3.5 rounded-xl">
                <span className="text-gray-400 text-xs font-semibold font-sans">💬 Total Comments</span>
                <span className="text-white text-sm font-black font-heading">
                  {parseInt(stats.commentCount || '0').toLocaleString()}
                </span>
              </div>
            </div>

            {/* Quick Actions Row */}
            <div className="pt-4 border-t border-[#22222a]/50">
              <a
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white font-extrabold py-3.5 rounded-xl text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_0_15px_rgba(220,38,38,0.2)] cursor-pointer"
              >
                <svg className="w-5 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.522 3.5 12 3.5 12 3.5s-7.522 0-9.388.556a3.002 3.002 0 0 0-2.11 2.107C0 8.029 0 12 0 12s0 3.971.502 5.837a3.003 3.003 0 0 0 2.11 2.107C4.478 20.5 12 20.5 12 20.5s7.522 0 9.388-.556a3.003 3.003 0 0 0 2.11-2.107C24 15.971 24 12 24 12s0-3.971-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                <span>Watch on YouTube</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

export default function VideoDetailPage() {
  return (
    <Suspense fallback={<div className="py-20"><LoadingSpinner /></div>}>
      <VideoDetailContent />
    </Suspense>
  );
}
