import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { WORLDS, TURRETS } from '@/lib/gameData';
import { GameEngine } from '@/lib/gameEngine';
import GameCanvas from '@/components/game/GameCanvas';
import TurretPanel from '@/components/game/TurretPanel';
import GameHUD from '@/components/game/GameHUD';
import VictoryModal from '@/components/game/VictoryModal';
import SpaceBackground from '@/components/game/SpaceBackground';
import { ArrowLeft, Menu, X, ChevronDown, ChevronUp, Info, Trash2, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GamePlay() {
  const { worldId, levelId } = useParams();
  const navigate = useNavigate();
  const wId = parseInt(worldId) || 1;
  const lId = parseInt(levelId) || 1;
  const world = WORLDS[wId - 1] || WORLDS[0];

  const [gameState, setGameState] = useState(null);
  const [selectedTurret, setSelectedTurret] = useState(null);
  const [selectedPlacedTurret, setSelectedPlacedTurret] = useState(null);
  const [showResult, setShowResult] = useState(null);
  const [showPanel, setShowPanel] = useState(true);
  const [resultType, setResultType] = useState('win');
  const engineRef = useRef(null);

  const handleUpdate = useCallback((state) => {
    setGameState(state);
  }, []);

  const handleWaveComplete = useCallback((wave) => {
    // Wave complete sound/effect could go here
  }, []);

  const handleGameOver = useCallback((result) => {
    setShowResult(result);
    setResultType('lose');
  }, []);

  const handleWin = useCallback((result) => {
    setShowResult(result);
    setResultType('win');
    // Save progress
    try {
      const progress = JSON.parse(localStorage.getItem('nexusTD_progress') || '{}');
      const key = `world_${wId}`;
      if (!progress[key]) progress[key] = { highestLevel: 0, totalStars: 0, levels: {} };
      const prev = progress[key].levels[lId] || 0;
      progress[key].levels[lId] = Math.max(prev, result.stars);
      progress[key].highestLevel = Math.max(progress[key].highestLevel, lId);
      progress[key].totalStars = Object.values(progress[key].levels).reduce((a, b) => a + b, 0);
      localStorage.setItem('nexusTD_progress', JSON.stringify(progress));
    } catch {}
  }, [wId, lId]);

  useEffect(() => {
    const engine = new GameEngine(wId, lId, handleUpdate, handleWaveComplete, handleGameOver, handleWin);
    engineRef.current = engine;
    engine.start();
    return () => engine.stop();
  }, [wId, lId, handleUpdate, handleWaveComplete, handleGameOver, handleWin]);

  const handleCellClick = (x, y) => {
    const engine = engineRef.current;
    if (!engine) return;

    // Check if clicking on an existing turret
    const existingTurret = engine.turrets.find(t => t.x === x && t.y === y);
    if (existingTurret) {
      setSelectedPlacedTurret(existingTurret);
      setSelectedTurret(null);
      return;
    }

    if (selectedTurret) {
      const success = engine.placeTurret(x, y, selectedTurret);
      if (success) {
        // Keep turret selected for rapid placement
      }
    }
    setSelectedPlacedTurret(null);
  };

  const handleUpgrade = () => {
    if (selectedPlacedTurret && engineRef.current) {
      engineRef.current.upgradeTurret(selectedPlacedTurret.id);
      setSelectedPlacedTurret(null);
    }
  };

  const handleSell = () => {
    if (selectedPlacedTurret && engineRef.current) {
      engineRef.current.sellTurret(selectedPlacedTurret.id);
      setSelectedPlacedTurret(null);
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden relative" style={{ background: world.bgColor }}>
      <SpaceBackground color={world.color} count={1500} />
      {/* Top bar */}
      <div className="flex items-center gap-2 px-3 py-2 bg-background/70 backdrop-blur-sm border-b border-border/50 flex-shrink-0">
        <Link to="/worlds">
          <Button variant="ghost" size="icon" className="w-8 h-8">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-sm font-heading font-bold" style={{ color: world.color }}>
            {world.name} — Level {lId}
          </h1>
          <p className="text-[10px] text-muted-foreground">50 waves • {lId % 10 === 0 ? 'BOSS LEVEL' : `Boss at wave ${Math.ceil((gameState?.wave || 1) / 10) * 10}`}</p>
        </div>
        <Button variant="ghost" size="icon" className="w-8 h-8 md:hidden" onClick={() => setShowPanel(!showPanel)}>
          {showPanel ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Main game area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: HUD */}
        <div className="w-52 flex-shrink-0 border-r border-border/50 bg-background/50 backdrop-blur-sm overflow-y-auto hidden lg:block p-3">
          <GameHUD
            gameState={gameState}
            onStartWave={() => engineRef.current?.startWave()}
            onTogglePause={() => engineRef.current?.togglePause()}
            onSetSpeed={(s) => engineRef.current?.setSpeed(s)}
          />
        </div>

        {/* Center: Game Canvas */}
        <div className="flex-1 flex flex-col items-center justify-center p-2 relative">
          {/* Mobile HUD overlay */}
          <div className="lg:hidden absolute top-0 left-0 right-0 z-20 flex items-center gap-2 p-2 bg-background/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs flex-1">
              <span className="font-heading text-destructive">❤ {gameState?.baseHP || 0}</span>
              <span className="font-heading text-yellow-400">💰 {gameState?.gold || 0}</span>
              <span className="font-heading text-primary">W{gameState?.wave || 0}/{gameState?.maxWaves || 50}</span>
            </div>
            <div className="flex gap-1">
              {!gameState?.waveInProgress && (gameState?.wave || 0) < 50 && (
                <Button size="sm" onClick={() => engineRef.current?.startWave()} className="h-7 text-xs font-heading px-3">
                  ▶ WAVE
                </Button>
              )}
              {[1, 2, 3].map(s => (
                <button
                  key={s}
                  onClick={() => engineRef.current?.setSpeed(s)}
                  className={`px-2 py-1 text-[10px] rounded font-heading ${gameState?.speed === s ? 'bg-primary/30 text-primary' : 'text-muted-foreground'}`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>

          <div className="w-full max-w-[600px] mt-10 lg:mt-0">
            <GameCanvas
              gameState={gameState}
              selectedTurret={selectedTurret}
              onCellClick={handleCellClick}
              worldColor={world.color}
            />
          </div>

          {/* Selected placed turret actions */}
          <AnimatePresence>
            {selectedPlacedTurret && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card/90 backdrop-blur-sm border border-border rounded-xl p-3 flex items-center gap-3 shadow-xl"
              >
                <div>
                  <div className="text-sm font-heading font-bold" style={{ color: selectedPlacedTurret.data.category?.color }}>
                    {selectedPlacedTurret.data.name} Lv.{selectedPlacedTurret.level}
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    Kills: {selectedPlacedTurret.kills} • DMG: {Math.floor(selectedPlacedTurret.totalDamage)}
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={handleUpgrade} className="font-heading text-xs gap-1">
                  <ArrowUp className="w-3 h-3" /> Upgrade
                </Button>
                <Button size="sm" variant="destructive" onClick={handleSell} className="font-heading text-xs gap-1">
                  <Trash2 className="w-3 h-3" /> Sell
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setSelectedPlacedTurret(null)} className="w-7 h-7 p-0">
                  <X className="w-3 h-3" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Turret Panel */}
        <AnimatePresence>
          {showPanel && (
            <motion.div
              initial={{ x: 300 }}
              animate={{ x: 0 }}
              exit={{ x: 300 }}
              className="w-64 flex-shrink-0 border-l border-border/50 bg-background/50 backdrop-blur-sm overflow-hidden absolute md:relative right-0 top-0 bottom-0 z-30 md:z-auto"
            >
              <div className="p-2 border-b border-border/50 flex items-center justify-between">
                <span className="text-xs font-heading font-bold">TURRET ARSENAL</span>
                <Button variant="ghost" size="icon" className="w-6 h-6 md:hidden" onClick={() => setShowPanel(false)}>
                  <X className="w-3 h-3" />
                </Button>
              </div>
              <TurretPanel
                selectedTurret={selectedTurret}
                onSelectTurret={setSelectedTurret}
                gold={gameState?.gold || 0}
                currentWorld={wId}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Victory / Defeat Modal */}
      <VictoryModal
        show={!!showResult}
        result={showResult}
        isWin={resultType === 'win'}
        onRetry={() => {
          setShowResult(null);
          navigate(`/play/${wId}/${lId}`);
          window.location.reload();
        }}
        onContinue={() => {
          setShowResult(null);
          if (resultType === 'win' && lId < 20) {
            navigate(`/play/${wId}/${lId + 1}`);
            window.location.reload();
          } else {
            navigate('/worlds');
          }
        }}
      />
    </div>
  );
}