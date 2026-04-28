import React, { useState } from 'react';
import { Gamepad2, BookOpen, Trophy, Image as ImageIcon, Zap, Edit3 } from 'lucide-react';
import type { Achievement, AchievementStatus } from '../../types/achievement';
import { useAuth } from '../../hooks/useAuth';
import { motion } from 'framer-motion';

/* ── Star rating ──────────────────────────────────────────────────── */
const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        style={{
          fontSize: '0.65rem',
          color: i < rating ? '#ffd700' : '#333355',
          textShadow: i < rating ? '0 0 6px #ffd700' : 'none',
        }}
      >
        ★
      </span>
    ))}
  </div>
);

/* ── Status badge ─────────────────────────────────────────────────── */
const STATUS_STYLE: Record<AchievementStatus, string> = {
  'Concluído': 'badge-concluido',
  'Jogando': 'badge-jogando',
  'Lendo': 'badge-jogando',
  'Limbado': 'badge-limbado',
};

const StatusBadge: React.FC<{ status: AchievementStatus }> = ({ status }) => (
  <span
    className={`font-pixel ${STATUS_STYLE[status]}`}
    style={{ fontSize: '0.38rem', padding: '3px 7px', borderRadius: '4px', letterSpacing: '0.04em' }}
  >
    {status}
  </span>
);

/* ── Skeleton ─────────────────────────────────────────────────────── */
export const AchievementCardSkeleton: React.FC = () => (
  <div className="game-card animate-pulse">
    <div className="w-full bg-gray-800" style={{ aspectRatio: '3/4' }} />
    <div className="p-3 flex flex-col gap-2">
      <div className="h-2 bg-gray-700 rounded w-1/2" />
      <div className="h-3 bg-gray-700 rounded w-3/4" />
      <div className="h-2 bg-gray-700 rounded w-1/3" />
    </div>
  </div>
);

/* ── Card ─────────────────────────────────────────────────────────── */
interface AchievementCardProps {
  achievement: Achievement;
  onEdit?: (a: Achievement) => void;
}

const AchievementCard: React.FC<AchievementCardProps> = ({ achievement, onEdit }) => {
  const [imgError, setImgError] = useState(false);
  const { user } = useAuth();

  const isOwner = user ? achievement.userIds.includes(user.uid) : false;

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.2, ease: "easeOut" }
      }}
      className="game-card flex flex-col group h-full"
    >
      {/* Cover image container with zoom */}
      <div className="relative w-full overflow-hidden rounded-t-lg" style={{ aspectRatio: '3/4' }}>
        <motion.div 
          className="w-full h-full"
          whileHover={{ scale: 1.15 }}
          transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
        >
          {achievement.imageUrl && !imgError ? (
            <img
              src={achievement.imageUrl}
              alt={achievement.title}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
              style={{ display: 'block' }}
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #1a0a30, #0a0520)' }}
            >
              {imgError ? (
                <Zap size={32} className="text-yellow-500/40 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
              ) : (
                <ImageIcon size={32} className="text-white/20" />
              )}
            </div>
          )}

          {/* Bottom gradient fade - Inside the zoom container to stay synced */}
          <div
            className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none z-[5]"
            style={{ background: 'linear-gradient(to top, #0a0815 15%, transparent 100%)' }}
          />
        </motion.div>

        {/* Type & Platinum Tags - Fixed above the zooming content */}
        <div className="absolute top-2 right-2 z-10 flex flex-col gap-2">
          {achievement.platinum && (
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="relative flex items-center justify-center p-2 rounded-full" 
              title="Platinado!"
            >
              <div className="absolute inset-0 bg-black/80 backdrop-blur-md rounded-full" />
              <div className="absolute inset-0 rounded-full border border-yellow-400 shadow-[0_0_20px_5px_rgba(250,204,21,0.8)] animate-pulse" />
              <Trophy size={16} className="relative z-10 text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,1)]" />
            </motion.div>
          )}
          <motion.div 
            whileHover={{ rotate: 15, scale: 1.1 }}
            className={`flex items-center justify-center bg-black/60 backdrop-blur-md border rounded-full p-2 shadow-lg ${
              achievement.type === 'book' ? 'border-pink-500/40 shadow-[0_0_10px_rgba(244,114,182,0.3)]' : 'border-cyan-500/40 shadow-[0_0_10px_rgba(34,211,238,0.3)]'
            }`}
          >
            {achievement.type === 'book' ? (
              <BookOpen size={16} className="text-pink-400 drop-shadow-[0_0_6px_rgba(244,114,182,0.9)]" />
            ) : (
              <Gamepad2 size={16} className="text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.9)]" />
            )}
          </motion.div>
        </div>
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col gap-1.5 flex-1">
        <div className="flex items-center justify-between">
          <p
            className="font-pixel truncate"
            style={{ fontSize: '0.62rem', color: '#7a7aaa', letterSpacing: '0.04em' }}
          >
            {achievement.playerName}
          </p>
          {isOwner && (
            <motion.button 
              whileHover={{ scale: 1.2, color: '#22d3ee' }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onEdit?.(achievement)}
              className="text-gray-500 transition-colors p-1 -mr-1"
              title="Editar Conquista"
            >
              <Edit3 size={11} />
            </motion.button>
          )}
        </div>

        <div className="min-h-[1.75rem]">
          <p
            className="font-pixel leading-tight"
            style={{ fontSize: '0.58rem', color: '#e8e0ff', letterSpacing: '0.03em', lineHeight: 1.4 }}
          >
            {achievement.title}
          </p>
        </div>

        <div className="min-h-[16px] mb-1">
          {achievement.completedAt && (
            <p className="text-[10px] text-gray-500 font-sans" style={{ letterSpacing: '0.02em' }}>
              Rel: {achievement.completedAt}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between mt-auto pt-1">
          <StatusBadge status={achievement.status} />
          {achievement.status === 'Concluído' && <StarRating rating={achievement.rating} />}
        </div>
      </div>
    </motion.div>
  );
};

export default AchievementCard;
