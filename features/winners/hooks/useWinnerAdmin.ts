import { useState, useEffect } from 'react';
import { Winner } from '../types';
import { getWinners, addWinner, updateWinner, deleteWinner } from '../services/winnerAdminService';

export const useWinnerAdmin = () => {
  const [winners, setWinners] = useState<Winner[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchWinners = async () => {
    setLoading(true);
    try {
      const data = await getWinners();
      setWinners(data);
    } catch (err) {
      setError('বিজয়ীদের তালিকা লোড করতে ব্যর্থ হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWinners();
  }, []);

  const createWinner = async (winner: Omit<Winner, 'id' | 'createdAt'>) => {
    const success = await addWinner(winner);
    if (success) await fetchWinners();
    return success;
  };

  const editWinner = async (id: string, winner: Partial<Winner>) => {
    const success = await updateWinner(id, winner);
    if (success) await fetchWinners();
    return success;
  };

  const removeWinner = async (id: string) => {
    const success = await deleteWinner(id);
    if (success) await fetchWinners();
    return success;
  };

  return { winners, loading, error, createWinner, editWinner, removeWinner, refresh: fetchWinners };
};
