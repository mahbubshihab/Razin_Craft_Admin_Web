import { useState, useEffect } from 'react';
import { Registration } from '../types';
import { getRegistrationsPaginated, getUniqueEventNames, deleteRegistration } from '../services/registrationAdminService';

export const useRegistrationAdmin = (activeFilterEvent = '') => {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastVisibleDoc, setLastVisibleDoc] = useState<any>(null);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [events, setEvents] = useState<string[]>([]);

  const pageSize = 10;

  // Load unique event names for the filter dropdown
  const loadEvents = async () => {
    try {
      const uniqueNames = await getUniqueEventNames();
      setEvents(uniqueNames);
    } catch (err) {
      console.error('Error loading event names filter:', err);
    }
  };

  const fetchRegistrations = async (isLoadMore = false, eventFilter = activeFilterEvent) => {
    if (isLoadMore) {
      setLoadingMore(true);
    } else {
      setLoading(true);
      setError(null);
    }

    try {
      const cursor = isLoadMore ? lastVisibleDoc : null;
      const { registrations: newRegs, lastVisible: nextCursor } = await getRegistrationsPaginated(pageSize, eventFilter, cursor);

      if (isLoadMore) {
        setRegistrations((prev) => [...prev, ...newRegs]);
      } else {
        setRegistrations(newRegs);
      }

      setLastVisibleDoc(nextCursor);
      setHasMore(newRegs.length === pageSize);
    } catch (err) {
      setError('রেজিস্ট্রেশন তালিকা লোড করতে ব্যর্থ হয়েছে।');
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Run initial loading and event list collection
  useEffect(() => {
    loadEvents();
  }, []);

  // Reload when filter category changes
  useEffect(() => {
    setLastVisibleDoc(null);
    setHasMore(true);
    fetchRegistrations(false, activeFilterEvent);
  }, [activeFilterEvent]);

  const loadMore = async () => {
    if (loading || loadingMore || !hasMore) return;
    await fetchRegistrations(true, activeFilterEvent);
  };

  const resetAndRefresh = async () => {
    setLastVisibleDoc(null);
    setHasMore(true);
    await loadEvents();
    await fetchRegistrations(false, activeFilterEvent);
  };

  const removeRegistration = async (id: string) => {
    const success = await deleteRegistration(id);
    if (success) {
      // Remove item inline to preserve pagination state cleanly!
      setRegistrations((prev) => prev.filter((r) => r.id !== id));
      await loadEvents();
    }
    return success;
  };

  return {
    registrations,
    loading,
    loadingMore,
    error,
    hasMore,
    events,
    loadMore,
    removeRegistration,
    refresh: resetAndRefresh
  };
};
