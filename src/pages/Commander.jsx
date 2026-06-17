import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { COMMANDER_CLASSES, RESEARCH_CATEGORIES, ELEMENTAL_COMBOS, DAILY_CHALLENGES } from '@/lib/gameData';
import { ArrowLeft, User, Swords, BookOpen, Beaker, Calendar, Sparkles, Star, ChevronRight, Zap, Shield, Brain, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import SpaceBackground from '@/components/game/SpaceBackground';

export default function Commander() {
  const [selectedClass, setSelectedClass] = useState('tactician');
  const classData = COMMANDER_CLASSES.find(c => c.id === selectedClass);

  const classIcons = { tactician: Target, engineer: Swords, psionic: Brain, warlord: Shield };

  return (
    <div className="min-h-screen relative">
      <SpaceBackground color={classData?.color || '#00d4ff'} count={2000} />

      <div className="relative z-10">
        <div className="flex items-center gap-3 p-4 border-b border-border/50 bg-background/60 backdrop-blur-sm sticky top-0 z-20">
          <Link to="/">
            <Button variant="ghost" size="icon"><ArrowLeft className="w-5 h-5" /></Button>
          </Link>
          <div>
            <h1 className="text-xl font-heading font-bold neon-text-purple">COMMANDER</h1>
            <p className="text-xs text-muted-foreground">Class, Skills, Research & Combos</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 py-6">
          <Tabs defaultValue="class">
            <TabsList className="w-full bg-card/60 border border-border mb-6">
              <TabsTrigger value="class" className="flex-1 font-heading text-xs">CLASS</TabsTrigger>
              <TabsTrigger value="research" className="flex-1 font-heading text-xs">RESEARCH</TabsTrigger>
              <TabsTrigger value="combos" className="flex-1 font-heading text-xs">COMBOS</TabsTrigger>
              <TabsTrigger value="daily" className="flex-1 font-heading text-xs">DAILY</TabsTrigger>
            </TabsList>

            {/* Commander Class */}
            <TabsContent value="class">
              <div className="grid grid-cols-2 gap-3 mb-6">
                {COMMANDER_CLASSES.map(cls => {
                  const Icon = classIcons[cls.id] || User;
                  const isSelected = selectedClass === cls.id;
                  return (
                    <motion.button
                      key={cls.id}
                      onClick={() => setSelectedClass(cls.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        isSelected ? 'shadow-lg' : 'opacity-60'
                      }`}
                      style={{
                        borderColor: isSelected ? cls.color : '#333',
                        background: `linear-gradient(135deg, ${cls.color}15, transparent)`,
                        boxShadow: isSelected ? `0 4px 20px ${cls.color}20` : 'none',
                      }}
                    >
                      <Icon className="w-8 h-8 mb-2" style={{ color: cls.color }} />
                      <div className="font-heading font-bold" style={{ color: cls.color }}>{cls.name}</div>
                      <p className="text-xs text-muted-foreground mt-1">{cls.desc}</p>
                      <div className="text-[10px] font-mono mt-2" style={{ color: cls.color }}>{cls.bonus}</div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Skill Tree */}
              {classData && (
                <div className="bg-card/60 backdrop-blur-sm border border-border rounded-xl p-4">
                  <h3 className="font-heading font-bold mb-3" style={{ color: classData.color }}>
                    {classData.name} Skill Tree
                  </h3>
                  <div className="space-y-2">
                    {classData.skills.map((skill, i) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3 bg-background/40 rounded-lg p-3"
                      >
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                          style={{ backgroundColor: classData.color + '20', color: classData.color, border: `1px solid ${classData.color}40` }}
                        >
                          {i + 1}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-heading">{skill}</div>
                          <div className="text-[10px] text-muted-foreground">Requires level {(i + 1) * 5}</div>
                        </div>
                        <div className="text-xs text-muted-foreground">🔒</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>

            {/* Research */}
            <TabsContent value="research">
              <div className="space-y-4">
                {RESEARCH_CATEGORIES.map(cat => (
                  <div key={cat.id} className="bg-card/60 backdrop-blur-sm border border-border rounded-xl p-4">
                    <h3 className="font-heading font-bold mb-3 text-primary">{cat.name}</h3>
                    <div className="space-y-2">
                      {cat.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-3 bg-background/40 rounded-lg p-2.5">
                          <div className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                            {i + 1}
                          </div>
                          <span className="text-sm flex-1">{item}</span>
                          <span className="text-[10px] text-muted-foreground">🔒</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Elemental Combos */}
            <TabsContent value="combos">
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground mb-4">
                  Combine different turret elements near each other to trigger powerful combo effects!
                </p>
                {Object.entries(ELEMENTAL_COMBOS).map(([key, combo]) => {
                  const [el1, el2] = key.split('+');
                  return (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-card/60 backdrop-blur-sm border border-border rounded-xl p-4"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded text-xs font-heading bg-primary/10 text-primary capitalize">{el1}</span>
                        <span className="text-muted-foreground">+</span>
                        <span className="px-2 py-0.5 rounded text-xs font-heading bg-accent/10 text-accent capitalize">{el2}</span>
                        <ChevronRight className="w-3 h-3 text-muted-foreground" />
                        <span className="font-heading font-bold text-sm text-yellow-400">{combo.name}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{combo.effect}</p>
                      <div className="text-[10px] font-mono mt-1 text-primary">Multiplier: {combo.multiplier}x</div>
                    </motion.div>
                  );
                })}
              </div>
            </TabsContent>

            {/* Daily Challenges */}
            <TabsContent value="daily">
              <div className="space-y-3">
                <div className="bg-card/60 backdrop-blur-sm border border-yellow-500/30 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-5 h-5 text-yellow-400" />
                    <span className="font-heading font-bold text-yellow-400">Today&apos;s Challenge</span>
                  </div>
                  <p className="text-sm">{DAILY_CHALLENGES[new Date().getDay()]}</p>
                  <div className="flex items-center gap-1 mt-2 text-xs text-yellow-400 font-mono">
                    <Sparkles className="w-3 h-3" /> Reward: 500 credits + 5 gems
                  </div>
                </div>

                {DAILY_CHALLENGES.map((challenge, i) => (
                  <div key={i} className="bg-card/60 backdrop-blur-sm border border-border/50 rounded-xl p-3 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted/30 flex items-center justify-center text-xs font-heading">
                      {i + 1}
                    </div>
                    <span className="text-sm flex-1">{challenge}</span>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}