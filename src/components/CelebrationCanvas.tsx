import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export type BurstKind =
  | 'confetti'
  | 'fireworks'
  | 'petals'
  | 'fountain'
  | 'sparkle';

export interface CelebrationCanvasHandle {
  launchBurst: (kind?: BurstKind, originXRatio?: number, originYRatio?: number) => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
  drag: number;
  rotation: number;
  rotationSpeed: number;
  shape: 'ribbon' | 'spark' | 'petal' | 'dust' | 'star' | 'bokeh';
  wobblePhase: number;
}

const CELEBRATION_COLORS = [
  '#B68938', // Burnished champagne gold
  '#9A6E24', // Deep antique gold
  '#CFA75C', // Warm honey gold
  '#C98E86', // Dusty rose petal
  '#D9C7A7', // Pearl champagne
];

function drawFourPointStar(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const outerX = Math.cos(angle) * r;
    const outerY = Math.sin(angle) * r;
    const innerAngle = angle + Math.PI / 4;
    const innerX = Math.cos(innerAngle) * (r * 0.32);
    const innerY = Math.sin(innerAngle) * (r * 0.32);
    if (i === 0) ctx.moveTo(outerX, outerY);
    else ctx.lineTo(outerX, outerY);
    ctx.lineTo(innerX, innerY);
  }
  ctx.closePath();
  ctx.fill();
}

export const CelebrationCanvas = forwardRef<CelebrationCanvasHandle>(
  function CelebrationCanvas(_props, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const particlesRef = useRef<Particle[]>([]);
    const dustRef = useRef<Particle[]>([]);
    const reducedMotionRef = useRef(false);

    useEffect(() => {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      reducedMotionRef.current = mq.matches;
      const handleChange = (e: MediaQueryListEvent) => {
        reducedMotionRef.current = e.matches;
      };
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }, []);

    useImperativeHandle(ref, () => ({
      launchBurst(kind: BurstKind = 'confetti', originXRatio = 0.5, originYRatio = 0.45) {
        if (reducedMotionRef.current) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        const cx = w * originXRatio;
        const cy = h * originYRatio;

        if (kind === 'confetti') {
          for (let i = 0; i < 95; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 3 + Math.random() * 9.5;
            particlesRef.current.push({
              x: cx + (Math.random() - 0.5) * 40,
              y: cy + (Math.random() - 0.5) * 20,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 4.5,
              size: 4 + Math.random() * 5.5,
              color: CELEBRATION_COLORS[i % CELEBRATION_COLORS.length],
              alpha: 1,
              decay: 0.0075 + Math.random() * 0.0065,
              gravity: 0.15,
              drag: 0.982,
              rotation: Math.random() * Math.PI * 2,
              rotationSpeed: (Math.random() - 0.5) * 0.18,
              shape: i % 5 === 0 ? 'star' : i % 3 === 0 ? 'spark' : 'ribbon',
              wobblePhase: Math.random() * Math.PI * 2,
            });
          }
        } else if (kind === 'fountain') {
          // Dual-side luxury celebration fountains shooting up from lower corners
          const sources = [
            { x: w * 0.08, y: h * 0.92, dir: 1 },
            { x: w * 0.92, y: h * 0.92, dir: -1 },
          ];
          sources.forEach((src) => {
            for (let i = 0; i < 55; i++) {
              const spread = (Math.random() * 0.55 + 0.15) * src.dir;
              const speed = 8 + Math.random() * 8;
              particlesRef.current.push({
                x: src.x,
                y: src.y,
                vx: Math.sin(spread) * speed,
                vy: -Math.cos(spread) * speed - 2,
                size: 3.5 + Math.random() * 5,
                color: CELEBRATION_COLORS[i % CELEBRATION_COLORS.length],
                alpha: 1,
                decay: 0.007 + Math.random() * 0.005,
                gravity: 0.17,
                drag: 0.985,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.2,
                shape: i % 4 === 0 ? 'star' : 'ribbon',
                wobblePhase: Math.random() * Math.PI * 2,
              });
            }
          });
        } else if (kind === 'fireworks') {
          const bursts = [
            { x: w * 0.22, y: h * 0.28 },
            { x: w * 0.5, y: h * 0.22 },
            { x: w * 0.78, y: h * 0.3 },
          ];
          bursts.forEach((origin, bIdx) => {
            const baseColor = CELEBRATION_COLORS[bIdx % CELEBRATION_COLORS.length];
            for (let i = 0; i < 65; i++) {
              const angle = (i / 65) * Math.PI * 2 + (Math.random() - 0.5) * 0.12;
              const speed = 2.4 + Math.random() * 6.8;
              particlesRef.current.push({
                x: origin.x,
                y: origin.y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: i % 5 === 0 ? 5.5 : 2.3 + Math.random() * 2.4,
                color: i % 4 === 0 ? '#9A6E24' : baseColor,
                alpha: 1,
                decay: 0.01 + Math.random() * 0.007,
                gravity: 0.06,
                drag: 0.97,
                rotation: Math.random() * Math.PI,
                rotationSpeed: 0.06,
                shape: i % 5 === 0 ? 'star' : 'spark',
                wobblePhase: 0,
              });
            }
          });
        } else if (kind === 'petals') {
          for (let i = 0; i < 55; i++) {
            particlesRef.current.push({
              x: Math.random() * w,
              y: -20 - Math.random() * 140,
              vx: (Math.random() - 0.5) * 1.4,
              vy: 1.3 + Math.random() * 2.1,
              size: 5 + Math.random() * 5,
              color: i % 3 === 0 ? '#CFA75C' : i % 2 === 0 ? '#D9C7A7' : '#C98E86',
              alpha: 0.92,
              decay: 0.0032 + Math.random() * 0.0022,
              gravity: 0.01,
              drag: 0.995,
              rotation: Math.random() * Math.PI * 2,
              rotationSpeed: (Math.random() - 0.5) * 0.06,
              shape: 'petal',
              wobblePhase: Math.random() * Math.PI * 2,
            });
          }
        } else if (kind === 'sparkle') {
          for (let i = 0; i < 24; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 1.4 + Math.random() * 4.5;
            particlesRef.current.push({
              x: cx,
              y: cy,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 1.2,
              size: 3.5 + Math.random() * 4.5,
              color: CELEBRATION_COLORS[i % CELEBRATION_COLORS.length],
              alpha: 1,
              decay: 0.02 + Math.random() * 0.015,
              gravity: 0.06,
              drag: 0.96,
              rotation: Math.random() * Math.PI,
              rotationSpeed: 0.08,
              shape: i % 2 === 0 ? 'star' : 'spark',
              wobblePhase: 0,
            });
          }
        }
      },
    }));

    // Subtle pointer trail sparkles + tap-to-sparkle
    useEffect(() => {
      let lastTrailTime = 0;

      const handlePointerMove = (e: PointerEvent) => {
        if (reducedMotionRef.current) return;
        const now = performance.now();
        if (now - lastTrailTime < 55) return;
        lastTrailTime = now;
        if (particlesRef.current.length > 260) return;

        particlesRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -0.4 - Math.random() * 0.7,
          size: 3 + Math.random() * 3,
          color: Math.random() > 0.4 ? '#B68938' : '#C98E86',
          alpha: 0.75,
          decay: 0.026,
          gravity: 0.01,
          drag: 0.98,
          rotation: Math.random() * Math.PI,
          rotationSpeed: 0.05,
          shape: 'star',
          wobblePhase: 0,
        });
      };

      const handlePointerDown = (e: PointerEvent) => {
        if (reducedMotionRef.current) return;
        for (let i = 0; i < 16; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.5 + Math.random() * 4.2;
          particlesRef.current.push({
            x: e.clientX,
            y: e.clientY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.5,
            size: 3 + Math.random() * 4.5,
            color: CELEBRATION_COLORS[i % CELEBRATION_COLORS.length],
            alpha: 0.95,
            decay: 0.018 + Math.random() * 0.01,
            gravity: 0.08,
            drag: 0.965,
            rotation: Math.random() * Math.PI,
            rotationSpeed: 0.08,
            shape: i % 2 === 0 ? 'star' : 'ribbon',
            wobblePhase: Math.random() * Math.PI * 2,
          });
        }
      };

      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerdown', handlePointerDown);
      };
    }, []);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let animId = 0;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const resize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener('resize', resize);

      // Ambient drifting gold motes & soft bokeh orbs
      const initDust = () => {
        dustRef.current = Array.from({ length: 34 }, (_, idx) => ({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -0.14 - Math.random() * 0.32,
          size: idx % 5 === 0 ? 5 + Math.random() * 7 : 1.2 + Math.random() * 1.8,
          color: idx % 3 === 0 ? '#C98E86' : '#B68938',
          alpha: idx % 5 === 0 ? 0.07 + Math.random() * 0.07 : 0.14 + Math.random() * 0.24,
          decay: 0,
          gravity: 0,
          drag: 1,
          rotation: 0,
          rotationSpeed: 0,
          shape: idx % 5 === 0 ? 'bokeh' : 'dust',
          wobblePhase: Math.random() * Math.PI * 2,
        }));
      };
      initDust();

      const tick = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        ctx.clearRect(0, 0, w, h);

        if (!reducedMotionRef.current) {
          for (const m of dustRef.current) {
            m.wobblePhase += 0.015;
            m.x += m.vx + Math.sin(m.wobblePhase) * 0.18;
            m.y += m.vy;
            if (m.y < -20) {
              m.y = h + 20;
              m.x = Math.random() * w;
            }
            if (m.x < -20) m.x = w + 20;
            if (m.x > w + 20) m.x = -20;

            ctx.save();
            ctx.globalAlpha = m.alpha;
            ctx.fillStyle = m.color;
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        const nextParticles: Particle[] = [];
        for (const p of particlesRef.current) {
          p.vx *= p.drag;
          p.vy = p.vy * p.drag + p.gravity;
          p.wobblePhase += 0.08;
          p.x += p.vx + (p.shape === 'petal' ? Math.sin(p.wobblePhase) * 0.65 : 0);
          p.y += p.vy;
          p.rotation += p.rotationSpeed;
          p.alpha -= p.decay;

          if (p.alpha <= 0.01 || p.y > h + 50) continue;
          nextParticles.push(p);

          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === 'ribbon') {
            const scaleY = Math.cos(p.wobblePhase);
            ctx.scale(1, Math.abs(scaleY) < 0.2 ? 0.2 : scaleY);
            ctx.fillRect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
          } else if (p.shape === 'petal') {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.72, p.size * 0.4, 0, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.shape === 'star') {
            drawFourPointStar(ctx, p.size);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
        particlesRef.current = nextParticles;

        animId = requestAnimationFrame(tick);
      };

      animId = requestAnimationFrame(tick);

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
      />
    );
  }
);
