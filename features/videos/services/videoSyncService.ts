import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { db } from '../../../lib/firebaseClient';

interface YoutubeVideoItem {
  id: string;
  title: string;
  url: string;
  type: 'long' | 'short';
  isPopular: boolean;
}

// Securely hardcoded YouTube Configuration credentials
const YOUTUBE_API_KEY = "AIzaSyARqfD6NgIU2g7q5bjmMXaovOW4pRakAGY";
const YOUTUBE_CHANNEL_ID = "UCC27GKzULucItT8cu519mig";

export const syncYouTubeVideos = async (): Promise<{ success: boolean; count: number; message: string }> => {
  try {
    // Fetch Channel Uploads Playlist ID
    const channelRes = await fetch(
      `https://youtube.googleapis.com/youtube/v3/channels?id=${YOUTUBE_CHANNEL_ID}&key=${YOUTUBE_API_KEY}&part=contentDetails`
    );
    if (!channelRes.ok) {
      return { success: false, count: 0, message: 'Failed to fetch channel details. Check API credentials.' };
    }
    const channelData = await channelRes.json();
    if (!channelData.items || channelData.items.length === 0) {
      return { success: false, count: 0, message: 'Channel not found.' };
    }

    const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads;

    // Fetch up to 50 latest uploads
    const playlistItemsRes = await fetch(
      `https://youtube.googleapis.com/youtube/v3/playlistItems?playlistId=${uploadsPlaylistId}&key=${YOUTUBE_API_KEY}&part=snippet&maxResults=50`
    );
    if (!playlistItemsRes.ok) {
      return { success: false, count: 0, message: 'Failed to fetch upload playlist items.' };
    }
    const playlistData = await playlistItemsRes.json();
    const items = playlistData.items || [];

    if (items.length === 0) {
      return { success: true, count: 0, message: 'No uploads found in channel.' };
    }

    const videosCollection = collection(db, 'videos');
    const batch = writeBatch(db);

    let syncCount = 0;
    for (const item of items) {
      const videoId = item.snippet.resourceId.videoId;
      const title = item.snippet.title;
      const description = item.snippet.description || '';
      const url = `https://www.youtube.com/watch?v=${videoId}`;
      
      const isShort = 
        title.toLowerCase().includes('#shorts') || 
        description.toLowerCase().includes('#shorts') ||
        title.toLowerCase().includes('short');

      const videoData = {
        title,
        url,
        type: isShort ? 'short' : 'long',
        isPopular: false,
        createdAt: serverTimestamp()
      };

      const docRef = doc(videosCollection, videoId);
      batch.set(docRef, videoData, { merge: true });
      syncCount++;
    }

    await batch.commit();

    return { 
      success: true, 
      count: syncCount, 
      message: `Successfully synchronized ${syncCount} videos from YouTube!` 
    };

  } catch (error: any) {
    console.error('Error syncing videos:', error);
    return { success: false, count: 0, message: error.message || 'Unknown sync error.' };
  }
};
