'use client';

import React, { useState } from 'react';
import { useWinnerAdmin } from '../../../features/winners/hooks/useWinnerAdmin';
import { WinnerTable, WinnerForm } from '../../../features/winners/components';
import { LoadingSpinner, ConfirmModal } from '../../../components';
import { Winner } from '../../../features/winners/types';

export default function AdminWinnersPage() {
  const { winners, loading, createWinner, editWinner, removeWinner } = useWinnerAdmin();

  const [formOpen, setFormOpen] = useState(false);
  const [editingWinner, setEditingWinner] = useState<Winner | null>(null);

  // Delete State
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleCreateOrUpdate = async (winnerData: Omit<Winner, 'id' | 'createdAt'>) => {
    let success = false;
    if (editingWinner) {
      success = await editWinner(editingWinner.id, winnerData);
    } else {
      success = await createWinner(winnerData);
    }
    if (success) {
      setFormOpen(false);
      setEditingWinner(null);
    }
    return success;
  };

  const handleEditClick = (winner: Winner) => {
    setEditingWinner(winner);
    setFormOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (deleteId) {
      await removeWinner(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">🏆 বিজয়ীদের তালিকা ম্যানেজমেন্ট</h1>
          <p className="text-gray-400 text-sm mt-1">গিভঅ্যাওয়ে এবং প্রতিযোগিতায় বিজয়ী ইউজারদের তালিকা কন্ট্রোল করুন।</p>
        </div>

        {!formOpen && (
          <button
            onClick={() => {
              setEditingWinner(null);
              setFormOpen(true);
            }}
            className="bg-[#ff003c] hover:bg-[#cc0030] text-white font-bold px-6 py-2.5 rounded-lg text-sm transition-all duration-300 shadow-[0_0_15px_rgba(255,0,60,0.2)]"
          >
            নতুন বিজয়ী যোগ করুন
          </button>
        )}
      </div>

      {formOpen && (
        <div className="bg-[#121216]/50 p-1 border border-[#22222a] rounded-xl">
          <WinnerForm
            onSubmit={handleCreateOrUpdate}
            initialData={editingWinner}
            onCancel={() => {
              setFormOpen(false);
              setEditingWinner(null);
            }}
          />
        </div>
      )}

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="pt-2">
          <WinnerTable
            winners={winners}
            onEdit={handleEditClick}
            onDelete={(id) => setDeleteId(id)}
          />
        </div>
      )}

      <ConfirmModal
        isOpen={deleteId !== null}
        title="বিজয়ী ডিলিট কনফার্মেশন"
        message="আপনি কি নিশ্চিত যে এই বিজয়ীর রেকর্ডটি তালিকা থেকে ডিলিট করতে চান? এই অ্যাকশনটি রিভার্ট করা যাবে না।"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
