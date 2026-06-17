import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ACHIEVEMENTS } from '@/lib/gameData';
import { ArrowLeft, Trophy, Lock, Coins } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SpaceBackground from '@/components/game/SpaceBackground';

export default function Achievements() {
  // Load from localStorage
  const unlocked = (() => {
    try { return JSON.parse(localStorage.getItem('nexusTD_achievements') || '[]'); } catch { return []; }
  })();

  const isUnlocked = (id) => unlocked.includes(id);
  const totalUnlocked = unlocked.length;

  return (
    <div className="min-h-screen relative">
      <SpaceBackground color="#ffaa00" count={2000} />

      <div className="relative z-10">
        <div className="flex items-center gap-3 p-4 border-b border-border/50 bg-background/60 backdrop-blur-sm sticky top-0 z-20">
          <Link to="/">
            <Button variant="ghost" size="icon"><ArrowLeft className="w-5 h-5" /></Button>
          </Link>
          <div>
            <h1 className="text-xl font-heading font-bold neon-text-gold">ACHIEVEMENTS</h1>
            <p className="text-xs text-muted-foreground">{totalUnlocked}/{ACHIEVEMENTS.length} unlocked</p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto px-4 py-6">
          {/* Progress bar */}
          <div className="bg-card/60 backdrop-blur-sm border border-border rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-heading">Progress</span>
              <span className="text-sm font-heading font-bold text-yellow-400">{Math.round((totalUnlocked / ACHIEVEMENTS.length) * 100)}%</span>
            </div>
            <div className="h-3 bg-background rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-yellow-500 to-yellow-300"
                initial={{ width: 0 }}
                animate={{ width: `${(totalUnlocked / ACHIEVEMENTS.length) * 100}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Achievement list */}
          <div className="space-y-3">
            {ACHIEVEMENTS.map((a, i) => {
              const done = isUnlocked(a.id);
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className={`bg-card/60 backdrop-blur-sm border rounded-xl p-4 flex items-center gap-4 transition-all ${
                    done ? 'border-yellow-500/30' : 'border-border/50 opacity-60'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${
                    done ? 'bg-yellow-500/10' : 'bg-muted/30'
                  }`}>
                    {done ? a.icon : <Lock className="w-5 h-5 text-muted-foreground" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-heading font-bold text-sm">{a.name}</div>
                    <p className="text-xs text-muted-foreground">{a.desc}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-mono text-yellow-400 flex-shrink-0">
                    <Coins className="w-3 h-3" />
                    {a.reward}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}