import { collection, doc, getDoc, getDocs, setDoc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { db } from '../../../lib/firebaseClient';

interface YoutubeVideoItem {
  id: string;
  title: string;
  url: string;
  type: 'long' | 'short';
  isPopular: boolean;
}

export const syncYouTubeVideos = async (): Promise<{ success: boolean; count: number; message: string }> => {
  try {
    // 1. Get YouTube API Key and Channel ID from settings
    const settingsDoc = await getDoc(doc(db, 'settings', 'site'));
    if (!settingsDoc.exists()) {
      return { success: false, count: 0, message: 'Settings document not found.' };
    }

    const { youtubeApiKey, youtubeChannelId } = settingsDoc.data();
    if (!youtubeApiKey || !youtubeChannelId) {
      return { success: false, count: 0, message: 'YouTube API Key or Channel ID is missing in Settings.' };
    }

    // 2. Fetch Channel Uploads Playlist ID
    const channelRes = await fetch(
      `https://youtube.googleapis.com/youtube/v3/channels?id=${youtubeChannelId}&key=${youtubeApiKey}&part=contentDetails`
    );
    if (!channelRes.ok) {
      return { success: false, count: 0, message: 'Failed to fetch channel details. Check API Key/Channel ID.' };
    }
    const channelData = await channelRes.json();
    if (!channelData.items || channelData.items.length === 0) {
      return { success: false, count: 0, message: 'Channel not found.' };
    }

    const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads;

    // 3. Fetch up to 50 latest uploads
    const playlistItemsRes = await fetch(
      `https://youtube.googleapis.com/youtube/v3/playlistItems?playlistId=${uploadsPlaylistId}&key=${youtubeApiKey}&part=snippet&maxResults=50`
    );
    if (!playlistItemsRes.ok) {
      return { success: false, count: 0, message: 'Failed to fetch upload playlist items.' };
    }
    const playlistData = await playlistItemsRes.json();
    const items = playlistData.items || [];

    if (items.length === 0) {
      return { success: true, count: 0, message: 'No uploads found in channel.' };
    }

    // 4. Transform playlist items to Video structure
    const videosCollection = collection(db, 'videos');
    const batch = writeBatch(db);

    let syncCount = 0;
    for (const item of items) {
      const videoId = item.snippet.resourceId.videoId;
      const title = item.snippet.title;
      const description = item.snippet.description || '';
      const url = `https://www.youtube.com/watch?v=${videoId}`;
      
      // Determine if video is a Short:
      // Typically shorts titles contain #Shorts, or description has it, or we look at tags/duration.
      // But standard way for playlistItems is checking title/description for '#shorts' or short tag.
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
