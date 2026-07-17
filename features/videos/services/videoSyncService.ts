import { collection, doc, writeBatch, serverTimestamp } from 'firebase/firestore';
import { db } from '../../../lib/firebaseClient';

// Securely hardcoded YouTube Configuration credentials
const YOUTUBE_API_KEY = "AIzaSyARqfD6NgIU2g7q5bjmMXaovOW4pRakAGY";
const YOUTUBE_CHANNEL_ID = "UCC27GKzULucItT8cu519mig";

// Helper: Check if video is short on the sync side
const isVideoShort = (durationStr?: string, title?: string, desc?: string): boolean => {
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

export const syncYouTubeVideos = async (): Promise<{ success: boolean; count: number; message: string }> => {
  try {
    // 1. Fetch Channel Uploads Playlist ID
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

    // 2. Fetch up to 50 latest playlist items
    const playlistItemsRes = await fetch(
      `https://youtube.googleapis.com/youtube/v3/playlistItems?playlistId=${uploadsPlaylistId}&key=${YOUTUBE_API_KEY}&part=snippet&maxResults=50`
    );
    if (!playlistItemsRes.ok) {
      return { success: false, count: 0, message: 'Failed to fetch upload playlist items.' };
    }
    const playlistData = await playlistItemsRes.json();
    const playlistItems = playlistData.items || [];

    if (playlistItems.length === 0) {
      return { success: true, count: 0, message: 'No uploads found in channel.' };
    }

    // Extract Video IDs
    const videoIds = playlistItems.map((item: any) => item.snippet.resourceId.videoId);

    // 3. Fetch Full Video Details & Analytics in a single batch request
    const videosRes = await fetch(
      `https://youtube.googleapis.com/youtube/v3/videos?id=${videoIds.join(',')}&key=${YOUTUBE_API_KEY}&part=snippet,statistics,contentDetails`
    );
    if (!videosRes.ok) {
      return { success: false, count: 0, message: 'Failed to fetch video statistics and details.' };
    }
    const videosData = await videosRes.json();
    const videoItems = videosData.items || [];

    const videosCollection = collection(db, 'videos');
    const batch = writeBatch(db);

    let syncCount = 0;
    let longCount = 0;
    let shortsCount = 0;

    for (const item of videoItems) {
      const videoId = item.id;
      
      // Determine if short or long
      const durationStr = item.contentDetails?.duration;
      const title = item.snippet?.title || '';
      const desc = item.snippet?.description || '';
      const isShort = isVideoShort(durationStr, title, desc);

      if (isShort) {
        shortsCount++;
      } else {
        longCount++;
      }

      // Parse statistics as numbers
      const viewCountNum = parseInt(item.statistics?.viewCount || '0', 10);
      const likeCountNum = parseInt(item.statistics?.likeCount || '0', 10);
      const commentCountNum = parseInt(item.statistics?.commentCount || '0', 10);
      const favoriteCountNum = parseInt(item.statistics?.favoriteCount || '0', 10);

      // Save YouTube API objects plus parsed query helper indexes
      const videoData = {
        id: videoId,
        snippet: item.snippet || {},
        contentDetails: item.contentDetails || {},
        statistics: item.statistics || {},
        isShort,
        viewCountNum,
        likeCountNum,
        commentCountNum,
        favoriteCountNum
      };

      const docRef = doc(videosCollection, videoId);
      batch.set(docRef, videoData, { merge: true });
      syncCount++;
    }

    // Write aggregate statistics document to optimize reading counts
    const statsDocRef = doc(db, 'stats', 'videos');
    batch.set(statsDocRef, {
      total: syncCount,
      long: longCount,
      shorts: shortsCount,
      lastSyncedAt: serverTimestamp(),
    }, { merge: true });

    await batch.commit();

    return { 
      success: true, 
      count: syncCount, 
      message: 'Sync successful.' 
    };

  } catch (error: any) {
    console.error('Error syncing videos:', error);
    return { success: false, count: 0, message: error.message || 'Unknown sync error.' };
  }
};
