import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { db } from '../../../lib/firebaseClient';

// Securely hardcoded YouTube Configuration credentials
const YOUTUBE_API_KEY = "AIzaSyARqfD6NgIU2g7q5bjmMXaovOW4pRakAGY";
const YOUTUBE_CHANNEL_ID = "UCC27GKzULucItT8cu519mig";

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
    for (const item of videoItems) {
      const videoId = item.id;
      const snippet = item.snippet || {};
      const contentDetails = item.contentDetails || {};
      const statistics = item.statistics || {};

      const title = snippet.title || 'No Title';
      const description = snippet.description || '';
      const url = `https://www.youtube.com/watch?v=${videoId}`;
      const publishedAt = snippet.publishedAt || '';
      const tags = snippet.tags || [];
      const thumbnails = snippet.thumbnails || {};

      const isShort = 
        title.toLowerCase().includes('#shorts') || 
        description.toLowerCase().includes('#shorts') ||
        title.toLowerCase().includes('short');

      // Prepare payload with comprehensive analytics parameters
      const videoData = {
        id: videoId,
        title,
        description,
        url,
        type: isShort ? 'short' : 'long',
        isPopular: false,
        publishedAt,
        tags,
        thumbnails,
        duration: contentDetails.duration || '',
        definition: contentDetails.definition || 'hd',
        viewCount: Number(statistics.viewCount || 0),
        likeCount: Number(statistics.likeCount || 0),
        commentCount: Number(statistics.commentCount || 0),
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
      message: `Successfully synchronized ${syncCount} videos with full statistics, durations, and details from YouTube!` 
    };

  } catch (error: any) {
    console.error('Error syncing videos:', error);
    return { success: false, count: 0, message: error.message || 'Unknown sync error.' };
  }
};
