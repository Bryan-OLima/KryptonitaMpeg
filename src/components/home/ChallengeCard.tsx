import React from 'react';
import type { Challenge, ChallengeStatus } from '../../types/achievement';

/* ── Status badge ─────────────────────────────────────────────────── */
const STATUS_STYLE: Record<ChallengeStatus, string> = {
  'Jogando': 'badge-jogando',
  'Limbado': 'badge-limbado',
};

const StatusBadge: React.FC<{ status: ChallengeStatus }> = ({ status }) => (
  <span
    className={`font-pixel ${STATUS_STYLE[status]}`}
    style={{ fontSize: '0.38rem', padding: '3px 7px', borderRadius: '4px' }}
  >
    {status}
  </span>
);

/* ── Progress bar ─────────────────────────────────────────────────── */
const ProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
  <div className="progress-bar-track">
    <div
      className="progress-bar-fill"
      style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
    />
  </div>
);

/* ── Skeleton ─────────────────────────────────────────────────────── */
export const ChallengeCardSkeleton: React.FC = () => (
  <div className="challenge-card animate-pulse">
    <div className="w-full bg-gray-800" style={{ aspectRatio: '16/9' }} />
    <div className="p-3 flex flex-col gap-2">
      <div className="h-3 bg-gray-700 rounded w-3/4" />
      <div className="h-1.5 bg-gray-700 rounded w-full" />
    </div>
  </div>
);

/* ── Card ─────────────────────────────────────────────────────────── */
interface ChallengeCardProps {
  challenge: Challenge;
}

const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge }) => (
  <div className="challenge-card flex flex-col">
    {/* Cover image — landscape ratio for challenges */}
    <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
      {challenge.imageUrl ? (
        <img
          src={challenge.imageUrl}
          alt={challenge.title}
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.75) saturate(0.9)' }}
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #0a1530, #050a20)' }}
        >
          <span style={{ fontSize: '2rem', opacity: 0.35 }}>🎮</span>
        </div>
      )}
      {/* Gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-10 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #0a0815, transparent)' }}
      />
    </div>

    {/* Info */}
    <div className="p-3 flex flex-col gap-2 flex-1">
      <div className="min-h-[1.7rem]">
        <p
          className="font-pixel leading-tight"
          style={{ fontSize: '0.55rem', color: '#d8d0f0', letterSpacing: '0.03em', lineHeight: 1.4 }}
        >
          {challenge.title}
        </p>
      </div>
      <div className="flex items-center justify-between">
        <StatusBadge status={challenge.status} />
        {challenge.progress > 0 && (
          <span className="font-pixel" style={{ fontSize: '0.38rem', color: '#00e5ff' }}>
            {challenge.progress}%
          </span>
        )}
      </div>
      <ProgressBar progress={challenge.progress} />
    </div>
  </div>
);

export default ChallengeCard;
