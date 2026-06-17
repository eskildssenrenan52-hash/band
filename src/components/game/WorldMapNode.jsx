import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Star, Swords, Trophy } from 'lucide-react';

export default function WorldMapNode({ level, worldColor, isUnlocked, isCurrent, stars, isBoss, onClick, index }) {
  const unlocked = isUnlocked;
  const completed = stars > 0;

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: index * 0.03, type: 'spring', stiffness: 200 }}
      className="relative"
    >
      {/* Connector line */}
      {index > 0 && (
        <div
          className="absolute -top-8 left-1/2 w-0.5 h-8"
          style={{ backgroundColor: completed ? worldColor + '80' : '#333' }}
        />
      )}
      
      <motion.button
        onClick={onClick}
        disabled={!unlocked}
        whileHover={unlocked ? { scale: 1.15 } : {}}
        whileTap={unlocked ? { scale: 0.95 } : {}}
        className={`relative w-14 h-14 rounded-xl flex flex-col items-center justify-center transition-all ${
          isCurrent
            ? 'ring-2 ring-offset-2 ring-offset-background'
            : ''
        } ${!unlocked ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
        style={{
          background: completed
            ? `linear-gradient(135deg, ${worldColor}30, ${worldColor}10)`
            : unlocked
            ? 'linear-gradient(135deg, #1a1a3a, #0a0a2e)'
            : '#111',
          borderColor: isCurrent ? worldColor : completed ? worldColor + '50' : '#333',
          borderWidth: '2px',
          boxShadow: isCurrent ? `0 0 20px ${worldColor}40` : 'none',
          ringColor: worldColor,
        }}
      >
        {isBoss ? (
          <Swords className="w-5 h-5" style={{ color: unlocked ? '#ff0066' : '#555' }} />
        ) : !unlocked ? (
          <Lock className="w-4 h-4 text-muted-foreground" />
        ) : (
          <span className="text-sm font-heading font-bold" style={{ color: worldColor }}>{level}</span>
        )}

        {/* Stars */}
        {completed && (
          <div className="absolute -bottom-1 flex gap-0.5">
            {[1, 2, 3].map(s => (
              <Star
                key={s}
                className="w-3 h-3"
                fill={s <= stars ? '#ffaa00' : 'transparent'}
                stroke={s <= stars ? '#ffaa00' : '#555'}
                strokeWidth={2}
              />
            ))}
          </div>
        )}

        {/* Current indicator */}
        {isCurrent && unlocked && (
          <motion.div
            className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
            style={{ backgroundColor: worldColor }}
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        )}

        {/* Boss label */}
        {isBoss && unlocked && (
          <span className="absolute -top-5 text-[9px] font-heading font-bold text-destructive whitespace-nowrap">BOSS</span>
        )}
      </motion.button>
    </motion.div>
  );
}