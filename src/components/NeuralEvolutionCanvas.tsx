import React, { useEffect, useRef } from 'react';

interface NeuralEvolutionCanvasProps {
  /** Continuous progress 0 (Think) -> 1 (Learn) -> 2 (Grow) */
  stageProgress: number;
  className?: string;
}

interface SpatialPoint {
  think: [number, number, number];
  learn: [number, number, number];
  grow: [number, number, number];
  accent: boolean;
  phase: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * High-precision 3D-projected Canvas2D sculpture for the Midnight Navy
 * Think. Learn. Grow. immersive chapter narrative.
 */
export const NeuralEvolutionCanvas: React.FC<NeuralEvolutionCanvasProps> = ({
  stageProgress,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(stageProgress);
  const visibleRef = useRef(true);

  useEffect(() => {
    progressRef.current = stageProgress;
  }, [stageProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Build 28 spatial nodes with distinct coordinates across Think (0), Learn (1), Grow (2)
    const count = 28;
    const nodes: SpatialPoint[] = [];
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;

      // Stage 0 — Think: drifting inquisitive fragments in wide asymmetric cloud
      const rT = 135 + (i % 4) * 24;
      const tx = rT * Math.sin(phi) * Math.cos(theta);
      const ty = rT * Math.cos(phi) * 0.9;
      const tz = rT * Math.sin(phi) * Math.sin(theta);

      // Stage 1 — Learn: coherent geometric lattice (three concentric structured rings)
      const layer = i < 10 ? -68 : i < 20 ? 0 : 68;
      const countInLayer = i < 10 ? 10 : i < 20 ? 10 : 8;
      const idxInLayer = i < 10 ? i : i < 20 ? i - 10 : i - 20;
      const ringR = layer === 0 ? 128 : 88;
      const angle = (idxInLayer / countInLayer) * Math.PI * 2;
      const lx = Math.cos(angle) * ringR;
      const ly = layer;
      const lz = Math.sin(angle) * ringR;

      // Stage 2 — Grow: expansive multi-tiered radiating canopy
      const rG = 152 + (i % 3) * 28;
      const gx = rG * Math.sin(phi) * Math.cos(theta + 0.6);
      const gy = rG * Math.cos(phi) * 1.15;
      const gz = rG * Math.sin(phi) * Math.sin(theta + 0.6);

      nodes.push({
        think: [tx, ty, tz],
        learn: [lx, ly, lz],
        grow: [gx, gy, gz],
        accent: i % 4 === 0,
        phase: i * 0.43,
      });
    }

    const links: [number, number][] = [];
    for (let i = 0; i < count; i++) {
      links.push([i, (i + 1) % count]);
      links.push([i, (i + 5) % count]);
      if (i % 2 === 0) links.push([i, (i + 9) % count]);
    }

    let currentProg = progressRef.current;
    let rafId = 0;
    let time = 0;
    let lastTs = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    const projected: { x: number; y: number; z: number; scale: number; accent: boolean }[] =
      Array.from({ length: count }, () => ({ x: 0, y: 0, z: 0, scale: 1, accent: false }));

    const drawFrame = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (visibleRef.current) {
        if (!prefersReducedMotion) {
          time += dt;
        }
        currentProg = lerp(currentProg, progressRef.current, Math.min(1, dt * 6));

        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        const cx = w / 2;
        const cy = h / 2;
        const fitScale = Math.min(w, h) / 420;

        ctx.clearRect(0, 0, w, h);

        // Ambient radial studio glow behind sculpture
        const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, 220 * fitScale);
        glow.addColorStop(0, 'rgba(193, 171, 135, 0.14)');
        glow.addColorStop(0.55, 'rgba(32, 47, 73, 0.24)');
        glow.addColorStop(1, 'rgba(16, 27, 45, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        // Subtle orbital architectural rings
        const ringAlpha = 0.14 + Math.min(1, currentProg * 0.5) * 0.14;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = `rgba(235, 229, 217, ${ringAlpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, 165 * fitScale, 165 * fitScale, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(193, 171, 135, ${0.18 + (currentProg / 2) * 0.25})`;
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          145 * fitScale,
          56 * fitScale,
          0.35 + time * 0.08,
          0,
          Math.PI * 2
        );
        ctx.stroke();
        ctx.restore();

        const rotY = time * 0.22 + currentProg * 0.65;
        const rotX = Math.sin(time * 0.18) * 0.16 + 0.18;
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);

        const t01 = smoothstep(Math.min(1, currentProg));
        const t12 = smoothstep(Math.max(0, currentProg - 1));

        for (let i = 0; i < count; i++) {
          const n = nodes[i];
          const x01 = lerp(n.think[0], n.learn[0], t01);
          const y01 = lerp(n.think[1], n.learn[1], t01);
          const z01 = lerp(n.think[2], n.learn[2], t01);

          const drift =
            (1 - t01 * 0.55) * Math.sin(time * 1.1 + n.phase) * 8;

          const px = lerp(x01, n.grow[0], t12) + drift * 0.4;
          const py = lerp(y01, n.grow[1], t12) + drift;
          const pz = lerp(z01, n.grow[2], t12);

          // Rotate Y then X
          const rx = px * cosY - pz * sinY;
          const rz1 = px * sinY + pz * cosY;
          const ry = py * cosX - rz1 * sinX;
          const rz = py * sinX + rz1 * cosX;

          const perspective = 520 / (520 - rz);
          projected[i].x = cx + rx * perspective * fitScale;
          projected[i].y = cy + ry * perspective * fitScale;
          projected[i].z = rz;
          projected[i].scale = perspective;
          projected[i].accent = n.accent;
        }

        // Connection visibility grows from Think (sparse) -> Learn (structured) -> Grow (radiant)
        const linkStrength = 0.14 + Math.min(1, currentProg) * 0.46 + Math.max(0, currentProg - 1) * 0.25;
        for (let l = 0; l < links.length; l++) {
          const [aIdx, bIdx] = links[l];
          // During early Think stage, show only subset of connections
          if (currentProg < 0.35 && l % 3 !== 0) continue;

          const a = projected[aIdx];
          const b = projected[bIdx];
          const depthFactor = Math.max(0.25, Math.min(1, ((a.z + b.z) * 0.5 + 180) / 360));
          const isAccentLink = a.accent || b.accent;

          ctx.strokeStyle = isAccentLink
            ? `rgba(193, 171, 135, ${linkStrength * depthFactor})`
            : `rgba(235, 229, 217, ${linkStrength * 0.68 * depthFactor})`;
          ctx.lineWidth = isAccentLink ? 1.25 : 0.85;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        // Draw depth-sorted nodes
        const order = projected
          .map((p, idx) => ({ p, idx }))
          .sort((a, b) => a.p.z - b.p.z);

        for (const { p } of order) {
          const r = (p.accent ? 4.8 : 3.4) * p.scale * Math.max(0.85, fitScale);
          const alpha = Math.max(0.35, Math.min(1, (p.z + 190) / 340));

          if (p.accent) {
            ctx.fillStyle = `rgba(193, 171, 135, ${0.22 * alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, r * 2.4, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = p.accent
            ? `rgba(193, 171, 135, ${alpha})`
            : `rgba(250, 248, 244, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block ${className}`}
      aria-label="Visual evolution from curiosity to structured understanding and intellectual growth"
    />
  );
};
