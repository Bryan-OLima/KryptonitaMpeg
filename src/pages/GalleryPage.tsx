import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useGallery } from '../hooks/useGallery';
import AchievementCard from '../components/gallery/AchievementCard';
import PaginationControls, { PageIndicators } from '../components/gallery/PaginationControls';
import CreateItemModal from '../components/gallery/CreateItemModal';
import ActivityTicker from '../components/gallery/ActivityTicker';
import type { Achievement } from '../types/achievement';
import Header from '../components/layout/Header';
import PageTransition from '../components/shared/PageTransition';
import { motion } from 'framer-motion';


const GalleryPage: React.FC = () => {
  const { user, logout } = useAuth();
  const {
    items,
    loading,
    error,
    currentPage,
    totalPages,
    setSearchTerm,
    setFilterType,
    goToPage
  } = useGallery(12);

  const isBryan = user?.email?.includes('bryan');
  const isAmanda = user?.email?.includes('amanda');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);

  const handleEdit = (achievement: Achievement) => {
    setSelectedAchievement(achievement);
    setIsModalOpen(true);
  };

  const handleCreateNew = () => {
    setSelectedAchievement(null);
    setIsModalOpen(true);
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-[#00040e] text-white relative overflow-hidden">
        <Header />
        
        {/* Background elements */}
        <div className="star-drift fixed inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="pt-12 pb-12">

        {/* Header Section */}
        <div className="relative z-10 mb-12">
          <div className="max-w-5xl mx-auto px-6 flex items-center justify-between mb-4">
            {/* Avatar Left */}
            <div className="hidden sm:flex flex-col items-center gap-2">
              <div className="w-12 h-12 border-2 border-cyan-400 rounded p-1 shadow-[0_0_10px_rgba(34,211,238,0.3)]">
                <img 
                  src="https://api.dicebear.com/9.x/pixel-art/svg?beard=variant02&beardProbability=100&clothingColor=03396c&eyes=variant03&eyesColor=876658&hair=short06,short15&hairColor=603015&hat=variant02,variant07&hatColor=2e1e05&mouth=happy09&skinColor=a26d3d&seed=Brian" 
                  alt="Bryan Avatar" 
                  className="w-full h-full object-cover rounded-sm"
                />
              </div>
              {isBryan && (
                <button 
                  onClick={logout}
                  className="font-pixel text-[8px] text-cyan-400/60 hover:text-cyan-400 transition-colors uppercase tracking-widest w-12 text-center"
                >
                  SAIR
                </button>
              )}
            </div>

            <div className="flex flex-col items-center flex-1 text-center">
              <h1 className="font-pixel text-xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-500 tracking-tighter drop-shadow-[0_0_15px_rgba(234,179,8,0.3)]">
                GALERIA COMPLETA DE CONQUISTAS
              </h1>
              <p className="font-pixel text-[10px] text-gray-400 mt-2 tracking-widest uppercase opacity-80">
                para nós dois apenas
              </p>
              <p className="font-pixel text-[12px] text-pink-400 mt-1 drop-shadow-[0_0_8px_rgba(236,72,153,0.3)]">
                Amanda & Bryan
              </p>
              
              {/* Activity Feed */}
              <div className="mt-4 w-full flex justify-center">
                <ActivityTicker items={items} />
              </div>
            </div>

            {/* Avatar Right */}
            <div className="hidden sm:flex flex-col items-center gap-2">
              <div className="w-12 h-12 border-2 border-pink-500 rounded p-1 shadow-[0_0_10px_rgba(236,72,153,0.3)]">
                <img 
                  src="https://api.dicebear.com/9.x/pixel-art/svg?flip=true&beard=variant02&beardProbability=100&clothing=variant10&clothingColor=ff6f69,d11141&eyes=variant03&eyesColor=876658&glassesProbability=0&hair=long18,long05&hairColor=28150a&hat=variant02,variant07&hatColor=2e1e05&mouth=happy09&skinColor=8d5524&seed=Amaya" 
                  alt="Amanda Avatar" 
                  className="w-full h-full object-cover rounded-sm"
                />
              </div>
              {isAmanda && (
                <button 
                  onClick={logout}
                  className="font-pixel text-[8px] text-pink-500/60 hover:text-pink-400 transition-colors uppercase tracking-widest w-12 text-center"
                >
                  SAIR
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Content Container: Controls and Grid strictly aligned */}
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <PaginationControls
            onSearch={setSearchTerm}
            onFilter={setFilterType}
            onCreateOpen={handleCreateNew}
          />
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-pulse">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-gray-800/20 rounded-lg border border-gray-800" />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-20 border border-dashed border-red-500/30 rounded-lg">
              <p className="font-pixel text-red-400 text-xs">{error}</p>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-gray-800 rounded-lg">
              <p className="font-pixel text-gray-500 text-[10px]">A galeria está vazia. Comece a criar suas conquistas!</p>
            </div>
          ) : (
            <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          >
            {items.map((achievement) => (
              <motion.div
                key={achievement.id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
              >
                <AchievementCard 
                  achievement={achievement} 
                  onEdit={handleEdit}
                />
              </motion.div>
            ))}
          </motion.div>
          )}
        </div>

        {/* Footer Indicators */}
        {!loading && !error && totalPages > 1 && (
          <div className="relative z-10 px-6">
            <PageIndicators 
              currentPage={currentPage}
              totalPages={totalPages}
              onPageClick={goToPage}
            />
          </div>
        )}

        {/* Create/Edit Modal */}
        <CreateItemModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          initialData={selectedAchievement}
        />
        </div>
      </div>
    </PageTransition>
  );
};

export default GalleryPage;
