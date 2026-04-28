import { useState, useEffect, useCallback } from 'react';
import { fetchStories } from '../services/achievementService';
import type { Story } from '../types/achievement';

interface UseStoriesReturn {
  stories: Story[];
  loading: boolean;
  error: string | null;
}

export function useStories(): UseStoriesReturn {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setStories(await fetchStories());
    } catch {
      setError('Erro ao carregar histórias.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return { stories, loading, error };
}
