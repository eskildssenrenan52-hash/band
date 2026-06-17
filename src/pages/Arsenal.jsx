import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TURRETS, TURRET_CATEGORIES } from '@/lib/gameData';
import { ArrowLeft, Zap, Target, CircleDot, Star, Search, Filter, Coins, Shield, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import SpaceBackground from '@/components/game/SpaceBackground';

const RARITY_ORDER = ['common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic'];
const RARITY_COLORS = { common: '#8899aa', uncommon: '#00cc66', rare: '#0088ff', epic: '#aa00ff', legendary: '#ffaa00', mythic: '#ff0066' };

export default function Arsenal() {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [rarityFilter, setRarityFilter] = useState('all');
  const [selectedTurret, setSelectedTurret] = useState(null);

  const filtered = TURRETS.filter(t => {
    if (search && !t.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (categoryFilter !== 'all' && t.cat !== categoryFilter) return false;
    if (rarityFilter !== 'all' && t.rarity !== rarityFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen relative">
      <SpaceBackground color="#00d4ff" count={2000} />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-border/50 bg-background/60 backdrop-blur-sm sticky top-0 z-20">
          <Link to="/">
            <Button variant="ghost" size="icon"><ArrowLeft className="w-5 h-5" /></Button>
          </Link>
          <div>
            <h1 className="text-xl font-heading font-bold neon-text-cyan">ARSENAL</h1>
            <p className="text-xs text-muted-foreground">{TURRETS.length} turrets • 10 categories</p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-6">
          {/* Filters */}
          <div className="space-y-3 mb-6">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search turrets..."
                className="pl-10 bg-card/60 border-border font-body"
              />
            </div>
            
            {/* Category chips */}
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setCategoryFilter('all')}
                className={`px-3 py-1.5 rounded-full text-xs font-heading transition-all ${
                  categoryFilter === 'all' ? 'bg-primary/20 text-primary border border-primary/50' : 'bg-muted/30 text-muted-foreground border border-transparent'
                }`}
              >
                All ({TURRETS.length})
              </button>
              {TURRET_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setCategoryFilter(cat.id === categoryFilter ? 'all' : cat.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-heading transition-all ${
                    categoryFilter === cat.id ? 'border' : 'bg-muted/30 text-muted-foreground border border-transparent'
                  }`}
                  style={categoryFilter === cat.id ? { backgroundColor: cat.color + '20', color: cat.color, borderColor: cat.color + '50' } : {}}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>

            {/* Rarity chips */}
            <div className="flex flex-wrap gap-1.5">
              {RARITY_ORDER.map(r => (
                <button
                  key={r}
                  onClick={() => setRarityFilter(r === rarityFilter ? 'all' : r)}
                  className={`px-3 py-1.5 rounded-full text-xs font-heading capitalize transition-all ${
                    rarityFilter === r ? 'border' : 'bg-muted/30 text-muted-foreground border border-transparent'
                  }`}
                  style={rarityFilter === r ? { backgroundColor: RARITY_COLORS[r] + '20', color: RARITY_COLORS[r], borderColor: RARITY_COLORS[r] + '50' } : {}}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Results count */}
          <div className="text-xs text-muted-foreground mb-4 font-mono">{filtered.length} turrets found</div>

          {/* Turret Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.02, 0.5) }}
                onClick={() => setSelectedTurret(selectedTurret?.id === t.id ? null : t)}
                className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-xl p-4 cursor-pointer hover:border-primary/30 transition-all group"
                style={{ borderLeftWidth: '3px', borderLeftColor: t.category.color }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ backgroundColor: t.category.color + '15', border: `1px solid ${t.category.color}30` }}
                  >
                    {t.category.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-bold text-sm truncate">{t.name}</span>
                      <span className="text-[10px] font-heading font-bold uppercase px-1.5 py-0.5 rounded" style={{ color: t.rarityColor, backgroundColor: t.rarityColor + '15' }}>
                        {t.rarity}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{t.desc}</p>
                    
                    <div className="flex gap-3 mt-2 text-xs">
                      <span className="flex items-center gap-1" style={{ color: t.category.color }}>
                        <Zap className="w-3 h-3" /> {t.dmg}
                      </span>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Target className="w-3 h-3" /> {t.range}
                      </span>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <CircleDot className="w-3 h-3" /> {t.rate}/s
                      </span>
                      <span className="flex items-center gap-1 text-yellow-400">
                        <Coins className="w-3 h-3" /> {t.cost}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expanded */}
                <AnimatePresence>
                  {selectedTurret?.id === t.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 pt-3 border-t border-border/30 space-y-2">
                        <div className="bg-background/40 rounded-lg p-3">
                          <div className="text-xs font-heading font-bold text-accent mb-1 flex items-center gap-1">
                            <Star className="w-3 h-3" /> {t.special}
                          </div>
                          <p className="text-xs text-muted-foreground">{t.specialDesc}</p>
                        </div>
                        <div className="grid grid-cols-4 gap-2 text-center">
                          {[
                            { label: 'DMG', val: t.dmg },
                            { label: 'RATE', val: `${t.rate}/s` },
                            { label: 'RANGE', val: t.range },
                            { label: 'MAX LV', val: t.maxLevel },
                          ].map(s => (
                            <div key={s.label} className="bg-background/40 rounded p-2">
                              <div className="text-[10px] text-muted-foreground">{s.label}</div>
                              <div className="text-sm font-heading font-bold" style={{ color: t.category.color }}>{s.val}</div>
                            </div>
                          ))}
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          Unlocks in World {t.unlockWorld} • Category: {t.category.name}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}