import React, { useState, useMemo } from 'react';
import { useAchievements } from '../../hooks/useAchievements';
import { useAuthContext } from '../../context/AuthContext';
import AchievementCard, { AchievementCardSkeleton } from '../gallery/AchievementCard';
import PaginationControls, { PageIndicators, type FilterType } from '../gallery/PaginationControls';
import CreateItemModal from '../gallery/CreateItemModal';
import type { Achievement, AchievementType } from '../../types/achievement';

const ITEMS_PER_PAGE = 8;

const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="font-pixel text-xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-500 tracking-tighter drop-shadow-[0_0_15px_rgba(234,179,8,0.3)] text-center mb-10">
    {children}
  </h2>
);

const Gallery: React.FC = () => {
  const { user } = useAuthContext();
  const { achievements, loading, error } = useAchievements();
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<AchievementType | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);

  const myAchievements = useMemo(() => user
    ? achievements.filter(a => a.userIds.includes(user.uid))
    : [], [achievements, user]);

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return myAchievements.filter(a => {
      const matchesSearch = !term ||
        a.title.toLowerCase().includes(term) ||
        a.playerName.toLowerCase().includes(term);
      const matchesType = filterType === 'all' || a.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [myAchievements, searchTerm, filterType]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = useMemo(() =>
    filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE),
    [filtered, currentPage]
  );

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  const handleFilter = (type: FilterType) => {
    setFilterType(type);
    setCurrentPage(1);
  };

  const handleEdit = (achievement: Achievement) => {
    setSelectedAchievement(achievement);
    setIsModalOpen(true);
  };

  const handleCreateNew = () => {
    setSelectedAchievement(null);
    setIsModalOpen(true);
  };

  return (
    <>
      <section className="w-full max-w-5xl mx-auto px-6 py-12">
        <SectionTitle>CONQUISTAS MINHAS E COMPARTILHADAS</SectionTitle>

        {error && (
          <p className="font-pixel text-center text-red-400 text-xs mb-6">{error}</p>
        )}

        <PaginationControls onSearch={handleSearch} onFilter={handleFilter} onCreateOpen={handleCreateNew} />

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }, (_, i) => <AchievementCardSkeleton key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-16">
            <span style={{ fontSize: '3rem', opacity: 0.35 }}>🎮</span>
            <p className="font-pixel text-center" style={{ fontSize: '0.65rem', color: '#555577' }}>
              {searchTerm ? 'Nenhum resultado encontrado.' : 'Nenhuma conquista encontrada.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {paginated.map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} onEdit={handleEdit} />
            ))}
          </div>
        )}

        {!loading && !error && totalPages > 1 && (
          <PageIndicators
            currentPage={currentPage}
            totalPages={totalPages}
            onPageClick={setCurrentPage}
          />
        )}
      </section>

      <CreateItemModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedAchievement}
      />
    </>
  );
};

export default Gallery;
