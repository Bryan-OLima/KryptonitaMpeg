import React from 'react';
import { useStories } from '../../hooks/useStories';
import StoryCard, { StoryCardSkeleton } from './StoryCard';

const StorySection: React.FC = () => {
  const { stories, loading, error } = useStories();

  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-12">
      <h2 className="font-pixel text-xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-500 tracking-tighter drop-shadow-[0_0_15px_rgba(234,179,8,0.3)] text-center mb-10">
        MINHAS E NOSSAS HISTÓRIAS
      </h2>

      {error && (
        <p className="font-pixel text-center text-red-400 text-xs mb-6">{error}</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {loading ? (
          <>
            <StoryCardSkeleton />
            <StoryCardSkeleton />
          </>
        ) : stories.length === 0 ? (
          <div className="col-span-full flex flex-col items-center gap-4 py-16">
            <span style={{ fontSize: '2.5rem', opacity: 0.35 }}>📖</span>
            <p className="font-pixel text-center" style={{ fontSize: '0.65rem', color: '#555577' }}>
              Nenhuma história encontrada.
            </p>
          </div>
        ) : (
          <>
            {stories.slice(0, 4).map((story, idx) => (
              <div key={story.id} className={idx >= 2 ? 'hidden md:block' : ''}>
                <StoryCard
                  story={story}
                  side={idx % 2 === 0 ? 'left' : 'right'}
                />
              </div>
            ))}
          </>
        )}
      </div>

      {!loading && stories.length > 0 && (
        <div className="flex justify-center mt-12">
          <button className="font-pixel text-[10px] text-pink-500/80 hover:text-pink-400 transition-all tracking-widest border-b border-pink-500/30 pb-1">
            VER NOSSA JORNADA COMPLETA »
          </button>
        </div>
      )}
    </section>
  );
};

export default StorySection;
