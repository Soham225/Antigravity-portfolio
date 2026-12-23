"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  vx: number;
  vy: number;
  depth: 0 | 1 | 2;
  rgb: string;
  hasHalo: boolean;
  hasGlint: boolean;
}

/**
 * Autonomous + cursor-reactive entropic gas particle governed by smooth
 * Langevin / Ornstein-Uhlenbeck motion: continuous random acceleration,
 * velocity damping, individualized direction shifts, weak clustering/dispersion,
 * and organic mixed response to cursor turbulence (repel / swirl / attract).
 */
interface EntropicParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetAx: number;
  targetAy: number;
  ax: number;
  ay: number;
  shiftTimer: number;
  depth: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  rgb: string;
  prevX: number;
  prevY: number;
  /** Gas disturbance behavior when pointer passes nearby */
  cursorMode: "repel" | "swirl" | "attract";
  cursorSpinSign: 1 | -1;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  width: number;
  life: number;
  maxLife: number;
  intensity: number;
  headRgb: string;
  tailRgb: string;
}

interface CosmicBackgroundProps {
  className?: string;
  fixed?: boolean;
}

const STAR_COLORS = [
  "250, 248, 255", // pure crisp white
  "238, 232, 255", // white-lavender
  "216, 184, 255", // subtle violet
  "245, 200, 255", // rare magenta-white
  "190, 208, 255", // rare cool white-blue
];

const PARTICLE_COLORS = [
  "248, 245, 255", // bright cosmic dust white
  "180, 74, 255", // #B44AFF neon violet
  "147, 51, 255", // #9333FF electric purple
  "224, 68, 255", // #E044FF magenta
  "124, 152, 255", // restrained cool blue
];

function randNormal(): number {
  return (Math.random() + Math.random() + Math.random() - 1.5) * 1.15;
}

function createStar(width: number, height: number, depth: 0 | 1 | 2): Star {
  const radius =
    depth === 0
      ? 0.3 + Math.random() * 0.45
      : depth === 1
        ? 0.65 + Math.random() * 0.54
        : 1.1 + Math.random() * 0.82;

  const baseAlpha =
    depth === 0
      ? 0.24 + Math.random() * 0.44
      : depth === 1
        ? 0.5 + Math.random() * 0.42
        : 0.76 + Math.random() * 0.24;

  const angle = Math.random() * Math.PI * 2;
  const speed =
    depth === 0
      ? 0.25 + Math.random() * 0.9
      : depth === 1
        ? 0.7 + Math.random() * 1.8
        : 1.4 + Math.random() * 2.6;

  const roll = Math.random();
  const rgb =
    roll < 0.66
      ? STAR_COLORS[0]
      : roll < 0.81
        ? STAR_COLORS[1]
        : roll < 0.91
          ? STAR_COLORS[2]
          : roll < 0.96
            ? STAR_COLORS[3]
            : STAR_COLORS[4];

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius,
    baseAlpha,
    twinkleSpeed: 0.48 + Math.random() * 1.75,
    twinklePhase: Math.random() * Math.PI * 2,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    depth,
    rgb,
    hasHalo: depth === 2 && Math.random() > 0.56,
    hasGlint: depth === 2 && Math.random() > 0.87,
  };
}

function createEntropicParticle(width: number, height: number): EntropicParticle {
  const depth = 0.24 + Math.random() * 0.76;
  const x = Math.random() * width;
  const y = Math.random() * height;
  const angle = Math.random() * Math.PI * 2;
  const speed = (6 + Math.random() * 17) * depth;

  const colorRoll = Math.random();
  const rgb =
    colorRoll < 0.34
      ? PARTICLE_COLORS[0]
      : colorRoll < 0.64
        ? PARTICLE_COLORS[1]
        : colorRoll < 0.84
          ? PARTICLE_COLORS[2]
          : colorRoll < 0.94
            ? PARTICLE_COLORS[3]
            : PARTICLE_COLORS[4];

  // Mixed organic response to cursor disturbance: mostly parting & swirling
  const modeRoll = Math.random();
  const cursorMode: EntropicParticle["cursorMode"] =
    modeRoll < 0.54 ? "repel" : modeRoll < 0.84 ? "swirl" : "attract";

  return {
    x,
    y,
    prevX: x,
    prevY: y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    ax: 0,
    ay: 0,
    targetAx: randNormal() * 14 * depth,
    targetAy: randNormal() * 14 * depth,
    shiftTimer: 0.7 + Math.random() * 3.8,
    depth,
    radius: (0.9 + Math.random() * 1.6) * (0.65 + depth * 0.55),
    baseAlpha: (0.3 + Math.random() * 0.48) * (0.58 + depth * 0.42),
    twinkleSpeed: 0.7 + Math.random() * 1.8,
    twinklePhase: Math.random() * Math.PI * 2,
    rgb,
    cursorMode,
    cursorSpinSign: Math.random() > 0.5 ? 1 : -1,
  };
}

function spawnMeteor(width: number, height: number, isMobile: boolean): Meteor {
  const fromLeft = Math.random() > 0.38;
  const startX = fromLeft
    ? width * (0.04 + Math.random() * 0.62)
    : width * (0.38 + Math.random() * 0.58);
  const startY = height * (-0.08 + Math.random() * 0.42);

  const angleDeg = fromLeft
    ? 18 + Math.random() * 28
    : 134 + Math.random() * 28;
  const angleRad = (angleDeg * Math.PI) / 180;

  const isBright = Math.random() > 0.64;
  const speed = (isMobile ? 420 : 540) + Math.random() * 440;
  const maxLife = 0.58 + Math.random() * 0.62;
  const length = (isMobile ? 85 : 120) + Math.random() * (isBright ? 155 : 85);

  const tailChoice = Math.random();
  const tailRgb =
    tailChoice < 0.48
      ? "180, 74, 255"
      : tailChoice < 0.78
        ? "224, 68, 255"
        : "216, 200, 255";

  return {
    x: startX,
    y: startY,
    vx: Math.cos(angleRad) * speed,
    vy: Math.sin(angleRad) * speed,
    length,
    width: isBright ? (isMobile ? 1.55 : 1.95) : isMobile ? 0.95 : 1.2,
    life: 0,
    maxLife,
    intensity: isBright ? 1 : 0.62,
    headRgb: "255, 252, 255",
    tailRgb,
  };
}

/**
 * Full-viewport deep-black cosmic Canvas background featuring:
 *  - High-density twinkling starfield with independent ultra-slow drift
 *  - Autonomous entropic gas particles (Langevin / Ornstein-Uhlenbeck physics)
 *  - Subtle cursor-reactive turbulence (mixed repel / swirl / faint attract)
 *    with smooth distance falloff on pointer devices
 *  - Unpredictable diagonal shooting stars / meteors
 *  - Restrained purple ambient atmospheric illumination (no large celestial shapes)
 */
export function CosmicBackground({
  className,
  fixed = true,
}: CosmicBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isMobile = false;
    let isLowPower = false;

    let stars: Star[] = [];
    let particles: EntropicParticle[] = [];
    let meteors: Meteor[] = [];
    let nextMeteorTimer = 1.8;
    let rafId: number | null = null;
    let resizeTimeout: ReturnType<typeof setTimeout> | null = null;
    let lastTimestamp = 0;
    let scrollOffset = window.scrollY || 0;

    // Cursor disturbance state (no React re-renders, desktop/fine pointer only)
    const cursor = {
      x: 0,
      y: 0,
      lastX: 0,
      lastY: 0,
      vx: 0,
      vy: 0,
      active: false,
      energy: 0, // fades softly when cursor pauses or exits
    };

    // Slowly drifting invisible clustering/dispersion field centers
    const fieldNodes = [
      { phaseX: 0.4, phaseY: 1.7, freqX: 0.065, freqY: 0.082, polarity: 1 },
      { phaseX: 2.8, phaseY: 0.9, freqX: 0.078, freqY: 0.058, polarity: -1 },
      { phaseX: 5.1, phaseY: 3.4, freqX: 0.052, freqY: 0.072, polarity: 1 },
    ];

    const getHardwareProfile = () => {
      const mobile = window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency ?? 8;
      const lowPower = mobile || cores <= 4;
      return { mobile, lowPower };
    };

    const seedScene = (w: number, h: number) => {
      const area = w * h;
      const densityDivisor = isMobile ? 2600 : isLowPower ? 2150 : 1780;
      const minStars = isMobile ? 185 : isLowPower ? 330 : 520;
      const maxStars = isMobile ? 260 : isLowPower ? 460 : 720;
      const totalStars = Math.max(
        minStars,
        Math.min(maxStars, Math.round(area / densityDivisor))
      );

      const farCount = Math.round(totalStars * 0.62);
      const midCount = Math.round(totalStars * 0.27);
      const nearCount = Math.max(18, totalStars - farCount - midCount);

      stars = [
        ...Array.from({ length: farCount }, () => createStar(w, h, 0)),
        ...Array.from({ length: midCount }, () => createStar(w, h, 1)),
        ...Array.from({ length: nearCount }, () => createStar(w, h, 2)),
      ];

      // Moderately denser entropic gas particles for a livelier cosmic feel
      const particleCount = isMobile ? 44 : isLowPower ? 78 : 128;
      particles = Array.from({ length: particleCount }, () =>
        createEntropicParticle(w, h)
      );

      meteors = [];
      nextMeteorTimer = isMobile ? 3.0 : 1.5;
    };

    const drawBackdropAndAmbient = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      // Deep almost-black cosmic void
      const voidGrad = ctx.createLinearGradient(0, 0, 0, height);
      voidGrad.addColorStop(0, "#04020B");
      voidGrad.addColorStop(0.5, "#020207");
      voidGrad.addColorStop(1, "#010105");
      ctx.fillStyle = voidGrad;
      ctx.fillRect(0, 0, width, height);

      // Natural subtle ambient violet illumination (NO geometric arcs or giant shapes)
      const breathe = prefersReducedMotion
        ? 1
        : 0.9 + Math.sin(timeSec * 0.22) * 0.1;
      const maxDim = Math.max(width, height);

      const upperAmbient = ctx.createRadialGradient(
        width * 0.56,
        height * 0.08,
        0,
        width * 0.56,
        height * 0.08,
        maxDim * 0.56
      );
      upperAmbient.addColorStop(
        0,
        `rgba(109, 40, 217, ${(0.088 * breathe).toFixed(4)})`
      );
      upperAmbient.addColorStop(
        0.48,
        `rgba(46, 16, 101, ${(0.055 * breathe).toFixed(4)})`
      );
      upperAmbient.addColorStop(1, "rgba(2, 2, 7, 0)");
      ctx.fillStyle = upperAmbient;
      ctx.fillRect(0, 0, width, height);

      const rightAmbient = ctx.createRadialGradient(
        width * 0.78,
        height * 0.52,
        0,
        width * 0.78,
        height * 0.52,
        maxDim * 0.44
      );
      rightAmbient.addColorStop(
        0,
        `rgba(147, 51, 255, ${(0.072 * breathe).toFixed(4)})`
      );
      rightAmbient.addColorStop(
        0.55,
        `rgba(88, 28, 135, ${(0.028 * breathe).toFixed(4)})`
      );
      rightAmbient.addColorStop(1, "rgba(2, 2, 7, 0)");
      ctx.fillStyle = rightAmbient;
      ctx.fillRect(0, 0, width, height);

      const leftDeepGlow = ctx.createRadialGradient(
        width * 0.14,
        height * 0.76,
        0,
        width * 0.14,
        height * 0.76,
        maxDim * 0.36
      );
      leftDeepGlow.addColorStop(
        0,
        `rgba(76, 29, 149, ${(0.052 * breathe).toFixed(4)})`
      );
      leftDeepGlow.addColorStop(1, "rgba(2, 2, 7, 0)");
      ctx.fillStyle = leftDeepGlow;
      ctx.fillRect(0, 0, width, height);
    };

    const drawStars = (timeSec: number) => {
      for (const star of stars) {
        const parallaxFactor =
          star.depth === 0 ? 0.025 : star.depth === 1 ? 0.055 : 0.11;
        const py =
          (((star.y - scrollOffset * parallaxFactor) % height) + height) %
          height;

        const twinkle = prefersReducedMotion
          ? 1
          : 0.6 +
            Math.sin(timeSec * star.twinkleSpeed + star.twinklePhase) * 0.4;

        const alpha = Math.max(0.08, Math.min(1, star.baseAlpha * twinkle));

        if (star.hasHalo && !isMobile) {
          const haloR = star.radius * 4.2;
          const halo = ctx.createRadialGradient(
            star.x,
            py,
            0,
            star.x,
            py,
            haloR
          );
          halo.addColorStop(
            0,
            `rgba(${star.rgb}, ${(alpha * 0.38).toFixed(4)})`
          );
          halo.addColorStop(
            0.45,
            `rgba(168, 85, 247, ${(alpha * 0.1).toFixed(4)})`
          );
          halo.addColorStop(1, "rgba(2, 2, 7, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(star.x, py, haloR, 0, Math.PI * 2);
          ctx.fill();
        }

        if (star.hasGlint && !isMobile && !isLowPower) {
          const arm = star.radius * 3.8;
          ctx.strokeStyle = `rgba(${star.rgb}, ${(alpha * 0.34).toFixed(4)})`;
          ctx.lineWidth = 0.55;
          ctx.beginPath();
          ctx.moveTo(star.x - arm, py);
          ctx.lineTo(star.x + arm, py);
          ctx.moveTo(star.x, py - arm);
          ctx.lineTo(star.x, py + arm);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(${star.rgb}, ${alpha.toFixed(4)})`;
        ctx.beginPath();
        ctx.arc(star.x, py, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawEntropicParticles = (timeSec: number) => {
      for (const p of particles) {
        const pulse = prefersReducedMotion
          ? 1
          : 0.65 + Math.sin(timeSec * p.twinkleSpeed + p.twinklePhase) * 0.35;
        const alpha = Math.max(0.08, Math.min(1, p.baseAlpha * pulse));

        // Subtle kinetic trail on faster foreground gas particles
        if (!prefersReducedMotion && p.depth > 0.58) {
          const dx = p.x - p.prevX;
          const dy = p.y - p.prevY;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.25 && dist < 16) {
            ctx.strokeStyle = `rgba(${p.rgb}, ${(alpha * 0.24).toFixed(4)})`;
            ctx.lineWidth = p.radius * 0.72;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(p.prevX - dx * 2.8, p.prevY - dy * 2.8);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }

        const haloR = p.radius * (p.depth > 0.6 ? 4.4 : 3.2);
        const halo = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
        halo.addColorStop(0, `rgba(${p.rgb}, ${(alpha * 0.54).toFixed(4)})`);
        halo.addColorStop(0.45, `rgba(${p.rgb}, ${(alpha * 0.14).toFixed(4)})`);
        halo.addColorStop(1, "rgba(2, 2, 7, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(250, 248, 255, ${(alpha * 0.88).toFixed(4)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 0.48, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawMeteors = () => {
      for (const m of meteors) {
        const progress = m.life / m.maxLife;
        const fade =
          progress < 0.14
            ? progress / 0.14
            : Math.pow(Math.max(0, 1 - (progress - 0.14) / 0.86), 1.45);

        const speed = Math.hypot(m.vx, m.vy) || 1;
        const nx = m.vx / speed;
        const ny = m.vy / speed;

        const tailScale = 0.48 + Math.min(progress, 0.55) * 0.9;
        const tailX = m.x - nx * m.length * tailScale;
        const tailY = m.y - ny * m.length * tailScale;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(
          0,
          `rgba(${m.headRgb}, ${(0.95 * fade * m.intensity).toFixed(4)})`
        );
        grad.addColorStop(
          0.16,
          `rgba(${m.tailRgb}, ${(0.76 * fade * m.intensity).toFixed(4)})`
        );
        grad.addColorStop(
          0.52,
          `rgba(147, 51, 255, ${(0.24 * fade * m.intensity).toFixed(4)})`
        );
        grad.addColorStop(1, "rgba(147, 51, 255, 0)");

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = m.width;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        const flareR = m.width * 6.2;
        const flare = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, flareR);
        flare.addColorStop(
          0,
          `rgba(${m.headRgb}, ${(0.96 * fade * m.intensity).toFixed(4)})`
        );
        flare.addColorStop(
          0.32,
          `rgba(${m.tailRgb}, ${(0.45 * fade * m.intensity).toFixed(4)})`
        );
        flare.addColorStop(1, "rgba(2, 2, 7, 0)");
        ctx.fillStyle = flare;
        ctx.beginPath();
        ctx.arc(m.x, m.y, flareR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const updateSimulation = (deltaSec: number, timeSec: number) => {
      const dt = Math.min(deltaSec, 0.05);

      // Decay cursor velocity & disturbance energy smoothly
      cursor.vx *= Math.exp(-6.5 * dt);
      cursor.vy *= Math.exp(-6.5 * dt);
      const cursorSpeed = Math.hypot(cursor.vx, cursor.vy);
      if (cursor.active) {
        const targetEnergy = Math.min(1, 0.28 + cursorSpeed / 420);
        cursor.energy += (targetEnergy - cursor.energy) * (1 - Math.exp(-8 * dt));
      } else {
        cursor.energy *= Math.exp(-3.2 * dt);
      }

      // Autonomous distant stars
      for (const star of stars) {
        star.x += star.vx * dt;
        star.y += star.vy * dt;

        if (star.x < -3) star.x = width + 3;
        if (star.x > width + 3) star.x = -3;
        if (star.y < -3) star.y = height + 3;
        if (star.y > height + 3) star.y = -3;
      }

      // Weak evolving clustering / dispersion nodes
      const activeFields = fieldNodes.map((n) => ({
        x:
          width * 0.5 +
          Math.sin(timeSec * n.freqX + n.phaseX) * width * 0.36,
        y:
          height * 0.5 +
          Math.cos(timeSec * n.freqY + n.phaseY) * height * 0.34,
        polarity: n.polarity,
      }));

      const damping = Math.exp(-0.56 * dt);
      const accelLerp = 1 - Math.exp(-1.55 * dt);
      const cursorRadius = 185;
      const cursorRadiusSq = cursorRadius * cursorRadius;

      for (const p of particles) {
        p.prevX = p.x;
        p.prevY = p.y;

        // Individualized organic direction shifts
        p.shiftTimer -= dt;
        if (p.shiftTimer <= 0) {
          p.targetAx = randNormal() * 18 * p.depth;
          p.targetAy = randNormal() * 18 * p.depth;
          p.shiftTimer = 0.9 + Math.random() * 3.8;

          if (Math.random() > 0.58) {
            const impulseAngle = Math.random() * Math.PI * 2;
            const impulseMag = (4 + Math.random() * 9) * p.depth;
            p.vx += Math.cos(impulseAngle) * impulseMag;
            p.vy += Math.sin(impulseAngle) * impulseMag;
          }
        }

        p.ax += (p.targetAx - p.ax) * accelLerp;
        p.ay += (p.targetAy - p.ay) * accelLerp;

        // Continuous multi-frequency entropic perturbation
        const noiseAngle =
          Math.sin(p.x * 0.0046 + timeSec * 0.42) * Math.PI +
          Math.cos(p.y * 0.0046 - timeSec * 0.34) * Math.PI * 0.5;
        let fx = p.ax + Math.cos(noiseAngle) * 5.4 * p.depth;
        let fy = p.ay + Math.sin(noiseAngle) * 5.4 * p.depth;

        // Subtle local clustering & dispersion
        for (const f of activeFields) {
          const dx = f.x - p.x;
          const dy = f.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 2200 && distSq < 95000) {
            const dist = Math.sqrt(distSq);
            const strength = (1 - dist / 308) * 6.0 * f.polarity * p.depth;
            fx += (dx / dist) * strength;
            fy += (dy / dist) * strength;
          }
        }

        // Subtle gas-cloud disturbance around moving/resting mouse cursor
        if (!isMobile && cursor.energy > 0.03) {
          const cdx = p.x - cursor.x;
          const cdy = p.y - cursor.y;
          const cDistSq = cdx * cdx + cdy * cdy;

          if (cDistSq > 16 && cDistSq < cursorRadiusSq) {
            const cDist = Math.sqrt(cDistSq);
            const falloff = Math.pow(1 - cDist / cursorRadius, 2); // smooth quadratic fade
            const nx = cdx / cDist;
            const ny = cdy / cDist;
            const depthWeight = 0.45 + p.depth * 0.75;

            if (p.cursorMode === "repel") {
              // Gentle outward parting like air displaced by motion
              const repel = falloff * (58 + cursorSpeed * 0.08) * depthWeight * cursor.energy;
              fx += nx * repel;
              fy += ny * repel;
            } else if (p.cursorMode === "swirl") {
              // Subtle eddy/turbulence curling perpendicular to cursor
              const swirl = falloff * (50 + cursorSpeed * 0.09) * p.cursorSpinSign * depthWeight * cursor.energy;
              fx += -ny * swirl + nx * swirl * 0.18;
              fy += nx * swirl + ny * swirl * 0.18;
            } else {
              // Soft brief drift inward (never aggressive chasing)
              const pull = falloff * 28 * depthWeight * cursor.energy;
              fx -= nx * pull;
              fy -= ny * pull;
            }

            // Very slight wake drag imparted by cursor velocity
            fx += cursor.vx * falloff * 0.09 * depthWeight;
            fy += cursor.vy * falloff * 0.09 * depthWeight;
          }
        }

        p.vx = (p.vx + fx * dt) * damping;
        p.vy = (p.vy + fy * dt) * damping;

        // Higher temporary cap allowed only when gently displaced by cursor wake
        const maxSpeed = (!isMobile && cursor.energy > 0.15 ? 78 : 36) * p.depth;
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > maxSpeed) {
          p.vx = (p.vx / speed) * maxSpeed;
          p.vy = (p.vy / speed) * maxSpeed;
        }

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.x < -12) {
          p.x = width + 12;
          p.prevX = p.x;
        } else if (p.x > width + 12) {
          p.x = -12;
          p.prevX = p.x;
        }
        if (p.y < -12) {
          p.y = height + 12;
          p.prevY = p.y;
        } else if (p.y > height + 12) {
          p.y = -12;
          p.prevY = p.y;
        }
      }

      // Unpredictable occasional shooting stars
      nextMeteorTimer -= dt;
      const maxConcurrent = isMobile ? 1 : 2;
      if (nextMeteorTimer <= 0 && meteors.length < maxConcurrent) {
        meteors.push(spawnMeteor(width, height, isMobile));
        const burst = !isMobile && Math.random() > 0.84;
        nextMeteorTimer = burst
          ? 0.55 + Math.random() * 0.9
          : isMobile
            ? 4.8 + Math.random() * 5.4
            : 2.4 + Math.random() * 4.4;
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.life += dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;

        if (
          m.life >= m.maxLife ||
          m.x < -m.length * 1.6 ||
          m.x > width + m.length * 1.6 ||
          m.y > height + m.length * 1.6
        ) {
          meteors.splice(i, 1);
        }
      }
    };

    const renderFrame = (timestamp: number) => {
      const deltaSec =
        lastTimestamp === 0 ? 0.016 : (timestamp - lastTimestamp) * 0.001;
      lastTimestamp = timestamp;
      const timeSec = timestamp * 0.001;

      if (!prefersReducedMotion) {
        updateSimulation(deltaSec, timeSec);
      }

      drawBackdropAndAmbient(timeSec);
      drawStars(timeSec);
      drawEntropicParticles(timeSec);

      if (!prefersReducedMotion) {
        drawMeteors();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const startLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTimestamp = 0;

      if (prefersReducedMotion) {
        drawBackdropAndAmbient(0);
        drawStars(0);
        drawEntropicParticles(0);
        return;
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const resize = () => {
      const hw = getHardwareProfile();
      isMobile = hw.mobile;
      isLowPower = hw.lowPower;

      const rect = fixed
        ? { width: window.innerWidth, height: window.innerHeight }
        : canvas.parentElement?.getBoundingClientRect() ?? {
            width: window.innerWidth,
            height: window.innerHeight,
          };

      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      seedScene(width, height);
      startLoop();
    };

    const handleResize = () => {
      if (resizeTimeout !== null) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resize, 130);
    };

    const handleScroll = () => {
      scrollOffset = window.scrollY || 0;
      if (prefersReducedMotion) {
        drawBackdropAndAmbient(0);
        drawStars(0);
        drawEntropicParticles(0);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || prefersReducedMotion || isMobile) {
        return;
      }

      const dx = cursor.active ? event.clientX - cursor.lastX : 0;
      const dy = cursor.active ? event.clientY - cursor.lastY : 0;

      cursor.lastX = event.clientX;
      cursor.lastY = event.clientY;
      cursor.x = event.clientX;
      cursor.y = event.clientY;
      cursor.vx = Math.max(-750, Math.min(750, cursor.vx * 0.45 + dx * 24));
      cursor.vy = Math.max(-750, Math.min(750, cursor.vy * 0.45 + dy * 24));
      cursor.active = true;
    };

    const handlePointerLeave = () => {
      cursor.active = false;
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      startLoop();
    };

    resize();

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (resizeTimeout !== null) clearTimeout(resizeTimeout);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [fixed]);

  return (
    <div
      aria-hidden="true"
      className={cn(
        fixed ? "fixed inset-0" : "absolute inset-0",
        "pointer-events-none z-0 overflow-hidden bg-[#020207]",
        className
      )}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
