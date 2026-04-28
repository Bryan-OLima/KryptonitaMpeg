import React from 'react';
import type { Story } from '../../types/achievement';

interface StoryCardProps {
  story: Story;
  side: 'left' | 'right';
}

const SIDE_STYLE = {
  left: {
    card:   'story-card story-card-bryan',
    accent: '#00e5ff',
    glow:   'rgba(0,229,255,0.18)',
    title:  '#00e5ff',
  },
  right: {
    card:   'story-card story-card-amanda',
    accent: '#ff6b9d',
    glow:   'rgba(255,107,157,0.18)',
    title:  '#ff6b9d',
  },
};

const StoryCard: React.FC<StoryCardProps> = ({ story, side }) => {
  const s = SIDE_STYLE[side];

  return (
    <div
      className={s.card}
      style={{ borderRadius: '14px', overflow: 'hidden', background: '#0c0918' }}
    >
      {/* Banner image with gradient overlay */}
      <div className="relative" style={{ height: '200px', overflow: 'hidden' }}>
        {story.bannerUrl ? (
          <img
            src={story.bannerUrl}
            alt={story.title}
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.55) saturate(1.2)' }}
          />
        ) : (
          <div
            className="w-full h-full"
            style={{ background: `linear-gradient(135deg, #1a0a30, #0a0520)` }}
          />
        )}
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, transparent 20%, ${s.glow} 60%, #0c0918 100%)`,
          }}
        />
        {/* Player avatar */}
        {story.avatarUrl && (
          <div
            className="absolute bottom-0 left-6 translate-y-1/2"
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              border: `3px solid ${s.accent}`,
              boxShadow: `0 0 14px ${s.accent}`,
              overflow: 'hidden',
              background: '#0c0918',
            }}
          >
            <img src={story.avatarUrl} alt={story.playerName} className="w-full h-full object-cover" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-6 pt-10 pb-6">
        <h3
          className="font-pixel mb-4"
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.05em',
            lineHeight: 1.6,
            color: s.title,
            textShadow: `0 0 10px ${s.accent}`,
          }}
        >
          {story.title}
        </h3>
        <p
          style={{
            fontSize: '0.75rem',
            color: '#b0aac8',
            lineHeight: 1.75,
            fontFamily: 'system-ui, sans-serif',
            whiteSpace: 'pre-wrap',
          }}
        >
          {story.description}
        </p>
      </div>
    </div>
  );
};

/* Skeleton */
export const StoryCardSkeleton: React.FC = () => (
  <div className="story-card animate-pulse rounded-[14px] overflow-hidden bg-[#0c0918]" style={{ border: '2px solid #1a1a2e' }}>
    <div className="bg-gray-800" style={{ height: '200px' }} />
    <div className="p-6 flex flex-col gap-3">
      <div className="h-3 bg-gray-700 rounded w-3/4" />
      <div className="h-2 bg-gray-700 rounded w-full" />
      <div className="h-2 bg-gray-700 rounded w-5/6" />
    </div>
  </div>
);

export default StoryCard;
