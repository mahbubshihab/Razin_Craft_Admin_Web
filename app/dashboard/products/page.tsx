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
          <h1 className="text-3xl font-extrabold text-white">🛒 Store Products Management</h1>
          <p className="text-gray-400 text-sm mt-1">Create, edit, toggle active status, and set prices for Minecraft caps and accounts.</p>
        </div>

        <button
          onClick={() => {
            setEditingProduct(null);
            setFormOpen(true);
          }}
          className="bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-6 py-2.5 rounded-lg text-sm transition-all duration-300 shadow-[0_0_15px_rgba(255,0,60,0.2)] cursor-pointer"
        >
          Add New Product
        </button>
      </div>

      {/* Overlay Modal for Adding/Editing Products */}
      {formOpen && (
        <div className="fixed inset-0 bg-black/75 backdrop-blur-md flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="relative w-full max-w-xl animate-fade-in my-8">
            <ProductForm
              onSubmit={handleCreateOrUpdate}
              initialData={editingProduct}
              onCancel={() => {
                setFormOpen(false);
                setEditingProduct(null);
              }}
            />
          </div>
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
        title="Confirm Product Deletion"
        message="Are you sure you want to delete this product from the store permanently? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
