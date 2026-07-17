'use client';

import React, { useState } from 'react';
import { useProductAdmin } from '../../../features/products/hooks/useProductAdmin';
import { ProductTable, ProductForm } from '../../../features/products/components';
import { LoadingSpinner, ConfirmModal } from '../../../components';
import { Product } from '../../../features/products/types';

export default function AdminProductsPage() {
  const { products, loading, createProduct, editProduct, removeProduct } = useProductAdmin();

  const [formOpen, setFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleCreateOrUpdate = async (productData: Omit<Product, 'id' | 'createdAt'>) => {
    let success = false;
    if (editingProduct) {
      success = await editProduct(editingProduct.id, productData);
    } else {
      success = await createProduct(productData);
    }
    if (success) {
      setFormOpen(false);
      setEditingProduct(null);
    }
    return success;
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setFormOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (deleteId) {
      await removeProduct(deleteId);
      setDeleteId(null);
    }
  };

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    await editProduct(id, { isActive: !currentStatus });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">🛒 স্টোর প্রোডাক্টস ম্যানেজমেন্ট</h1>
          <p className="text-gray-400 text-sm mt-1">মাইনক্রাফট গেম ও কেপস প্রোডাক্ট যোগ, অ্যাক্টিভেশন এবং মূল্য পরিবর্তন করুন।</p>
        </div>

        {!formOpen && (
          <button
            onClick={() => {
              setEditingProduct(null);
              setFormOpen(true);
            }}
            className="bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-6 py-2.5 rounded-lg text-sm transition-all duration-300 shadow-[0_0_15px_rgba(255,0,60,0.2)]"
          >
            নতুন প্রোডাক্ট যোগ করুন
          </button>
        )}
      </div>

      {formOpen && (
        <div className="bg-[#121216]/50 p-1 border border-[#22222a] rounded-xl">
          <ProductForm
            onSubmit={handleCreateOrUpdate}
            initialData={editingProduct}
            onCancel={() => {
              setFormOpen(false);
              setEditingProduct(null);
            }}
          />
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="pt-2">
          <ProductTable
            products={products}
            onEdit={handleEditClick}
            onDelete={(id) => setDeleteId(id)}
            onToggleActive={handleToggleActive}
          />
        </div>
      )}

      <ConfirmModal
        isOpen={deleteId !== null}
        title="প্রোডাক্ট ডিলিট কনফার্মেশন"
        message="আপনি কি নিশ্চিত যে এই প্রোডাক্টটি স্টোর থেকে স্থায়ীভাবে ডিলিট করতে চান? এই অ্যাকশনটি রিভার্ট করা যাবে না।"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
