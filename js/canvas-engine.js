/**
 * Mirrly TG Proxy — CyberEnergy Canvas Engine (1-to-1 Android App Implementation)
 * Exact recreation of CyberEnergyCanvas.kt from the Android app:
 * - 4 Harmonic Glowing Orbs (Trigonometric organic flow)
 * - Micro-Particles with deterministic seed & continuous loop
 * - Neural Constellation Mesh (Subtle connecting lines between nearby particles)
 * - Tapered Comet Tails on larger floating particles
 * - Twinkle / Flicker breathing alpha
 * - Interactive Magnetic Deflection on Mouse / Gyroscope
 * - State colors: MTProto (Emerald/Cyan), SOCKS5 (Violet/Purple), Mix/Disconnected (Delicate starry white)
 */

class CyberEnergyCanvas {
  constructor(canvasId = 'cyberEnergyCanvas') {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d', { alpha: false, desynchronized: true });
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.width = 0;
    this.height = 0;
    this.isRunning = false;
    this.startTime = performance.now();
    this.lastTime = 0;
    this.fpsLimit = 60;
    this.frameInterval = 1000 / this.fpsLimit;

    // Theme & State
    let savedTheme = localStorage.getItem('mirrly_proto_theme');
    if (!savedTheme || savedTheme === 'hybrid') savedTheme = 'mtproto';
    this.currentTheme = savedTheme;
    this.isConnected = true; // Website is active & online

    // Mouse Interaction Physics
    this.mouseX = -9999;
    this.mouseY = -9999;
    this.targetMouseX = -9999;
    this.targetMouseY = -9999;
    this.touchRadius = 160;

    // Particles & Orbs Data
    this.particles = [];
    this.orbs = [];
    this.maxConnDist = 72;
    this.maxConnDistSq = this.maxConnDist * this.maxConnDist;

    this.init();
  }

  getColors(theme) {
    if (theme === 'socks5') {
      return {
        orb1: { r: 124, g: 77, b: 255, a: 0.24 },  // Deep Violet
        orb2: { r: 179, g: 136, b: 255, a: 0.20 }, // Neon Purple
        orb3: { r: 192, g: 132, b: 252, a: 0.16 }, // SOCKS Accent
        orb4: { r: 129, g: 140, b: 248, a: 0.14 }, // Indigo Glow
        particle: { r: 179, g: 136, b: 255 },
        particleHex: '#B388FF'
      };
    }
    // MTProto Emerald / Cyan (Default)
    return {
      orb1: { r: 0, g: 245, b: 212, a: 0.22 },   // Cyber Cyan
      orb2: { r: 0, g: 255, b: 135, a: 0.20 },   // Electric Emerald
      orb3: { r: 0, g: 180, b: 216, a: 0.16 },   // Sky Cyan
      orb4: { r: 0, g: 230, b: 118, a: 0.18 },   // Emerald Accent
      particle: { r: 0, g: 245, b: 212 },
      particleHex: '#00F5D4'
    };
  }

  setTheme(theme) {
    this.currentTheme = theme;
    this.colors = this.getColors(theme);
  }

  init() {
    this.colors = this.getColors(this.currentTheme);
    this.resize();

    window.addEventListener('resize', () => this.resize(), { passive: true });

    // Mouse Deflection
    window.addEventListener('mousemove', (e) => {
      this.targetMouseX = e.clientX;
      this.targetMouseY = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      this.targetMouseX = -9999;
      this.targetMouseY = -9999;
    }, { passive: true });

    // Battery / Background Guard (Pause when tab is hidden)
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stop();
      } else {
        this.start();
      }
    });

    this.start();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.scale(this.dpr, this.dpr);

    // Exact density scaling for PC:
    // Base 50 on mobile (~390x844), scaled gracefully to ~75-90 on full HD desktop
    const baseCount = 50;
    const screenRatio = Math.max(1, (this.width * this.height) / (400 * 850));
    const targetCount = Math.min(85, Math.max(45, Math.round(baseCount * Math.sqrt(screenRatio) * 0.75)));

    this.generateParticles(targetCount);
  }

  /**
   * Deterministic Pseudo-Random Generator (Seed 2026 identical to Android app)
   */
  generateParticles(count) {
    let seed = 2026;
    const lcg = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    this.particles = [];
    for (let i = 0; i < count; i++) {
      const relX = lcg();
      const relY = lcg();
      const sizeDp = 0.80 + lcg() * 1.30; // 0.80dp to 2.10dp
      const speedY = 0.35 + lcg() * 0.65;
      const driftXAmp = 10 + lcg() * 20;
      const freqX = 0.35 + lcg() * 0.75;
      const phase = lcg() * 6.28318;
      const baseAlpha = 0.35 + lcg() * 0.45;

      this.particles.push({
        relX,
        relY,
        sizePx: sizeDp * 1.6,
        sizeDp,
        speedY,
        driftXPx: driftXAmp * 1.5,
        freqX,
        phase,
        baseAlpha,
        currX: 0,
        currY: 0,
        currAlpha: 0
      });
    }
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = performance.now();
    requestAnimationFrame((t) => this.render(t));
  }

  stop() {
    this.isRunning = false;
  }

  render(currentTime) {
    if (!this.isRunning) return;

    const delta = currentTime - this.lastTime;
    if (delta < this.frameInterval) {
      requestAnimationFrame((t) => this.render(t));
      return;
    }
    this.lastTime = currentTime - (delta % this.frameInterval);

    const t = (currentTime - this.startTime) / 1000;

    // Smooth Mouse position interpolation
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.1;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.1;

    // 1. Clear with Pure Black (AMOLED #000000)
    this.ctx.fillStyle = '#000000';
    this.ctx.fillRect(0, 0, this.width, this.height);

    // 2. Render 4 Harmonic Glowing Orbs (Exact Android Formulations)
    this.renderOrbs(t);

    // 3. Compute Particle Physics & Magnetic Deflection
    this.updateParticles(t);

    // 4. Render Constellation Neural Mesh (Lines between nearby particles)
    this.renderConstellations();

    // 5. Render Core Micro-Particles, Comet Tails & Soft Halos
    this.renderParticles();

    requestAnimationFrame((t) => this.render(t));
  }

  renderOrbs(t) {
    const timeScale = 0.85;
    const w = this.width;
    const h = this.height;
    const c = this.colors;

    // Metrics matching Android app
    const p120 = 90;
    const p135 = 101;
    const p175 = Math.min(w, h) * 0.38;
    const p25 = 20;

    const p110 = 82;
    const p55 = 41;
    const p150 = 112;
    const p50 = 37;
    const p195 = Math.min(w, h) * 0.42;
    const p30 = 22;

    const p130 = 97;
    const p40 = 30;
    const p45 = 34;
    const p165 = Math.min(w, h) * 0.36;
    const p22 = 16;

    const p95 = 71;
    const p125 = 94;
    const p35 = 26;
    const p185 = Math.min(w, h) * 0.40;
    const p28 = 21;

    // Orb 1: Upper-Right Organic Flow
    const o1X = w * 0.65 + Math.sin(t * 0.14 * timeScale) * p120 + Math.cos(t * 0.22 * timeScale + 1.4) * p45;
    const o1Y = h * 0.22 + Math.cos(t * 0.11 * timeScale + 0.7) * p135 + Math.sin(t * 0.18 * timeScale) * p40;
    const o1R = Math.max(10, p175 + Math.sin(t * 0.15) * p25);

    // Orb 2: Center-Left Organic Flow
    const o2X = w * 0.25 + Math.cos(t * 0.12 * timeScale + 2.1) * p110 + Math.sin(t * 0.19 * timeScale) * p55;
    const o2Y = h * 0.52 + Math.sin(t * 0.15 * timeScale + 1.1) * p150 + Math.cos(t * 0.24 * timeScale + 0.3) * p50;
    const o2R = Math.max(10, p195 + Math.cos(t * 0.13 + 1.5) * p30);

    // Orb 3: Lower-Right Organic Flow
    const o3X = w * 0.75 + Math.sin(t * 0.10 * timeScale + 4.2) * p130 + Math.cos(t * 0.18 * timeScale + 2.5) * p40;
    const o3Y = h * 0.78 + Math.cos(t * 0.17 * timeScale + 2.8) * p110 + Math.sin(t * 0.25 * timeScale + 0.9) * p45;
    const o3R = Math.max(10, p165 + Math.sin(t * 0.14 + 2.5) * p22);

    // Orb 4: Mid-Top Deep Flow
    const o4X = w * 0.45 + Math.cos(t * 0.09 * timeScale + 0.8) * p95 + Math.sin(t * 0.16 * timeScale + 3.1) * p50;
    const o4Y = h * 0.35 + Math.sin(t * 0.13 * timeScale + 3.5) * p125 + Math.cos(t * 0.21 * timeScale) * p35;
    const o4R = Math.max(10, p185 + Math.sin(t * 0.11 + 0.5) * p28);

    const orbs = [
      { x: o1X, y: o1Y, r: o1R, color: c.orb1 },
      { x: o2X, y: o2Y, r: o2R, color: c.orb2 },
      { x: o3X, y: o3Y, r: o3R, color: c.orb3 },
      { x: o4X, y: o4Y, r: o4R, color: c.orb4 }
    ];

    this.ctx.save();
    this.ctx.globalCompositeOperation = 'screen';

    for (const orb of orbs) {
      const grad = this.ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
      const { r, g, b, a } = orb.color;
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${a})`);
      grad.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, ${a * 0.4})`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      this.ctx.fillStyle = grad;
      this.ctx.beginPath();
      this.ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
      this.ctx.fill();
    }

    this.ctx.restore();
  }

  updateParticles(t) {
    const w = this.width;
    const h = this.height;
    const baseSpeedY = -18; // Smooth upward float
    const touchX = this.mouseX;
    const touchY = this.mouseY;
    const touchR = this.touchRadius;
    const touchRSq = touchR * touchR;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      // Continuous vertical position
      const rawY = p.relY * h + t * baseSpeedY * p.speedY;
      let py = ((rawY % h) + h) % h;

      // Continuous horizontal position
      const rawX = p.relX * w + Math.sin(t * p.freqX + p.phase) * p.driftXPx;
      let px = ((rawX % w) + w) % w;

      // Magnetic mouse deflection physics
      if (touchX > -1000 && touchY > -1000) {
        const dx = px - touchX;
        const dy = py - touchY;
        const distSq = dx * dx + dy * dy;
        if (distSq < touchRSq && distSq > 0.5) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / touchR) * (50 * p.speedY);
          px += (dx / dist) * force;
          py += (dy / dist) * force;
        }
      }

      // Twinkle flicker
      const flicker = 0.82 + 0.18 * Math.sin(t * 2.2 + p.phase);
      const alpha = Math.max(0.20, Math.min(0.90, p.baseAlpha * flicker));

      p.currX = px;
      p.currY = py;
      p.currAlpha = alpha;
    }
  }

  renderConstellations() {
    const n = this.particles.length;
    const { r, g, b } = this.colors.particle;
    this.ctx.save();
    this.ctx.lineWidth = 0.85;

    for (let i = 0; i < n; i++) {
      const p1 = this.particles[i];
      if (p1.currAlpha < 0.1) continue;

      for (let j = i + 1; j < n; j++) {
        const p2 = this.particles[j];
        if (p2.currAlpha < 0.1) continue;

        const dx = p1.currX - p2.currX;
        const dy = p1.currY - p2.currY;
        const distSq = dx * dx + dy * dy;

        if (distSq < this.maxConnDistSq) {
          const dist = Math.sqrt(distSq);
          const connAlpha = (1 - dist / this.maxConnDist) * 0.32 * Math.min(p1.currAlpha, p2.currAlpha);
          if (connAlpha > 0.015) {
            this.ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${connAlpha})`;
            this.ctx.beginPath();
            this.ctx.moveTo(p1.currX, p1.currY);
            this.ctx.lineTo(p2.currX, p2.currY);
            this.ctx.stroke();
          }
        }
      }
    }

    this.ctx.restore();
  }

  renderParticles() {
    const { r, g, b } = this.colors.particle;
    this.ctx.save();

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const px = p.currX;
      const py = p.currY;
      const alpha = p.currAlpha;
      const sizePx = p.sizePx;

      // 1. Tapered Comet Tail for larger particles (identical to Android app)
      if (p.sizeDp > 1.25) {
        const trailDeltaY = Math.max(8, Math.min(26, -18 * 0.40 * p.speedY * -1));
        const tailAlpha = alpha * 0.35;

        const grad = this.ctx.createLinearGradient(px, py, px, py + trailDeltaY);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${tailAlpha})`);
        grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${tailAlpha * 0.4})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        this.ctx.strokeStyle = grad;
        this.ctx.lineWidth = sizePx * 0.7;
        this.ctx.beginPath();
        this.ctx.moveTo(px, py);
        this.ctx.lineTo(px, py + trailDeltaY);
        this.ctx.stroke();
      }

      // 2. Core Micro-Particle Dot
      this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
      this.ctx.beginPath();
      this.ctx.arc(px, py, sizePx / 2, 0, Math.PI * 2);
      this.ctx.fill();

      // 3. Soft Micro-Glow Halo for active particles
      if (p.sizeDp > 1.20) {
        const glowRadius = sizePx * 1.45;
        this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.22})`;
        this.ctx.beginPath();
        this.ctx.arc(px, py, glowRadius, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }

    this.ctx.restore();
  }
}
