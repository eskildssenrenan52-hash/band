import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Coins, Skull, Zap, Play, Pause, FastForward, SkipForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export default function GameHUD({ gameState, onStartWave, onTogglePause, onSetSpeed }) {
  if (!gameState) return null;
  const { baseHP, maxBaseHP, gold, wave, maxWaves, score, enemiesKilled, isRunning, isPaused, speed, waveInProgress } = gameState;
  const hpPct = (baseHP / maxBaseHP) * 100;

  return (
    <div className="space-y-3">
      {/* HP Bar */}
      <div className="bg-card/80 backdrop-blur-sm rounded-lg p-3 border border-border neon-border-cyan">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-xs font-heading">
            <Heart className="w-4 h-4 text-destructive" />
            <span>BASE INTEGRITY</span>
          </div>
          <span className="text-xs font-mono" style={{ color: hpPct > 50 ? '#00ff88' : hpPct > 25 ? '#ffaa00' : '#ff0044' }}>
            {baseHP}/{maxBaseHP}
          </span>
        </div>
        <div className="h-3 bg-background rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${hpPct}%`,
              background: hpPct > 50
                ? 'linear-gradient(90deg, #00ff88, #00d4ff)'
                : hpPct > 25
                ? 'linear-gradient(90deg, #ffaa00, #ff6600)'
                : 'linear-gradient(90deg, #ff0044, #ff0066)',
              boxShadow: `0 0 10px ${hpPct > 50 ? '#00ff88' : hpPct > 25 ? '#ffaa00' : '#ff0044'}`,
            }}
            animate={{ width: `${hpPct}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2">
        <div className="bg-card/80 backdrop-blur-sm rounded-lg p-2.5 border border-border">
          <div className="flex items-center gap-1.5">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span className="text-lg font-heading font-bold text-yellow-400">{gold}</span>
          </div>
          <span className="text-[10px] text-muted-foreground">CREDITS</span>
        </div>
        <div className="bg-card/80 backdrop-blur-sm rounded-lg p-2.5 border border-border">
          <div className="flex items-center gap-1.5">
            <Skull className="w-4 h-4 text-destructive" />
            <span className="text-lg font-heading font-bold">{enemiesKilled}</span>
          </div>
          <span className="text-[10px] text-muted-foreground">KILLS</span>
        </div>
      </div>

      {/* Wave Progress */}
      <div className="bg-card/80 backdrop-blur-sm rounded-lg p-3 border border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-heading">WAVE</span>
          <span className="text-sm font-heading font-bold text-primary">{wave}/{maxWaves}</span>
        </div>
        <Progress value={(wave / maxWaves) * 100} className="h-2" />
        <div className="mt-1 text-[10px] text-muted-foreground text-center">
          {wave % 10 === 9 ? '⚠️ BOSS NEXT!' : wave % 10 === 0 && wave > 0 ? '🔥 BOSS WAVE!' : `Next boss: wave ${Math.ceil(wave / 10) * 10}`}
        </div>
      </div>

      {/* Score */}
      <div className="bg-card/80 backdrop-blur-sm rounded-lg p-2.5 border border-border text-center">
        <span className="text-[10px] text-muted-foreground">SCORE</span>
        <div className="text-xl font-heading font-bold neon-text-cyan">{score.toLocaleString()}</div>
      </div>

      {/* Controls */}
      <div className="flex gap-2">
        {!waveInProgress && wave < maxWaves && (
          <Button
            onClick={onStartWave}
            className="flex-1 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 font-heading"
          >
            <Play className="w-4 h-4 mr-1" />
            {wave === 0 ? 'START' : `WAVE ${wave + 1}`}
          </Button>
        )}
        {waveInProgress && (
          <Button
            onClick={onTogglePause}
            variant="outline"
            className="flex-1 font-heading"
          >
            {isPaused ? <Play className="w-4 h-4 mr-1" /> : <Pause className="w-4 h-4 mr-1" />}
            {isPaused ? 'RESUME' : 'PAUSE'}
          </Button>
        )}
      </div>

      {/* Speed Controls */}
      <div className="flex gap-1">
        {[1, 2, 3].map(s => (
          <button
            key={s}
            onClick={() => onSetSpeed(s)}
            className={`flex-1 py-1.5 rounded text-xs font-heading transition-all ${
              speed === s
                ? 'bg-primary/20 text-primary border border-primary/50'
                : 'bg-muted/30 text-muted-foreground hover:bg-muted/50 border border-transparent'
            }`}
          >
            {s === 1 ? '1x' : s === 2 ? '2x' : '3x'}
          </button>
        ))}
      </div>
    </div>
  );
}