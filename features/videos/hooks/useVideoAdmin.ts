import { useState, useEffect } from 'react';
import { Video } from '../types';
import { getVideos, addVideo, updateVideo, deleteVideo } from '../services/videoAdminService';

export const useVideoAdmin = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVideos = async () => {
    setLoading(true);
    try {
      const data = await getVideos();
      setVideos(data);
    } catch (err) {
      setError('ভিডিও তালিকা লোড করতে ব্যর্থ হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const createVideo = async (video: Omit<Video, 'id' | 'createdAt'>) => {
    const success = await addVideo(video);
    if (success) await fetchVideos();
    return success;
  };

  const editVideo = async (id: string, video: Partial<Video>) => {
    const success = await updateVideo(id, video);
    if (success) await fetchVideos();
    return success;
  };

  const removeVideo = async (id: string) => {
    const success = await deleteVideo(id);
    if (success) await fetchVideos();
    return success;
  };

  return { videos, loading, error, createVideo, editVideo, removeVideo, refresh: fetchVideos };
};
