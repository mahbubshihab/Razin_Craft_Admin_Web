import { collection, query, orderBy, getDocs, addDoc, doc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../../lib/firebaseClient';
import { Video } from '../types';

const colRef = collection(db, 'videos');

export const getVideos = async (): Promise<Video[]> => {
  try {
    const q = query(colRef, orderBy('createdAt', 'desc'));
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
