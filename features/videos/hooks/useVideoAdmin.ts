import { useState, useEffect, useCallback } from 'react';
import { Video } from '../types';
import { 
  getPaginatedVideos, 
  getVideoStats, 
  deleteVideo, 
  VideoStats 
} from '../services/videoAdminService';
import { DocumentSnapshot } from 'firebase/firestore';

export const useVideoAdmin = (
  initialType: 'all' | 'long' | 'short' = 'all',
  initialSort: 'latest' | 'popular' | 'oldest' = 'latest'
) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  // Tabs & filters state
  const [type, setType] = useState<'all' | 'long' | 'short'>(initialType);
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'oldest'>(initialSort);
  
  // Pagination cursor
  const [lastDoc, setLastDoc] = useState<DocumentSnapshot | null>(null);
  const [hasMore, setHasMore] = useState<boolean>(true);

  // Cached aggregate stats
  const [stats, setStats] = useState<VideoStats | null>(null);
  const [loadingStats, setLoadingStats] = useState<boolean>(true);

  // Fetch aggregate counts document (Optimized reads)
  const fetchStats = useCallback(async () => {
    setLoadingStats(true);
    try {
      const data = await getVideoStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to load stats cache document:', err);
    } finally {
      setLoadingStats(false);
    }
  }, []);

  // Fetch paginated videos
  const fetchVideos = useCallback(async (reset: boolean = false) => {
    if (reset) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const cursor = reset ? null : lastDoc;
      const result = await getPaginatedVideos(type, sortBy, 10, cursor);
      
      if (reset) {
        setVideos(result.videos);
        setLastDoc(result.lastDoc);
        setHasMore(result.videos.length === 10);
      } else {
        setVideos((prev) => [...prev, ...result.videos]);
        setLastDoc(result.lastDoc);
        setHasMore(result.videos.length === 10);
      }
    } catch (err) {
      setError('ভিডিও তালিকা লোড করতে ব্যর্থ হয়েছে।');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [type, sortBy, lastDoc]);

  // Load next page
  const fetchNextPage = useCallback(async () => {
    if (loadingMore || !hasMore) return;
    await fetchVideos(false);
  }, [loadingMore, hasMore, fetchVideos]);

  // Reload lists when filter / sort changes
  useEffect(() => {
    fetchVideos(true);
  }, [type, sortBy]);

  // Load aggregate stats on mount
  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const removeVideo = async (id: string) => {
    const success = await deleteVideo(id);
    if (success) {
      // Remove from client array
      setVideos((prev) => prev.filter(v => v.id !== id));
      // Refresh stats
      await fetchStats();
    }
    return success;
  };

  return {
    videos,
    loading,
    loadingMore,
    error,
    hasMore,
    type,
    setType,
    sortBy,
    setSortBy,
    stats,
    loadingStats,
    fetchNextPage,
    refresh: () => {
      fetchVideos(true);
      fetchStats();
    },
    removeVideo
  };
};
