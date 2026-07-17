import { collection, query, orderBy, limit, startAfter, where, getDocs, doc, deleteDoc } from 'firebase/firestore';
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

export const getRegistrationsPaginated = async (
  pageSize: number,
  eventNameFilter: string = '',
  lastVisible: any = null
): Promise<{ registrations: Registration[]; lastVisible: any }> => {
  try {
    let q;
    if (eventNameFilter) {
      // Equality check on eventName, order by submittedAt desc
      q = query(
        colRef, 
        where('eventName', '==', eventNameFilter), 
        orderBy('submittedAt', 'desc'), 
        limit(pageSize)
      );
      if (lastVisible) {
        q = query(
          colRef, 
          where('eventName', '==', eventNameFilter), 
          orderBy('submittedAt', 'desc'), 
          startAfter(lastVisible), 
          limit(pageSize)
        );
      }
    } else {
      q = query(colRef, orderBy('submittedAt', 'desc'), limit(pageSize));
      if (lastVisible) {
        q = query(colRef, orderBy('submittedAt', 'desc'), startAfter(lastVisible), limit(pageSize));
      }
    }
    
    const snap = await getDocs(q);
    const registrations = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Registration));
    const lastDoc = snap.docs[snap.docs.length - 1] || null;
    return { registrations, lastVisible: lastDoc };
  } catch (error) {
    console.error('Error fetching paginated registrations:', error);
    return { registrations: [], lastVisible: null };
  }
};

export const getUniqueEventNames = async (): Promise<string[]> => {
  try {
    // Fetch latest 150 documents to extract unique event names (extremely fast and resource-efficient)
    const q = query(colRef, orderBy('submittedAt', 'desc'), limit(150));
    const snap = await getDocs(q);
    const names = snap.docs.map(doc => (doc.data() as Registration).eventName).filter(Boolean);
    return Array.from(new Set(names));
  } catch (error) {
    console.error('Error fetching unique event names:', error);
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
