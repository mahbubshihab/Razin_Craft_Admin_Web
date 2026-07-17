import { collection, query, orderBy, limit, startAfter, getDocs, addDoc, doc, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../../lib/firebaseClient';
import { Product } from '../types';

const colRef = collection(db, 'products');

export const getProducts = async (): Promise<Product[]> => {
  try {
    const q = query(colRef, orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const getProductsPaginated = async (
  pageSize: number,
  lastVisible: any = null
): Promise<{ products: Product[]; lastVisible: any }> => {
  try {
    let q = query(colRef, orderBy('createdAt', 'desc'), limit(pageSize));
    if (lastVisible) {
      q = query(colRef, orderBy('createdAt', 'desc'), startAfter(lastVisible), limit(pageSize));
    }
    const snap = await getDocs(q);
    const products = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
    const lastDoc = snap.docs[snap.docs.length - 1] || null;
    return { products, lastVisible: lastDoc };
  } catch (error) {
    console.error('Error fetching paginated products:', error);
    return { products: [], lastVisible: null };
  }
};

export const addProduct = async (product: Omit<Product, 'id' | 'createdAt'>): Promise<boolean> => {
  try {
    await addDoc(colRef, {
      ...product,
      createdAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error('Error adding product:', error);
    return false;
  }
};

export const updateProduct = async (id: string, product: Partial<Product>): Promise<boolean> => {
  try {
    const docRef = doc(db, 'products', id);
    await updateDoc(docRef, product);
    return true;
  } catch (error) {
    console.error('Error updating product:', error);
    return false;
  }
};

export const deleteProduct = async (id: string): Promise<boolean> => {
  try {
    const docRef = doc(db, 'products', id);
    await deleteDoc(docRef);
    return true;
  } catch (error) {
    console.error('Error deleting product:', error);
    return false;
  }
};
