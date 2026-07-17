import { collection, query, orderBy, getDocs, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../../../lib/firebaseClient';
import { Registration } from '../types';

const colRef = collection(db, 'registrations');

export const getRegistrations = async (): Promise<Registration[]> => {
  try {
    const q = query(colRef, orderBy('submittedAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Registration));
  } catch (error) {
    console.error('Error fetching registrations:', error);
    return [];
  }
};

export const deleteRegistration = async (id: string): Promise<boolean> => {
  try {
    const docRef = doc(db, 'registrations', id);
    await deleteDoc(docRef);
    return true;
  } catch (error) {
    console.error('Error deleting registration:', error);
    return false;
  }
};
