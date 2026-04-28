import { useState, useEffect, useCallback } from 'react';
import { fetchChallenges } from '../services/achievementService';
import type { Challenge } from '../types/achievement';

interface UseChallengesReturn {
  challenges: Challenge[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useChallenges(): UseChallengesReturn {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setChallenges(await fetchChallenges());
    } catch {
      setError('Erro ao carregar desafios.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return { challenges, loading, error, refetch: load };
}
