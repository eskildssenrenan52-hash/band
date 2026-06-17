import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play, BookOpen, Settings, Trophy, Swords, Zap, Shield, Star, ChevronRight, Sparkles, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SpaceBackground from '@/components/game/SpaceBackground';

const features = [
  { icon: Swords, title: '105 Turrets', desc: '10 categories with unique abilities', color: '#00d4ff' },
  { icon: Zap, title: '10 Worlds', desc: '200 levels, 10000 waves total', color: '#ff00aa' },
  { icon: Shield, title: 'Boss Fights', desc: 'Epic bosses every 10 levels', color: '#aa00ff' },
  { icon: Trophy, title: 'Prestige', desc: 'Rebirth system for infinite progression', color: '#ffaa00' },
];

export default function Home() {
  const [glitch, setGlitch] = useState(false);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <SpaceBackground color="#00d4ff" count={2000} />

      {/* Gradient overlays */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-background to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-12">
        {/* Logo / Title */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="text-center mb-8"
        >
          {/* Orbiting ring */}
          <div className="relative inline-block mb-6">
            <motion.div
              className="w-28 h-28 rounded-full border-2 border-primary/30 flex items-center justify-center mx-auto relative"
              style={{ boxShadow: '0 0 30px rgba(0,212,255,0.2), inset 0 0 30px rgba(0,212,255,0.1)' }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary" style={{ boxShadow: '0 0 10px #00d4ff' }} />
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-2"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent" style={{ boxShadow: '0 0 10px #ff00aa' }} />
              </motion.div>
              <Swords className="w-12 h-12 text-primary" />
            </motion.div>
          </div>

          <h1 className={`text-5xl md:text-7xl font-display font-black tracking-wider mb-3 ${glitch ? 'neon-text-magenta' : 'neon-text-cyan'}`}
            style={{ transition: 'text-shadow 0.1s' }}
          >
            NEXUS TD
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl font-body text-muted-foreground tracking-widest uppercase"
          >
            Defend the Future
          </motion.p>
        </motion.div>

        {/* Play Button */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 150 }}
          className="mb-10"
        >
          <Link to="/worlds">
            <Button
              size="lg"
              className="px-12 py-7 text-xl font-heading font-bold rounded-xl bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/30 transition-all gap-3 group"
            >
              <Play className="w-7 h-7 group-hover:scale-110 transition-transform" />
              PLAY
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl w-full mb-10">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="bg-card/60 backdrop-blur-sm border border-border rounded-xl p-4 text-center hover:border-primary/30 transition-all group"
            >
              <f.icon className="w-8 h-8 mx-auto mb-2 group-hover:scale-110 transition-transform" style={{ color: f.color }} />
              <div className="text-sm font-heading font-bold">{f.title}</div>
              <div className="text-[11px] text-muted-foreground">{f.desc}</div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Navigation */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex gap-3 flex-wrap justify-center"
        >
          <Link to="/arsenal">
            <Button variant="outline" className="font-heading gap-2">
              <BookOpen className="w-4 h-4" /> Arsenal
            </Button>
          </Link>
          <Link to="/achievements">
            <Button variant="outline" className="font-heading gap-2">
              <Trophy className="w-4 h-4" /> Achievements
            </Button>
          </Link>
          <Link to="/commander">
            <Button variant="outline" className="font-heading gap-2">
              <User className="w-4 h-4" /> Commander
            </Button>
          </Link>
        </motion.div>

        {/* Version info */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ delay: 1.2 }}
          className="mt-8 text-xs font-mono text-muted-foreground"
        >
          v2.0.0 // NEXUS TD CORE ENGINE
        </motion.p>
      </div>
    </div>
  );
}