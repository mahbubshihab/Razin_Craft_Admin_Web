'use client';

import React, { useState } from 'react';
import { useProductAdmin } from '../../../features/products/hooks/useProductAdmin';
import { ProductTable, ProductForm } from '../../../features/products/components';
import { LoadingSpinner, ConfirmModal } from '../../../components';
import { Product } from '../../../features/products/types';

export default function AdminProductsPage() {
  const { products, loading, loadingMore, hasMore, loadMore, createProduct, editProduct, removeProduct } = useProductAdmin();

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
      {/* Top action row (Only Add button, header moved to AppBar) */}
      <div className="flex justify-end items-center">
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
        <div className="space-y-6 pt-2">
          <ProductTable
            products={products}
            onEdit={handleEditClick}
            onDelete={(id) => setDeleteId(id)}
            onToggleActive={handleToggleActive}
          />
          
          {/* Pagination Controls */}
          {hasMore && (
            <div className="flex justify-center pt-4">
              <button
                onClick={loadMore}
                disabled={loadingMore}
                className="bg-[#121216] border border-[#22222a] hover:border-[#ff003c]/40 hover:bg-[#ff003c]/5 text-white font-extrabold px-8 py-3 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 disabled:opacity-40 shadow-lg cursor-pointer"
              >
                {loadingMore ? 'Loading More...' : 'Load More Products'}
              </button>
            </div>
          )}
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
