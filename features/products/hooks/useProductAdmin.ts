import { useState, useEffect } from 'react';
import { Product } from '../types';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../services/productAdminService';

export const useProductAdmin = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError('প্রোডাক্ট তালিকা লোড করতে ব্যর্থ হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const createProduct = async (product: Omit<Product, 'id' | 'createdAt'>) => {
    const success = await addProduct(product);
    if (success) await fetchProducts();
    return success;
  };

  const editProduct = async (id: string, product: Partial<Product>) => {
    const success = await updateProduct(id, product);
    if (success) await fetchProducts();
    return success;
  };

  const removeProduct = async (id: string) => {
    const success = await deleteProduct(id);
    if (success) await fetchProducts();
    return success;
  };

  return { products, loading, error, createProduct, editProduct, removeProduct, refresh: fetchProducts };
};
