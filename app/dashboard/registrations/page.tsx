'use client';

import React, { useState } from 'react';
import { useRegistrationAdmin } from '../../../features/registrations/hooks/useRegistrationAdmin';
import { RegistrationTable, RegistrationFilter } from '../../../features/registrations/components';
import { LoadingSpinner, ConfirmModal } from '../../../components';

export default function AdminRegistrationsPage() {
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const { registrations, loading, loadingMore, hasMore, loadMore, events, removeRegistration } = useRegistrationAdmin(selectedEvent);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDeleteConfirm = async () => {
    if (deleteId) {
      await removeRegistration(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Filter and count row (Local page title header moved to AppBar) */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <RegistrationFilter
          events={events}
          selectedEvent={selectedEvent}
          onEventChange={setSelectedEvent}
        />
        <div className="text-sm text-gray-500 font-semibold">
          Loaded Items: <span className="text-white text-base font-bold font-heading">{registrations.length}</span>
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="space-y-6 pt-2">
          <RegistrationTable
            registrations={registrations}
            onDelete={(id) => setDeleteId(id)}
          />

          {/* Pagination Controls */}
          {hasMore && (
            <div className="flex justify-center pt-4">
              <button
                onClick={loadMore}
                disabled={loadingMore}
                className="bg-[#121216] border border-[#22222a] hover:border-[#ff003c]/40 hover:bg-[#ff003c]/5 text-white font-extrabold px-8 py-3 rounded-xl text-xs uppercase tracking-wider transition-all duration-300 disabled:opacity-40 shadow-lg cursor-pointer"
              >
                {loadingMore ? 'Loading More...' : 'Load More Registrations'}
              </button>
            </div>
          )}
        </div>
      )}

      <ConfirmModal
        isOpen={deleteId !== null}
        title="Confirm Registration Deletion"
        message="Are you sure you want to permanently delete this applicant's registration data? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => deleteId !== null && setDeleteId(null)}
      />
    </div>
  );
}
