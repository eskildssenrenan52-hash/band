import React, { useRef, useEffect, useCallback } from 'react';

const CELL_SIZE = 50;

export default function GameCanvas({ gameState, selectedTurret, onCellClick, worldColor = '#00d4ff' }) {
  const canvasRef = useRef(null);
  const frameRef = useRef(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !gameState) return;
    const ctx = canvas.getContext('2d');
    const { gridSize, path, placementGrid, turrets, enemies, projectiles, effects } = gameState;
    const w = gridSize * CELL_SIZE;
    const h = gridSize * CELL_SIZE;
    canvas.width = w;
    canvas.height = h;
    frameRef.current++;

    // Background
    ctx.fillStyle = '#080818';
    ctx.fillRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = 'rgba(0,212,255,0.06)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= gridSize; i++) {
      ctx.beginPath(); ctx.moveTo(i * CELL_SIZE, 0); ctx.lineTo(i * CELL_SIZE, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * CELL_SIZE); ctx.lineTo(w, i * CELL_SIZE); ctx.stroke();
    }

    // Path
    ctx.beginPath();
    ctx.moveTo(path[0].x * CELL_SIZE + CELL_SIZE/2, path[0].y * CELL_SIZE + CELL_SIZE/2);
    for (let i = 1; i < path.length; i++) {
      ctx.lineTo(path[i].x * CELL_SIZE + CELL_SIZE/2, path[i].y * CELL_SIZE + CELL_SIZE/2);
    }
    ctx.strokeStyle = worldColor + '40';
    ctx.lineWidth = CELL_SIZE * 0.8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    
    // Path glow
    ctx.strokeStyle = worldColor + '15';
    ctx.lineWidth = CELL_SIZE;
    ctx.stroke();

    // Path markings
    ctx.strokeStyle = worldColor + '30';
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 12]);
    ctx.beginPath();
    ctx.moveTo(path[0].x * CELL_SIZE + CELL_SIZE/2, path[0].y * CELL_SIZE + CELL_SIZE/2);
    for (let i = 1; i < path.length; i++) {
      ctx.lineTo(path[i].x * CELL_SIZE + CELL_SIZE/2, path[i].y * CELL_SIZE + CELL_SIZE/2);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Placement highlights
    if (selectedTurret) {
      placementGrid.forEach(cell => {
        if (!cell.isPath && !cell.hasTurret) {
          ctx.fillStyle = 'rgba(0,255,136,0.1)';
          ctx.fillRect(cell.x * CELL_SIZE + 2, cell.y * CELL_SIZE + 2, CELL_SIZE - 4, CELL_SIZE - 4);
          ctx.strokeStyle = 'rgba(0,255,136,0.3)';
          ctx.lineWidth = 1;
          ctx.strokeRect(cell.x * CELL_SIZE + 2, cell.y * CELL_SIZE + 2, CELL_SIZE - 4, CELL_SIZE - 4);
        }
      });
    }

    // Turrets
    turrets.forEach(t => {
      const cx = t.x * CELL_SIZE + CELL_SIZE/2;
      const cy = t.y * CELL_SIZE + CELL_SIZE/2;
      const size = CELL_SIZE * 0.35;
      const col = t.data.category?.color || '#00d4ff';

      // Base platform
      ctx.fillStyle = '#1a1a3a';
      ctx.strokeStyle = col + '80';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, size + 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Turret body
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, size);
      gradient.addColorStop(0, col);
      gradient.addColorStop(1, col + '44');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(cx, cy, size, 0, Math.PI * 2);
      ctx.fill();

      // Barrel
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t.rotation);
      ctx.fillStyle = col;
      ctx.fillRect(0, -3, size + 8, 6);
      ctx.restore();

      // Level indicator
      if (t.level > 1) {
        ctx.fillStyle = '#ffaa00';
        ctx.font = 'bold 10px Orbitron';
        ctx.textAlign = 'center';
        ctx.fillText(`★${t.level}`, cx, cy + size + 14);
      }

      // Range circle (when selected)
      if (selectedTurret && selectedTurret.id === t.data.id) {
        const range = t.data.range * (1 + (t.level - 1) * 0.15) * 0.8 * CELL_SIZE;
        ctx.strokeStyle = col + '30';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, range, 0, Math.PI * 2);
        ctx.stroke();
      }
    });

    // Enemies
    enemies.forEach(e => {
      const ex = e.pos.x * CELL_SIZE + CELL_SIZE/2;
      const ey = e.pos.y * CELL_SIZE + CELL_SIZE/2;
      const size = e.isBoss ? 18 : 10;

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.ellipse(ex + 2, ey + size + 2, size * 0.8, size * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();

      // Body
      const eColor = e.isBoss ? '#ff0066' : (e.slowFactor < 1 ? '#88ddff' : '#ff4444');
      const eGrad = ctx.createRadialGradient(ex, ey, 0, ex, ey, size);
      eGrad.addColorStop(0, '#ffffff');
      eGrad.addColorStop(0.3, eColor);
      eGrad.addColorStop(1, eColor + '44');
      ctx.fillStyle = eGrad;
      ctx.beginPath();
      if (e.isBoss) {
        // Boss shape - hexagon
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
          const px = ex + Math.cos(angle) * size;
          const py = ey + Math.sin(angle) * size;
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.closePath();
      } else {
        ctx.arc(ex, ey, size, 0, Math.PI * 2);
      }
      ctx.fill();

      // Glow for boss
      if (e.isBoss) {
        ctx.shadowColor = eColor;
        ctx.shadowBlur = 15;
        ctx.strokeStyle = eColor;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // HP bar
      const barW = size * 2.5;
      const barH = 4;
      const barX = ex - barW/2;
      const barY = ey - size - 8;
      ctx.fillStyle = '#220000';
      ctx.fillRect(barX, barY, barW, barH);
      const hpPct = Math.max(0, e.hp / e.maxHp);
      const hpColor = hpPct > 0.5 ? '#00ff88' : hpPct > 0.25 ? '#ffaa00' : '#ff0044';
      ctx.fillStyle = hpColor;
      ctx.fillRect(barX, barY, barW * hpPct, barH);
    });

    // Projectiles
    projectiles.forEach(p => {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 2;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(p.fromX * CELL_SIZE + CELL_SIZE/2, p.fromY * CELL_SIZE + CELL_SIZE/2);
      ctx.lineTo(p.toX * CELL_SIZE + CELL_SIZE/2, p.toY * CELL_SIZE + CELL_SIZE/2);
      ctx.stroke();
      ctx.shadowBlur = 0;
    });

    // Kill effects
    effects.forEach(ef => {
      if (ef.type === 'kill') {
        const pos = { x: ef.x, y: 0.5 }; // simplified
        ctx.fillStyle = ef.color + Math.floor(ef.timer * 500).toString(16).padStart(2,'0');
        ctx.font = 'bold 16px Orbitron';
        ctx.textAlign = 'center';
        ctx.fillText('💥', 300, 300 - (1 - ef.timer) * 20);
      }
    });

    // Start/End markers
    const startX = path[0].x * CELL_SIZE + CELL_SIZE/2;
    const startY = path[0].y * CELL_SIZE + CELL_SIZE/2;
    ctx.fillStyle = '#00ff88';
    ctx.font = 'bold 12px Orbitron';
    ctx.textAlign = 'center';
    ctx.fillText('START', startX, startY - 20);

    const endP = path[path.length - 1];
    const endX = endP.x * CELL_SIZE + CELL_SIZE/2;
    const endY = endP.y * CELL_SIZE + CELL_SIZE/2;
    ctx.fillStyle = '#ff0066';
    ctx.fillText('BASE', endX, endY - 20);

    // Base icon
    ctx.fillStyle = '#ff006644';
    ctx.beginPath();
    ctx.arc(endX, endY, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ff0066';
    ctx.lineWidth = 2;
    ctx.stroke();

  }, [gameState, selectedTurret, worldColor]);

  useEffect(() => {
    draw();
  }, [draw]);

  const handleClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const x = Math.floor((e.clientX - rect.left) * scaleX / CELL_SIZE);
    const y = Math.floor((e.clientY - rect.top) * scaleY / CELL_SIZE);
    onCellClick(x, y);
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleClick}
      className="w-full h-full cursor-crosshair rounded-lg border border-border"
      style={{ imageRendering: 'auto', maxHeight: '600px', aspectRatio: '1' }}
    />
  );
}