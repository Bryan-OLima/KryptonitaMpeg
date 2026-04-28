import { useState, useEffect, useMemo } from 'react';
import type { Achievement, AchievementType } from '../types/achievement';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../config/FirebaseConfig';

export function useGallery(itemsPerPage: number = 12) {
  const [items, setItems] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<AchievementType | 'all'>('all');

  useEffect(() => {
    setLoading(true);
    // Real-time listener for achievements collection
    const q = query(collection(db, 'achievements'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedItems = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Achievement[];
      
      setItems(fetchedItems);
      setLoading(false);
    }, (err) => {
      console.error('Error fetching gallery:', err);
      setError('Erro ao carregar a galeria.');
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredItems = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return items.filter(item => {
      const matchesSearch = !term ||
        item.title.toLowerCase().includes(term) ||
        item.playerName.toLowerCase().includes(term);
      const matchesType = filterType === 'all' || item.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [items, searchTerm, filterType]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / itemsPerPage));

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredItems.slice(start, start + itemsPerPage);
  }, [filteredItems, currentPage, itemsPerPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterType]);

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return {
    items: paginatedItems,
    allItems: items,
    loading,
    error,
    currentPage,
    totalPages,
    setSearchTerm,
    setFilterType,
    goToNextPage,
    goToPreviousPage,
    goToPage
  };
}
