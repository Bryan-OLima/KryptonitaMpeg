import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Gamepad2, BookOpen } from 'lucide-react';
import type { Achievement } from '../../types/achievement';
import { formatRelativeTime } from '../../utils/dateUtils';

interface ActivityTickerProps {
  items: Achievement[];
}

const ActivityTicker: React.FC<ActivityTickerProps> = ({ items }) => {
  const [index, setIndex] = useState(0);

  // Filter and sort for last 4 activities
  const recentActivities = [...items]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  useEffect(() => {
    if (recentActivities.length <= 1) return;
    
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % recentActivities.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(timer);
  }, [recentActivities.length]);

  if (recentActivities.length === 0) return null;

  const current = recentActivities[index];

  const getVerb = (item: Achievement) => {
    if (item.platinum) return 'platinou';
    if (item.status === 'Concluído') return item.type === 'game' ? 'zerou' : 'terminou de ler';
    if (item.status === 'Jogando') return 'começou a jogar';
    if (item.status === 'Lendo') return 'está lendo';
    return 'adicionou';
  };

  const getIcon = (item: Achievement) => {
    if (item.platinum) return <Trophy size={10} className="text-yellow-400" />;
    return item.type === 'game' ? <Gamepad2 size={10} className="text-cyan-400" /> : <BookOpen size={10} className="text-pink-400" />;
  };

  const getNameColor = (name: string) => {
    if (name === 'Bryan') return 'text-cyan-400';
    if (name === 'Amanda') return 'text-pink-400';
    return 'text-yellow-400';
  };

  return (
    <div className="h-6 flex items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -15, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="flex items-center gap-2"
        >
          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-white/5 rounded-full border border-white/5">
            {getIcon(current)}
            <span className="font-pixel text-[8px] tracking-widest whitespace-nowrap">
              <span className={getNameColor(current.playerName)}>{current.playerName.toUpperCase()}</span>
              <span className="text-gray-500 mx-1.5">{getVerb(current)}</span>
              <span className="text-gray-200">{current.title.toUpperCase()}</span>
              <span className="text-gray-600 ml-2 italic">{formatRelativeTime(current.createdAt)}</span>
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ActivityTicker;
