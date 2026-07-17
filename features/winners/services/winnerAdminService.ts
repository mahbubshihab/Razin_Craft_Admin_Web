import { collection, query, orderBy, getDocs, addDoc, doc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../../lib/firebaseClient';
import { Winner } from '../types';

const colRef = collection(db, 'winners');

export const getWinners = async (): Promise<Winner[]> => {
  try {
    const q = query(colRef, orderBy('announcedAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Winner));
  } catch (error) {
    console.error('Error fetching winners:', error);
    return [];
  }
};

export const addWinner = async (winner: Omit<Winner, 'id' | 'createdAt'>): Promise<boolean> => {
  try {
    await addDoc(colRef, {
      ...winner,
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error('Error adding winner:', error);
    return false;
  }
};

export const updateWinner = async (id: string, winner: Partial<Winner>): Promise<boolean> => {
  try {
    const docRef = doc(db, 'winners', id);
    await updateDoc(docRef, winner);
    return true;
  } catch (error) {
    console.error('Error updating winner:', error);
    return false;
  }
};

export const deleteWinner = async (id: string): Promise<boolean> => {
  try {
    const docRef = doc(db, 'winners', id);
    await deleteDoc(docRef);
    return true;
  } catch (error) {
    console.error('Error deleting winner:', error);
    return false;
  }
};
