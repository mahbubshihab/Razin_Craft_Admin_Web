import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../../lib/firebaseClient';
import { SiteSettings } from '../types';

const docRef = doc(db, 'settings', 'site');

export const getSiteSettings = async (): Promise<SiteSettings | null> => {
  try {
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as SiteSettings;
    }
    return null;
  } catch (error) {
    console.error('Error fetching settings:', error);
    return null;
  }
};

export const updateSiteSettings = async (settings: SiteSettings): Promise<boolean> => {
  try {
    // setDoc with merge to ensure doc exists or gets overwritten cleanly
    await setDoc(docRef, settings, { merge: true });
    return true;
  } catch (error) {
    console.error('Error updating settings:', error);
    return false;
  }
};
