import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TURRETS, TURRET_CATEGORIES } from '@/lib/gameData';
import { ChevronDown, ChevronUp, Zap, Target, CircleDot, Coins, Star, Lock } from 'lucide-react';

const RARITY_ORDER = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];
const RARITY_BG = {
  common: 'from-gray-800/80 to-gray-900/80',
  uncommon: 'from-green-900/60 to-gray-900/80',
  rare: 'from-blue-900/60 to-gray-900/80',
  epic: 'from-purple-900/60 to-gray-900/80',
  legendary: 'from-yellow-900/60 to-gray-900/80',
  mythic: 'from-pink-900/60 to-gray-900/80',
};

export default function TurretPanel({ selectedTurret, onSelectTurret, gold, unlockedTurrets = [], currentWorld = 1 }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showDetails, setShowDetails] = useState(null);

  const categories = [{ id: 'all', name: 'All', color: '#ffffff', icon: '🔧' }, ...TURRET_CATEGORIES];

  const filtered = TURRETS.filter(t => {
    if (activeCategory !== 'all' && t.cat !== activeCategory) return false;
    return true;
  }).sort((a, b) => RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity));

  const isUnlocked = (t) => t.unlockWorld <= currentWorld;

  return (
    <div className="flex flex-col h-full">
      {/* Category tabs */}
      <div className="flex flex-wrap gap-1 p-2 border-b border-border">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-2 py-1 rounded text-xs font-heading transition-all ${
              activeCategory === cat.id
                ? 'bg-primary/20 text-primary neon-border-cyan'
                : 'bg-muted/30 text-muted-foreground hover:bg-muted/50'
            }`}
          >
            <span className="mr-1">{cat.icon}</span>
            {cat.name}
          </button>
        ))}
      </div>

      {/* Turret list */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
        {filtered.map(t => {
          const unlocked = isUnlocked(t);
          const canAfford = gold >= t.cost;
          const isSelected = selectedTurret?.id === t.id;
          
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`rounded-lg border cursor-pointer transition-all ${
                isSelected
                  ? 'border-primary shadow-lg shadow-primary/20 scale-[1.02]'
                  : 'border-border/50 hover:border-primary/30'
              } ${!unlocked ? 'opacity-40' : !canAfford ? 'opacity-60' : ''}`}
              onClick={() => unlocked && onSelectTurret(isSelected ? null : t)}
            >
              <div className={`p-2.5 rounded-lg bg-gradient-to-r ${RARITY_BG[t.rarity]}`}>
                <div className="flex items-center gap-2">
                  {/* Turret icon */}
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-lg font-bold flex-shrink-0"
                    style={{ backgroundColor: t.category.color + '20', color: t.category.color, border: `1px solid ${t.category.color}40` }}
                  >
                    {t.category.icon}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-heading font-bold truncate">{t.name}</span>
                      {!unlocked && <Lock className="w-3 h-3 text-muted-foreground" />}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                      <span className="font-bold uppercase" style={{ color: t.rarityColor }}>{t.rarity}</span>
                      <span className="flex items-center gap-0.5"><Zap className="w-2.5 h-2.5" />{t.dmg}</span>
                      <span className="flex items-center gap-0.5"><Target className="w-2.5 h-2.5" />{t.range}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-mono" style={{ color: canAfford ? '#00ff88' : '#ff4444' }}>
                    <Coins className="w-3 h-3" />
                    {t.cost}
                  </div>
                </div>

                {/* Expanded details */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2 pt-2 border-t border-border/30 space-y-1.5">
                        <p className="text-[11px] text-muted-foreground">{t.desc}</p>
                        
                        <div className="grid grid-cols-3 gap-1 text-[10px]">
                          <div className="bg-background/40 rounded p-1 text-center">
                            <div className="text-muted-foreground">DMG</div>
                            <div className="font-bold" style={{ color: t.category.color }}>{t.dmg}</div>
                          </div>
                          <div className="bg-background/40 rounded p-1 text-center">
                            <div className="text-muted-foreground">RATE</div>
                            <div className="font-bold" style={{ color: t.category.color }}>{t.rate}/s</div>
                          </div>
                          <div className="bg-background/40 rounded p-1 text-center">
                            <div className="text-muted-foreground">RNG</div>
                            <div className="font-bold" style={{ color: t.category.color }}>{t.range}</div>
                          </div>
                        </div>

                        <div className="bg-background/40 rounded p-1.5">
                          <div className="text-[10px] font-heading text-accent font-bold flex items-center gap-1">
                            <Star className="w-3 h-3" /> {t.special}
                          </div>
                          <p className="text-[10px] text-muted-foreground mt-0.5">{t.specialDesc}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}