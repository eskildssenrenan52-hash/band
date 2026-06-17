import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Trophy, Skull, Zap, ArrowRight, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function VictoryModal({ show, result, onContinue, onRetry, isWin }) {
  if (!show) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.5, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="bg-card border border-border rounded-2xl p-8 max-w-sm w-full mx-4 text-center relative overflow-hidden"
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              background: isWin
                ? 'radial-gradient(circle at center, #00ff88, transparent 70%)'
                : 'radial-gradient(circle at center, #ff0044, transparent 70%)',
            }}
          />

          <div className="relative z-10">
            {/* Icon */}
            <motion.div
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-4"
              style={{
                background: isWin
                  ? 'linear-gradient(135deg, #00ff88, #00d4ff)'
                  : 'linear-gradient(135deg, #ff0044, #ff6600)',
              }}
            >
              {isWin ? (
                <Trophy className="w-10 h-10 text-background" />
              ) : (
                <Skull className="w-10 h-10 text-background" />
              )}
            </motion.div>

            <h2 className="text-2xl font-heading font-bold mb-2">
              {isWin ? 'VICTORY!' : 'DEFEATED'}
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              {isWin ? 'You defended the base successfully!' : `You fell at wave ${result?.wave || 0}`}
            </p>

            {/* Stars (win only) */}
            {isWin && result?.stars && (
              <div className="flex justify-center gap-2 mb-6">
                {[1, 2, 3].map(s => (
                  <motion.div
                    key={s}
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.4 + s * 0.2, type: 'spring' }}
                  >
                    <Star
                      className="w-10 h-10"
                      fill={s <= result.stars ? '#ffaa00' : 'transparent'}
                      stroke={s <= result.stars ? '#ffaa00' : '#555'}
                      strokeWidth={2}
                    />
                  </motion.div>
                ))}
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-muted/30 rounded-lg p-3">
                <div className="text-xs text-muted-foreground">Score</div>
                <div className="text-lg font-heading font-bold text-primary">{(result?.score || 0).toLocaleString()}</div>
              </div>
              <div className="bg-muted/30 rounded-lg p-3">
                <div className="text-xs text-muted-foreground">Kills</div>
                <div className="text-lg font-heading font-bold">{result?.kills || 0}</div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Button onClick={onRetry} variant="outline" className="flex-1 font-heading">
                <RotateCcw className="w-4 h-4 mr-1" /> RETRY
              </Button>
              <Button onClick={onContinue} className="flex-1 font-heading bg-primary hover:bg-primary/80">
                <ArrowRight className="w-4 h-4 mr-1" /> {isWin ? 'NEXT' : 'MAP'}
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}