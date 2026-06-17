import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { WORLDS } from '@/lib/gameData';
import { ArrowLeft, Lock, Star, ChevronRight, Globe, Swords, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SpaceBackground from '@/components/game/SpaceBackground';
import WorldMapNode from '@/components/game/WorldMapNode';

export default function WorldSelect() {
  const navigate = useNavigate();
  const [selectedWorld, setSelectedWorld] = useState(null);
  const [currentProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('nexusTD_progress') || '{}');
    } catch { return {}; }
  });

  const getWorldProgress = (worldId) => {
    const wp = currentProgress[`world_${worldId}`] || {};
    return {
      highestLevel: wp.highestLevel || 0,
      totalStars: wp.totalStars || 0,
      levels: wp.levels || {},
    };
  };

  const isWorldUnlocked = (worldId) => {
    if (worldId === 1) return true;
    const prevProgress = getWorldProgress(worldId - 1);
    return prevProgress.highestLevel >= 10; // Need to beat at least 10 levels to unlock next world
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <SpaceBackground color={selectedWorld ? WORLDS[selectedWorld - 1].color : '#00d4ff'} count={2000} />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center gap-3 p-4 border-b border-border/50 bg-background/60 backdrop-blur-sm">
          <Link to="/">
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-heading font-bold">WORLD SELECT</h1>
            <p className="text-xs text-muted-foreground">Choose your battlefield</p>
          </div>
        </div>

        {!selectedWorld ? (
          /* World List - Duolingo-style path */
          <div className="max-w-lg mx-auto px-4 py-8">
            <div className="flex flex-col items-center space-y-4">
              {WORLDS.map((world, i) => {
                const unlocked = isWorldUnlocked(world.id);
                const progress = getWorldProgress(world.id);
                
                return (
                  <motion.div
                    key={world.id}
                    initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="w-full"
                  >
                    {/* Connector */}
                    {i > 0 && (
                      <div className="flex justify-center mb-4">
                        <div className="w-1 h-8 rounded-full" style={{ backgroundColor: unlocked ? world.color + '40' : '#222' }} />
                      </div>
                    )}

                    <motion.button
                      onClick={() => unlocked && setSelectedWorld(world.id)}
                      disabled={!unlocked}
                      whileHover={unlocked ? { scale: 1.02 } : {}}
                      whileTap={unlocked ? { scale: 0.98 } : {}}
                      className={`w-full rounded-xl border-2 p-4 text-left transition-all ${
                        unlocked ? 'cursor-pointer hover:shadow-lg' : 'opacity-40 cursor-not-allowed'
                      }`}
                      style={{
                        borderColor: unlocked ? world.color + '40' : '#222',
                        background: `linear-gradient(135deg, ${world.bgColor}ee, ${world.bgColor}88)`,
                        boxShadow: unlocked ? `0 4px 20px ${world.color}15` : 'none',
                      }}
                    >
                      <div className="flex items-center gap-4">
                        {/* World number */}
                        <div
                          className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 font-heading font-black text-xl"
                          style={{
                            background: `linear-gradient(135deg, ${world.color}30, ${world.color}10)`,
                            color: world.color,
                            border: `2px solid ${world.color}40`,
                          }}
                        >
                          {unlocked ? world.id : <Lock className="w-6 h-6" />}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-heading font-bold text-lg truncate" style={{ color: unlocked ? world.color : '#666' }}>
                              {world.name}
                            </h3>
                          </div>
                          <p className="text-xs text-muted-foreground truncate">{world.desc}</p>
                          
                          {/* Progress */}
                          {unlocked && (
                            <div className="flex items-center gap-3 mt-1.5">
                              <div className="flex items-center gap-1 text-xs">
                                <MapPin className="w-3 h-3" style={{ color: world.color }} />
                                <span className="text-muted-foreground">{progress.highestLevel}/20 levels</span>
                              </div>
                              <div className="flex items-center gap-1 text-xs">
                                <Star className="w-3 h-3 text-yellow-400" />
                                <span className="text-muted-foreground">{progress.totalStars}/60 stars</span>
                              </div>
                            </div>
                          )}
                        </div>

                        {unlocked && <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />}
                      </div>
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Level Select for selected world */
          <div className="max-w-lg mx-auto px-4 py-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* World header */}
              <div className="flex items-center gap-3 mb-6">
                <Button variant="ghost" size="icon" onClick={() => setSelectedWorld(null)}>
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                  <h2 className="text-lg font-heading font-bold" style={{ color: WORLDS[selectedWorld - 1].color }}>
                    World {selectedWorld}: {WORLDS[selectedWorld - 1].name}
                  </h2>
                  <p className="text-xs text-muted-foreground">20 levels • 50 waves each • 2 bosses</p>
                </div>
              </div>

              {/* Level grid - Duolingo path style */}
              <div className="flex flex-col items-center space-y-2">
                {Array.from({ length: 20 }, (_, i) => {
                  const levelNum = i + 1;
                  const isBoss = levelNum % 10 === 0;
                  const progress = getWorldProgress(selectedWorld);
                  const levelStars = progress.levels?.[levelNum] || 0;
                  const isLevelUnlocked = levelNum === 1 || (progress.levels?.[levelNum - 1] > 0);
                  const isCurrent = isLevelUnlocked && !progress.levels?.[levelNum];

                  return (
                    <div key={levelNum} style={{ marginLeft: `${Math.sin(i * 0.8) * 40}px` }}>
                      <WorldMapNode
                        level={levelNum}
                        worldColor={WORLDS[selectedWorld - 1].color}
                        isUnlocked={isLevelUnlocked}
                        isCurrent={isCurrent}
                        stars={levelStars}
                        isBoss={isBoss}
                        index={i}
                        onClick={() => isLevelUnlocked && navigate(`/play/${selectedWorld}/${levelNum}`)}
                      />
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}