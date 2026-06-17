// Game Engine - Core game logic
import { getEnemyForWave, ELEMENTAL_COMBOS } from './gameData';

export class GameEngine {
  constructor(worldId, levelId, onUpdate, onWaveComplete, onGameOver, onWin) {
    this.worldId = worldId;
    this.levelId = levelId;
    this.onUpdate = onUpdate;
    this.onWaveComplete = onWaveComplete;
    this.onGameOver = onGameOver;
    this.onWin = onWin;
    
    this.baseHP = 100;
    this.maxBaseHP = 100;
    this.gold = 200 + (worldId - 1) * 50;
    this.wave = 0;
    this.maxWaves = 50;
    this.score = 0;
    this.enemiesKilled = 0;
    this.totalDamage = 0;
    this.isRunning = false;
    this.isPaused = false;
    this.speed = 1;
    this.turrets = [];
    this.enemies = [];
    this.projectiles = [];
    this.effects = [];
    this.waveInProgress = false;
    this.spawnTimer = 0;
    this.enemiesToSpawn = 0;
    this.currentWaveData = null;
    this.lastTime = 0;
    this.animFrame = null;
    this.comboEffects = [];
    
    // Path waypoints (grid-based)
    this.gridSize = 12;
    this.path = this.generatePath();
    this.placementGrid = this.generatePlacementGrid();
  }

  generatePath() {
    // S-curve path through the map
    const pts = [];
    pts.push({x: 0, y: 2});
    pts.push({x: 3, y: 2});
    pts.push({x: 3, y: 5});
    pts.push({x: 7, y: 5});
    pts.push({x: 7, y: 2});
    pts.push({x: 9, y: 2});
    pts.push({x: 9, y: 8});
    pts.push({x: 3, y: 8});
    pts.push({x: 3, y: 10});
    pts.push({x: 11, y: 10});
    return pts;
  }

  generatePlacementGrid() {
    const grid = [];
    const pathCells = new Set();
    // Mark path cells
    for (let i = 0; i < this.path.length - 1; i++) {
      const a = this.path[i], b = this.path[i+1];
      const dx = Math.sign(b.x - a.x), dy = Math.sign(b.y - a.y);
      let cx = a.x, cy = a.y;
      while (cx !== b.x || cy !== b.y) {
        pathCells.add(`${cx},${cy}`);
        cx += dx; cy += dy;
      }
      pathCells.add(`${b.x},${b.y}`);
    }
    for (let y = 0; y < this.gridSize; y++) {
      for (let x = 0; x < this.gridSize; x++) {
        grid.push({ x, y, isPath: pathCells.has(`${x},${y}`), hasTurret: false });
      }
    }
    return grid;
  }

  getPathLength() {
    let len = 0;
    for (let i = 0; i < this.path.length - 1; i++) {
      const dx = this.path[i+1].x - this.path[i].x;
      const dy = this.path[i+1].y - this.path[i].y;
      len += Math.sqrt(dx*dx + dy*dy);
    }
    return len;
  }

  getPositionOnPath(progress) {
    const totalLen = this.getPathLength();
    let targetDist = progress * totalLen;
    let accumulated = 0;
    for (let i = 0; i < this.path.length - 1; i++) {
      const dx = this.path[i+1].x - this.path[i].x;
      const dy = this.path[i+1].y - this.path[i].y;
      const segLen = Math.sqrt(dx*dx + dy*dy);
      if (accumulated + segLen >= targetDist) {
        const t = (targetDist - accumulated) / segLen;
        return {
          x: this.path[i].x + dx * t,
          y: this.path[i].y + dy * t,
        };
      }
      accumulated += segLen;
    }
    return this.path[this.path.length - 1];
  }

  placeTurret(gridX, gridY, turretData) {
    const cell = this.placementGrid.find(c => c.x === gridX && c.y === gridY);
    if (!cell || cell.isPath || cell.hasTurret) return false;
    if (this.gold < turretData.cost) return false;
    
    this.gold -= turretData.cost;
    cell.hasTurret = true;
    
    this.turrets.push({
      id: Date.now() + Math.random(),
      x: gridX,
      y: gridY,
      data: turretData,
      level: 1,
      cooldown: 0,
      specialCooldown: 0,
      kills: 0,
      totalDamage: 0,
      rotation: 0,
      targetId: null,
    });
    return true;
  }

  upgradeTurret(turretId) {
    const turret = this.turrets.find(t => t.id === turretId);
    if (!turret || turret.level >= turret.data.maxLevel) return false;
    const cost = Math.floor(turret.data.cost * turret.data.upgradeCostMultiplier * turret.level);
    if (this.gold < cost) return false;
    this.gold -= cost;
    turret.level++;
    return true;
  }

  sellTurret(turretId) {
    const idx = this.turrets.findIndex(t => t.id === turretId);
    if (idx === -1) return false;
    const turret = this.turrets[idx];
    this.gold += Math.floor(turret.data.cost * 0.6 * turret.level);
    const cell = this.placementGrid.find(c => c.x === turret.x && c.y === turret.y);
    if (cell) cell.hasTurret = false;
    this.turrets.splice(idx, 1);
    return true;
  }

  startWave() {
    if (this.waveInProgress || this.wave >= this.maxWaves) return;
    this.wave++;
    this.waveInProgress = true;
    this.currentWaveData = getEnemyForWave(this.worldId, this.wave);
    this.enemiesToSpawn = this.currentWaveData.count;
    this.spawnTimer = 0;
  }

  spawnEnemy() {
    if (this.enemiesToSpawn <= 0) return;
    const wd = this.currentWaveData;
    this.enemies.push({
      id: Date.now() + Math.random(),
      hp: wd.hp,
      maxHp: wd.hp,
      speed: wd.speed,
      armor: wd.armor,
      progress: 0,
      name: wd.name,
      isBoss: wd.isBoss,
      reward: wd.reward,
      effects: [],
      type: wd.type,
      slowFactor: 1,
      slowTimer: 0,
    });
    this.enemiesToSpawn--;
  }

  start() {
    this.isRunning = true;
    this.lastTime = performance.now();
    this.loop();
  }

  stop() {
    this.isRunning = false;
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
  }

  togglePause() {
    this.isPaused = !this.isPaused;
  }

  setSpeed(s) {
    this.speed = s;
  }

  loop() {
    if (!this.isRunning) return;
    const now = performance.now();
    const dt = Math.min((now - this.lastTime) / 1000, 0.1) * this.speed;
    this.lastTime = now;
    
    if (!this.isPaused) {
      this.update(dt);
    }
    
    this.onUpdate(this.getState());
    this.animFrame = requestAnimationFrame(() => this.loop());
  }

  update(dt) {
    // Spawn enemies
    if (this.waveInProgress && this.enemiesToSpawn > 0) {
      this.spawnTimer += dt;
      const spawnInterval = this.currentWaveData.isBoss ? 2 : 0.4;
      if (this.spawnTimer >= spawnInterval) {
        this.spawnTimer = 0;
        this.spawnEnemy();
      }
    }

    // Move enemies
    this.enemies.forEach(e => {
      if (e.slowTimer > 0) { e.slowTimer -= dt; }
      else { e.slowFactor = 1; }
      const moveSpeed = e.speed * e.slowFactor * 0.03;
      e.progress += moveSpeed * dt;
      
      if (e.progress >= 1) {
        const dmg = e.isBoss ? 20 : 5;
        this.baseHP -= dmg;
        e.hp = 0;
      }
    });

    // Remove dead or escaped enemies
    this.enemies = this.enemies.filter(e => {
      if (e.hp <= 0 && e.progress < 1) {
        this.gold += e.reward;
        this.score += e.reward * 2;
        this.enemiesKilled++;
        this.effects.push({ type: 'kill', x: e.progress, timer: 0.5, color: e.isBoss ? '#ff0066' : '#00ff88' });
        return false;
      }
      if (e.progress >= 1) return false;
      return true;
    });

    // Turret targeting and shooting
    this.turrets.forEach(t => {
      t.cooldown = Math.max(0, t.cooldown - dt);
      const levelBonus = 1 + (t.level - 1) * 0.15;
      const range = t.data.range * levelBonus * 0.8;
      
      // Find target
      let target = null;
      let minDist = Infinity;
      this.enemies.forEach(e => {
        const pos = this.getPositionOnPath(e.progress);
        const dx = pos.x - t.x, dy = pos.y - t.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist <= range && dist < minDist) {
          target = e;
          minDist = dist;
        }
      });

      if (target) {
        const tpos = this.getPositionOnPath(target.progress);
        t.rotation = Math.atan2(tpos.y - t.y, tpos.x - t.x);
        
        if (t.cooldown <= 0) {
          const dmg = t.data.dmg * levelBonus;
          const actualDmg = Math.max(1, dmg - target.armor);
          target.hp -= actualDmg;
          t.totalDamage += actualDmg;
          this.totalDamage += actualDmg;
          t.cooldown = 1 / t.data.rate;

          // Projectile visual
          this.projectiles.push({
            fromX: t.x, fromY: t.y,
            toX: tpos.x, toY: tpos.y,
            color: t.data.category.color,
            timer: 0.15,
          });

          // Apply special effects based on category
          if (t.data.cat === 'cryo') {
            target.slowFactor = 0.5;
            target.slowTimer = 2;
          }
          if (t.data.cat === 'fire') {
            target.effects.push({ type: 'burn', dmg: dmg * 0.3, timer: 3 });
          }
        }
      }
    });

    // Apply enemy effects (burn etc)
    this.enemies.forEach(e => {
      e.effects = e.effects.filter(eff => {
        eff.timer -= dt;
        if (eff.type === 'burn') e.hp -= eff.dmg * dt;
        return eff.timer > 0;
      });
    });

    // Animate projectiles
    this.projectiles = this.projectiles.filter(p => {
      p.timer -= dt;
      return p.timer > 0;
    });

    // Animate effects
    this.effects = this.effects.filter(ef => {
      ef.timer -= dt;
      return ef.timer > 0;
    });

    // Check wave complete
    if (this.waveInProgress && this.enemiesToSpawn <= 0 && this.enemies.length === 0) {
      this.waveInProgress = false;
      if (this.wave >= this.maxWaves) {
        this.onWin({ score: this.score, kills: this.enemiesKilled, damage: this.totalDamage, stars: this.calculateStars() });
      } else {
        this.onWaveComplete(this.wave);
      }
    }

    // Game over
    if (this.baseHP <= 0) {
      this.baseHP = 0;
      this.isRunning = false;
      this.onGameOver({ wave: this.wave, score: this.score, kills: this.enemiesKilled });
    }
  }

  calculateStars() {
    if (this.baseHP >= this.maxBaseHP) return 3;
    if (this.baseHP >= this.maxBaseHP * 0.5) return 2;
    return 1;
  }

  getState() {
    return {
      baseHP: this.baseHP,
      maxBaseHP: this.maxBaseHP,
      gold: this.gold,
      wave: this.wave,
      maxWaves: this.maxWaves,
      score: this.score,
      enemiesKilled: this.enemiesKilled,
      isRunning: this.isRunning,
      isPaused: this.isPaused,
      speed: this.speed,
      waveInProgress: this.waveInProgress,
      turrets: this.turrets.map(t => ({
        ...t,
        data: { ...t.data },
      })),
      enemies: this.enemies.map(e => ({
        ...e,
        pos: this.getPositionOnPath(e.progress),
      })),
      projectiles: [...this.projectiles],
      effects: [...this.effects],
      path: this.path,
      placementGrid: this.placementGrid,
      gridSize: this.gridSize,
    };
  }
}