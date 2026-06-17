import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

function hexToRgba(hex, alpha) {
  if (!hex || !hex.startsWith('#')) return hex;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  if (isNaN(r) || isNaN(g) || isNaN(b)) return hex;
  return `rgba(${r},${g},${b},${alpha})`;
}

function createNebulaTexture(color, size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, color);
  gradient.addColorStop(0.3, hexToRgba(color, 0.53));
  gradient.addColorStop(0.7, hexToRgba(color, 0.07));
  gradient.addColorStop(1, 'transparent');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

export default function SpaceBackground({ color = '#00d4ff', count = 2000 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 30;

    // ====== Deep starfield ======
    const starsGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(count * 3);
    const starSizes = new Float32Array(count);
    const starColors = new Float32Array(count * 3);

    const baseColor = new THREE.Color(color);
    for (let i = 0; i < count; i++) {
      // Sphere distribution
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 20 + Math.random() * 80;
      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = radius * Math.cos(phi) - 40;

      starSizes[i] = Math.random() * 0.15 + 0.02;

      const tint = baseColor.clone();
      tint.offsetHSL((Math.random() - 0.5) * 0.1, 0, (Math.random() - 0.5) * 0.3);
      starColors[i * 3] = tint.r;
      starColors[i * 3 + 1] = tint.g;
      starColors[i * 3 + 2] = tint.b;
    }
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starsGeo.setAttribute('size', new THREE.BufferAttribute(starSizes, 1));
    starsGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starsMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0.9,
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    // ====== Bright star clusters (nebulae) ======
    const nebulaGroup = new THREE.Group();
    const nebulaColors = [color, '#ffffff', color];
    for (let n = 0; n < 6; n++) {
      const nebulaSize = 256;
      const nebulaTex = createNebulaTexture(nebulaColors[n % nebulaColors.length], nebulaSize);
      const nebulaMat = new THREE.SpriteMaterial({
        map: nebulaTex,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        opacity: 0.15 + Math.random() * 0.25,
        transparent: true,
      });
      const nebula = new THREE.Sprite(nebulaMat);
      nebula.position.set(
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 30,
        -30 - Math.random() * 40
      );
      nebula.scale.set(15 + Math.random() * 20, 10 + Math.random() * 15, 1);
      nebulaGroup.add(nebula);
    }
    scene.add(nebulaGroup);

    // ====== Orbiting particles ring ======
    const ringGeo = new THREE.BufferGeometry();
    const ringCount = 500;
    const ringPositions = new Float32Array(ringCount * 3);
    const ringRadius = 15;
    for (let i = 0; i < ringCount; i++) {
      const angle = (i / ringCount) * Math.PI * 2;
      const r = ringRadius + (Math.random() - 0.5) * 3;
      ringPositions[i * 3] = Math.cos(angle) * r;
      ringPositions[i * 3 + 1] = Math.sin(angle) * r * 0.3;
      ringPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }
    ringGeo.setAttribute('position', new THREE.BufferAttribute(ringPositions, 3));
    const ringMat = new THREE.PointsMaterial({
      size: 0.08,
      color: new THREE.Color(color),
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0.6,
    });
    const ring = new THREE.Points(ringGeo, ringMat);
    ring.position.set(8, 3, -35);
    scene.add(ring);

    // Second ring (different angle)
    const ring2 = ring.clone();
    ring2.rotation.x = Math.PI / 2.5;
    ring2.rotation.y = Math.PI / 4;
    ring2.position.set(-10, -2, -45);
    ring2.material = ring2.material.clone();
    ring2.material.opacity = 0.4;
    ring2.material.color = new THREE.Color(color).multiplyScalar(0.5);
    scene.add(ring2);

    // ====== Central glowing sphere ======
    const glowGeo = new THREE.SphereGeometry(1.2, 32, 32);
    const glowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.15,
    });
    const glowSphere = new THREE.Mesh(glowGeo, glowMat);
    glowSphere.position.set(8, 3, -35);
    scene.add(glowSphere);

    // Outer glow
    const outerGlowGeo = new THREE.SphereGeometry(2.5, 32, 32);
    const outerGlowMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.04,
    });
    const outerGlow = new THREE.Mesh(outerGlowGeo, outerGlowMat);
    outerGlow.position.copy(glowSphere.position);
    scene.add(outerGlow);

    // ====== Shooting stars ======
    const shootingStars = [];
    const maxShootingStars = 3;

    function createShootingStar() {
      const length = 2 + Math.random() * 4;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([
        0, 0, 0,
        -length, 0, 0
      ]), 3));
      const mat = new THREE.LineBasicMaterial({
        color: new THREE.Color('#ffffff'),
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const line = new THREE.Line(geo, mat);
      const angle = Math.random() * Math.PI * 2;
      line.position.set(Math.cos(angle) * 30, (Math.random() - 0.5) * 20, -20);
      line.rotation.z = -0.5 + Math.random();
      const speed = 0.05 + Math.random() * 0.2;
      scene.add(line);
      return { mesh: line, speed, life: 0, maxLife: 200 + Math.random() * 300 };
    }

    // ====== Ambient light particles near camera ======
    const nearGeo = new THREE.BufferGeometry();
    const nearCount = 200;
    const nearPositions = new Float32Array(nearCount * 3);
    for (let i = 0; i < nearCount; i++) {
      nearPositions[i * 3] = (Math.random() - 0.5) * 40;
      nearPositions[i * 3 + 1] = (Math.random() - 0.5) * 25;
      nearPositions[i * 3 + 2] = -5 - Math.random() * 20;
    }
    nearGeo.setAttribute('position', new THREE.BufferAttribute(nearPositions, 3));
    const nearMat = new THREE.PointsMaterial({
      size: 0.04,
      color: new THREE.Color(color).multiplyScalar(0.7),
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0.4,
    });
    const nearStars = new THREE.Points(nearGeo, nearMat);
    scene.add(nearStars);

    // ====== Animation loop ======
    let animId;
    let time = 0;

    function animate() {
      animId = requestAnimationFrame(animate);
      time += 0.003;

      // Slow rotation of starfield
      stars.rotation.y += 0.0003;
      stars.rotation.x += 0.0001;

      // Ring rotation
      ring.rotation.z += 0.002;
      ring2.rotation.z -= 0.0015;
      ring2.rotation.y += 0.001;

      // Nebula drift
      nebulaGroup.rotation.y += 0.0002;
      nebulaGroup.rotation.x += 0.0001;

      // Near stars drift
      nearStars.rotation.y -= 0.0008;
      nearStars.rotation.x += 0.0004;

      // Pulsing glow
      const pulse = 1 + Math.sin(time * 2) * 0.15;
      glowSphere.scale.setScalar(pulse);
      outerGlow.scale.setScalar(pulse * 1.1);
      glowMat.opacity = 0.12 + Math.sin(time * 1.5) * 0.04;
      outerGlowMat.opacity = 0.03 + Math.sin(time * 2) * 0.02;

      // Shooting stars
      if (shootingStars.length < maxShootingStars && Math.random() < 0.005) {
        shootingStars.push(createShootingStar());
      }
      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.life++;
        ss.mesh.position.x += Math.cos(ss.mesh.rotation.z) * ss.speed;
        ss.mesh.position.y += Math.sin(ss.mesh.rotation.z) * ss.speed;
        ss.mesh.material.opacity = Math.max(0, 1 - ss.life / ss.maxLife);
        if (ss.life > ss.maxLife) {
          scene.remove(ss.mesh);
          ss.mesh.geometry.dispose();
          ss.mesh.material.dispose();
          shootingStars.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    }
    animate();

    // Resize
    function onResize() {
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      // Cleanup geometries and materials
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (obj.material.map) obj.material.map.dispose();
          obj.material.dispose();
        }
      });
    };
  }, [color, count]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}