/**
 * PixelDev UI V2.0 — Deterministic Visual Effects & Particle Engine
 * Dust clouds, impact bursts, sparks, speed lines, and flying digital documents.
 */

import { clamp, lerp, mulberry32 } from './math.js';

export class DeterministicVFX {
  constructor() {
    this.dustPuffs = [];
    this.sparks = [];
    this.files = [];
    this.stars = [];
  }

  /**
   * Generates a fixed dust puff burst anchored to an event timestamp `t0` and world position `(x, y)`.
   */
  addDustBurst(t0, x, y, count = 8, dirX = -1, seed = 101) {
    const rnd = mulberry32(seed);
    for (let i = 0; i < count; i++) {
      this.dustPuffs.push({
        t0,
        dur: 0.45 + rnd() * 0.35,
        x0: x + (rnd() - 0.5) * 24,
        y0: y - rnd() * 14,
        vx: dirX * (60 + rnd() * 170) + (rnd() - 0.5) * 60,
        vy: -30 - rnd() * 120,
        r0: 10 + rnd() * 14,
        color: rnd() > 0.35 ? 'rgba(203, 213, 225, 0.72)' : 'rgba(56, 189, 248, 0.52)'
      });
    }
  }

  addSparks(t0, x, y, count = 14, color = '#FACC15', seed = 202) {
    const rnd = mulberry32(seed);
    for (let i = 0; i < count; i++) {
      const ang = rnd() * Math.PI * 2;
      const spd = 160 + rnd() * 340;
      this.sparks.push({
        t0,
        dur: 0.35 + rnd() * 0.3,
        x0: x,
        y0: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 90,
        size: 4 + rnd() * 5,
        color
      });
    }
  }

  addImpactStar(t0, x, y, color = '#FDE047') {
    this.stars.push({ t0, dur: 0.38, x, y, color });
  }

  /**
   * Draws all deterministic effects active at time `t` inside the active camera transform.
   */
  drawWorldSpace(ctx, t, groundY) {
    // Dust puffs
    for (const d of this.dustPuffs) {
      const age = t - d.t0;
      if (age < 0 || age > d.dur) continue;
      const u = age / d.dur;
      const x = d.x0 + d.vx * age * (1 - 0.35 * u);
      const y = Math.min(groundY, d.y0 + d.vy * age + 180 * age * age);
      const r = d.r0 * (1 + u * 1.45);
      ctx.save();
      ctx.globalAlpha = 1 - u * u;
      ctx.fillStyle = d.color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Sparks
    for (const s of this.sparks) {
      const age = t - s.t0;
      if (age < 0 || age > s.dur) continue;
      const u = age / s.dur;
      const x = s.x0 + s.vx * age;
      const y = s.y0 + s.vy * age + 560 * age * age;
      ctx.save();
      ctx.globalAlpha = 1 - u;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(x, y, s.size * (1 - 0.4 * u), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Comic impact starburst
    for (const st of this.stars) {
      const age = t - st.t0;
      if (age < 0 || age > st.dur) continue;
      const u = age / st.dur;
      const rad = lerp(24, 95, Math.sin(u * Math.PI * 0.6));
      ctx.save();
      ctx.translate(st.x, st.y);
      ctx.globalAlpha = 1 - u;
      ctx.fillStyle = st.color;
      ctx.strokeStyle = '#0D1326';
      ctx.lineWidth = 4;
      ctx.beginPath();
      const spikes = 10;
      for (let i = 0; i < spikes * 2; i++) {
        const rr = i % 2 === 0 ? rad : rad * 0.46;
        const a = (i * Math.PI) / spikes;
        if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }
}

/**
 * Draws screen-space radial speed lines during high-velocity chase/launch segments.
 */
export function drawSpeedLines(ctx, w, h, t, intensity = 0.5) {
  if (intensity <= 0.02) return;
  ctx.save();
  ctx.strokeStyle = `rgba(125, 211, 252, ${0.28 * intensity})`;
  ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const seed = (i * 137.5) % 360;
    const phase = (t * 4.5 + i * 0.23) % 1;
    const y = ((i * 119 + phase * 80) % (h * 0.8)) + h * 0.08;
    const len = 140 + (seed % 180);
    const x = w - phase * (w + 400);
    ctx.lineWidth = 3 + (i % 3) * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }
  ctx.restore();
}
