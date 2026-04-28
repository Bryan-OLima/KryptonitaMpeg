import React from 'react';
import { useChallenges } from '../../hooks/useChallenges';
import ChallengeCard, { ChallengeCardSkeleton } from './ChallengeCard';

const ChallengesSection: React.FC = () => {
  const { challenges, loading, error } = useChallenges();

  return (
    <section className="w-full max-w-7xl mx-auto px-6 py-12">
      <h2 className="font-pixel text-xl md:text-3xl text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-yellow-500 tracking-tighter drop-shadow-[0_0_15px_rgba(234,179,8,0.3)] text-center mb-10">
        MEUS E NOSSOS PRÓXIMOS DESAFIOS ⭐
      </h2>

      {error && (
        <p className="font-pixel text-center text-red-400 text-xs mb-6">{error}</p>
      )}

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {Array.from({ length: 4 }, (_, i) => <ChallengeCardSkeleton key={i} />)}
        </div>
      ) : challenges.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-16">
          <span style={{ fontSize: '2.5rem', opacity: 0.35 }}>🎯</span>
          <p className="font-pixel text-center" style={{ fontSize: '0.65rem', color: '#555577' }}>
            Nenhum desafio cadastrado ainda.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 max-w-5xl mx-auto">
            {challenges.slice(0, 8).map((challenge, idx) => (
              <div key={challenge.id} className={idx >= 4 ? 'hidden md:block' : ''}>
                <ChallengeCard challenge={challenge} />
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <button className="font-pixel text-[10px] text-yellow-500/80 hover:text-yellow-400 transition-all tracking-widest border-b border-yellow-500/30 pb-1">
              VER TODOS OS DESAFIOS »
            </button>
          </div>
        </>
      )}
    </section>
  );
};

export default ChallengesSection;
