'use client';

import React, { useState } from 'react';
import { useRegistrationAdmin } from '../../../features/registrations/hooks/useRegistrationAdmin';
import { RegistrationTable, RegistrationFilter } from '../../../features/registrations/components';
import { LoadingSpinner, ConfirmModal } from '../../../components';

export default function AdminRegistrationsPage() {
  const { registrations, loading, removeRegistration } = useRegistrationAdmin();
  const [selectedEvent, setSelectedEvent] = useState<string>('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Extract unique events for the filter dropdown
  const events = Array.from(new Set(registrations.map((r) => r.eventName).filter(Boolean)));

  // Filtered registrations
  const filteredRegistrations = selectedEvent
    ? registrations.filter((r) => r.eventName === selectedEvent)
    : registrations;

  const handleDeleteConfirm = async () => {
    if (deleteId) {
      await removeRegistration(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-white">📝 ইভেন্ট রেজিস্ট্রেশন তালিকা</h1>
        <p className="text-gray-400 text-sm mt-1">ইউজারদের সাবমিট করা গিভঅ্যাওয়ে বা ইভেন্ট রেজিস্ট্রেশন ডেটা ব্রাউজ ও ফিল্টার করুন।</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <RegistrationFilter
          events={events}
          selectedEvent={selectedEvent}
          onEventChange={setSelectedEvent}
        />
        <div className="text-sm text-gray-500 font-semibold">
          মোট রেজিস্ট্রেশন সংখ্যা: <span className="text-white text-base font-bold font-heading">{filteredRegistrations.length}</span> টি
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="pt-2">
          <RegistrationTable
            registrations={filteredRegistrations}
            onDelete={(id) => setDeleteId(id)}
          />
        </div>
      )}

      <ConfirmModal
        isOpen={deleteId !== null}
        title="রেজিস্ট্রেশন ডিলিট কনফার্মেশন"
        message="আপনি কি নিশ্চিত যে এই আবেদনকারীর রেজিস্ট্রেশন ডেটাটি স্থায়ীভাবে ডিলিট করতে চান? এই অ্যাকশনটি রিভার্ট করা যাবে না।"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
