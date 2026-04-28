import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../config/FirebaseConfig';
import type { Achievement } from '../types/achievement';

interface UseAchievementsReturn {
  achievements: Achievement[];
  loading: boolean;
  error: string | null;
}

export function useAchievements(): UseAchievementsReturn {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'achievements'), orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setAchievements(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }) as Achievement));
      setLoading(false);
    }, () => {
      setError('Erro ao carregar conquistas.');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { achievements, loading, error };
}
