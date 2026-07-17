import { useState, useEffect } from 'react';
import { Product } from '../types';
import { getProductsPaginated, addProduct, updateProduct, deleteProduct } from '../services/productAdminService';

export const useProductAdmin = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastVisibleDoc, setLastVisibleDoc] = useState<any>(null);
  const [hasMore, setHasMore] = useState<boolean>(true);

  const pageSize = 10;

  const fetchProducts = async (isLoadMore = false) => {
    if (isLoadMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
      setError(null);
    }

    try {
      const cursor = isLoadMore ? lastVisibleDoc : null;
      const { products: newProducts, lastVisible: nextCursor } = await getProductsPaginated(pageSize, cursor);

      if (isLoadMore) {
        setProducts((prev) => [...prev, ...newProducts]);
      } else {
        setProducts(newProducts);
      }

      setLastVisibleDoc(nextCursor);
      // If we fetched fewer items than the page size, we have reached the end
      setHasMore(newProducts.length === pageSize);
    } catch (err) {
      setError('প্রোডাক্ট তালিকা লোড করতে ব্যর্থ হয়েছে।');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchProducts(false);
  }, []);

  const loadMore = async () => {
    if (loading || loadingMore || !hasMore) return;
    await fetchProducts(true);
  };

  const resetAndRefresh = async () => {
    setLastVisibleDoc(null);
    setHasMore(true);
    // Directly fetch page 1
    setLoading(true);
    try {
      const { products: firstPage, lastVisible: cursor } = await getProductsPaginated(pageSize, null);
      setProducts(firstPage);
      setLastVisibleDoc(cursor);
      setHasMore(firstPage.length === pageSize);
    } catch (err) {
      setError('প্রোডাক্ট তালিকা লোড করতে ব্যর্থ হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  const createProduct = async (product: Omit<Product, 'id' | 'createdAt'>) => {
    const success = await addProduct(product);
    if (success) await resetAndRefresh();
    return success;
  };

  const editProduct = async (id: string, product: Partial<Product>) => {
    const success = await updateProduct(id, product);
    if (success) {
      // Rather than a full reset, we can just update the product inline in state!
      // This is extremely smooth and preserves pagination position!
      setProducts((prev) => prev.map((p) => p.id === id ? { ...p, ...product } : p));
    }
    return success;
  };

  const removeProduct = async (id: string) => {
    const success = await deleteProduct(id);
    if (success) {
      // Remove item inline to preserve pagination state cleanly!
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
    return success;
  };

  return { 
    products, 
    loading, 
    loadingMore,
    error, 
    hasMore,
    loadMore,
    createProduct, 
    editProduct, 
    removeProduct, 
    refresh: resetAndRefresh 
  };
};
