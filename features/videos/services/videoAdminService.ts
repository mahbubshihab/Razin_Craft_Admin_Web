import { 
  collection, 
  query, 
  orderBy, 
  getDocs, 
  addDoc, 
  doc, 
  updateDoc, 
  deleteDoc, 
  serverTimestamp, 
  where, 
  limit, 
  startAfter, 
  getDoc,
  DocumentSnapshot,
  QueryDocumentSnapshot,
  Timestamp
} from 'firebase/firestore';
import { db } from '../../../lib/firebaseClient';
import { Video } from '../types';

export interface VideoStats {
  total: number;
  long: number;
  shorts: number;
  lastSyncedAt?: Timestamp;
}

const colRef = collection(db, 'videos');

// Retrieve single stats document cached to minimize reads
export const getVideoStats = async (): Promise<VideoStats | null> => {
  try {
    const statsDocRef = doc(db, 'stats', 'videos');
    const snap = await getDoc(statsDocRef);
    if (snap.exists()) {
      return snap.data() as VideoStats;
    }
    return null;
  } catch (error) {
    console.error('Error fetching video stats document:', error);
    return null;
  }
};

// Paginated query fully index-based
export const getPaginatedVideos = async (
  type: 'all' | 'long' | 'short',
  sortBy: 'latest' | 'popular' | 'oldest',
  limitCount: number = 10,
  startAfterDoc: DocumentSnapshot | null = null
): Promise<{ videos: Video[]; lastDoc: QueryDocumentSnapshot | null }> => {
  try {
    let constraints: any[] = [];

    // Filter by type: long or short
    if (type === 'long') {
      constraints.push(where('isShort', '==', false));
    } else if (type === 'short') {
      constraints.push(where('isShort', '==', true));
    }

    // Sort by filter
    if (sortBy === 'latest') {
      constraints.push(orderBy('snippet.publishedAt', 'desc'));
    } else if (sortBy === 'oldest') {
      constraints.push(orderBy('snippet.publishedAt', 'asc'));
    } else if (sortBy === 'popular') {
      constraints.push(orderBy('viewCountNum', 'desc'));
    }

    // Limit
    constraints.push(limit(limitCount));

    // Cursor for load more
    if (startAfterDoc) {
      constraints.push(startAfter(startAfterDoc));
    }

    const q = query(colRef, ...constraints);
    const snap = await getDocs(q);

    const videos = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Video));
    const lastDoc = snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null;

    return { videos, lastDoc };
  } catch (error) {
    console.error('Error in getPaginatedVideos:', error);
    return { videos: [], lastDoc: null };
  }
};

// Original functions (kept for backward compatibility or individual edits)
export const getVideos = async (): Promise<Video[]> => {
  try {
    const q = query(colRef, orderBy('snippet.publishedAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Video));
  } catch (error) {
    console.error('Error fetching videos:', error);
    return [];
  }
};

export const addVideo = async (video: Omit<Video, 'id' | 'createdAt'>): Promise<boolean> => {
  try {
    await addDoc(colRef, {
      ...video,
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error('Error adding video:', error);
    return false;
  }
};

export const updateVideo = async (id: string, video: Partial<Video>): Promise<boolean> => {
  try {
    const docRef = doc(db, 'videos', id);
    await updateDoc(docRef, video);
    return true;
  } catch (error) {
    console.error('Error updating video:', error);
    return false;
  }
};

export const deleteVideo = async (id: string): Promise<boolean> => {
  try {
    const docRef = doc(db, 'videos', id);
    await deleteDoc(docRef);
    return true;
  } catch (error) {
    console.error('Error deleting video:', error);
    return false;
  }
};

// Retrieve a single video by ID for details page
export const getVideoById = async (id: string): Promise<Video | null> => {
  try {
    const docRef = doc(db, 'videos', id);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      return { id: snap.id, ...snap.data() } as Video;
    }
    return null;
  } catch (error) {
    console.error('Error fetching video by ID:', error);
    return null;
  }
};
