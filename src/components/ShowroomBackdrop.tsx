import { useEffect, useRef } from 'react';

interface HexNode {
  x: number;
  y: number;
  neighbors: number[];
}

interface HexCell {
  cx: number;
  cy: number;
  phase: number;
  speed: number;
}

interface LedPulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
  prevIdx: number;
}

/**
 * Full-viewport monochrome architectural hexagonal LED backdrop inspired by
 * SWERV's real physical store ceiling in Tobias Barreto / SE.
 * Runs at 60fps on a lightweight 2D canvas, pauses on hidden tabs, and
 * degrades cleanly for prefers-reduced-motion.
 */
export function ShowroomBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const HEX_R = 54;
    const SQRT3 = Math.sqrt(3);

    let nodes: HexNode[] = [];
    let edges: [number, number][] = [];
    let cells: HexCell[] = [];
    let pulses: LedPulse[] = [];

    const buildHexMesh = () => {
      nodes = [];
      edges = [];
      cells = [];
      pulses = [];

      const nodeMap = new Map<string, number>();
      const edgeSet = new Set<string>();

      const getNodeIndex = (x: number, y: number): number => {
        const key = `${Math.round(x * 2)}_${Math.round(y * 2)}`;
        const existing = nodeMap.get(key);
        if (existing !== undefined) return existing;
        const idx = nodes.length;
        nodes.push({ x, y, neighbors: [] });
        nodeMap.set(key, idx);
        return idx;
      };

      const addEdge = (a: number, b: number) => {
        const key = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (edgeSet.has(key)) return;
        edgeSet.add(key);
        edges.push([a, b]);
        nodes[a].neighbors.push(b);
        nodes[b].neighbors.push(a);
      };

      const colStep = SQRT3 * HEX_R;
      const rowStep = 1.5 * HEX_R;
      const cols = Math.ceil(width / colStep) + 3;
      const rows = Math.ceil(height / rowStep) + 3;

      for (let r = -1; r < rows; r++) {
        for (let c = -1; c < cols; c++) {
          const cx = c * colStep + (r % 2 !== 0 ? colStep / 2 : 0);
          const cy = r * rowStep;

          cells.push({
            cx,
            cy,
            phase: Math.random() * Math.PI * 2,
            speed: 0.25 + Math.random() * 0.4,
          });

          const corners: number[] = [];
          for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 3) * i - Math.PI / 2;
            const vx = cx + HEX_R * Math.cos(angle);
            const vy = cy + HEX_R * Math.sin(angle);
            corners.push(getNodeIndex(vx, vy));
          }
          for (let i = 0; i < 6; i++) {
            addEdge(corners[i], corners[(i + 1) % 6]);
          }
        }
      }

      // Spawn travelling LED light beams along connected hexagonal edges
      const pulseCount = Math.max(7, Math.min(16, Math.floor((width * height) / 115000)));
      for (let i = 0; i < pulseCount; i++) {
        const startIdx = Math.floor(Math.random() * nodes.length);
        const n = nodes[startIdx];
        if (!n || n.neighbors.length === 0) continue;
        const nextIdx = n.neighbors[Math.floor(Math.random() * n.neighbors.length)];
        pulses.push({
          fromIdx: startIdx,
          toIdx: nextIdx,
          prevIdx: startIdx,
          progress: Math.random(),
          speed: 0.008 + Math.random() * 0.009,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildHexMesh();
    };

    resize();

    let pointerX = -9999;
    let pointerY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let scrollY = window.scrollY;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    let isHidden = document.hidden;

    const onVisibilityChange = () => {
      isHidden = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const drawStaticFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle vertical parallax offset tied to scroll
      const offsetY = -((scrollY * 0.14) % (HEX_R * 3));

      ctx.save();
      ctx.translate(0, offsetY);

      // 1. Diagonal slow showroom ambient light wave across hex cells
      if (!prefersReducedMotion) {
        const wavePos = ((time * 0.11) % 1.8) - 0.4;
        for (let i = 0; i < cells.length; i++) {
          const cell = cells[i];
          const diag = (cell.cx / width) * 0.7 + (cell.cy / height) * 0.3;
          const waveDist = Math.abs(diag - wavePos);
          const waveGlow = waveDist < 0.16 ? (1 - waveDist / 0.16) * 0.022 : 0;
          const pulseGlow =
            Math.max(0, Math.sin(time * cell.speed + cell.phase) - 0.84) * 0.085;
          const alpha = waveGlow + pulseGlow;

          if (alpha > 0.003) {
            ctx.beginPath();
            for (let k = 0; k < 6; k++) {
              const angle = (Math.PI / 3) * k - Math.PI / 2;
              const vx = cell.cx + (HEX_R - 1) * Math.cos(angle);
              const vy = cell.cy + (HEX_R - 1) * Math.sin(angle);
              if (k === 0) ctx.moveTo(vx, vy);
              else ctx.lineTo(vx, vy);
            }
            ctx.closePath();
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(4)})`;
            ctx.fill();
          }
        }
      }

      // 2. Base architectural hexagonal hairline grid
      ctx.beginPath();
      for (let i = 0; i < edges.length; i++) {
        const a = nodes[edges[i][0]];
        const b = nodes[edges[i][1]];
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.048)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // 3. Pointer-reactive subtle LED illumination on nearby hexagonal edges
      if (smoothX > -1000 && smoothY > -1000) {
        const localY = smoothY - offsetY;
        const radius = 230;
        const rSq = radius * radius;
        for (let i = 0; i < edges.length; i++) {
          const a = nodes[edges[i][0]];
          const b = nodes[edges[i][1]];
          const mx = (a.x + b.x) * 0.5;
          const my = (a.y + b.y) * 0.5;
          const dx = mx - smoothX;
          const dy = my - localY;
          const dSq = dx * dx + dy * dy;
          if (dSq < rSq) {
            const strength = 1 - Math.sqrt(dSq) / radius;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(strength * strength * 0.18).toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }
        }
      }

      // 4. Travelling crisp monochrome LED light pulses along the hexagonal tracks
      if (!prefersReducedMotion) {
        for (let i = 0; i < pulses.length; i++) {
          const p = pulses[i];
          p.progress += p.speed;

          if (p.progress >= 1) {
            p.progress = 0;
            const currentNode = nodes[p.toIdx];
            if (currentNode && currentNode.neighbors.length > 0) {
              const candidates = currentNode.neighbors.filter((idx) => idx !== p.prevIdx);
              const pool = candidates.length > 0 ? candidates : currentNode.neighbors;
              p.prevIdx = p.toIdx;
              p.fromIdx = p.toIdx;
              p.toIdx = pool[Math.floor(Math.random() * pool.length)];
            }
          }

          const a = nodes[p.fromIdx];
          const b = nodes[p.toIdx];
          if (!a || !b) continue;

          const headX = a.x + (b.x - a.x) * p.progress;
          const headY = a.y + (b.y - a.y) * p.progress;
          const tailT = Math.max(0, p.progress - 0.55);
          const tailX = a.x + (b.x - a.x) * tailT;
          const tailY = a.y + (b.y - a.y) * tailT;

          const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
          grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          grad.addColorStop(0.7, 'rgba(235, 238, 248, 0.24)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0.72)');

          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(headX, headY);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Soft specular LED head dot
          ctx.beginPath();
          ctx.arc(headX, headY, 2, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
          ctx.fill();
        }
      }

      ctx.restore();
    };

    const loop = (now: number) => {
      rafId = window.requestAnimationFrame(loop);
      if (isHidden) return;

      if (pointerX > -1000) {
        if (smoothX < -1000) {
          smoothX = pointerX;
          smoothY = pointerY;
        } else {
          smoothX += (pointerX - smoothX) * 0.12;
          smoothY += (pointerY - smoothY) * 0.12;
        }
      } else {
        smoothX = -9999;
        smoothY = -9999;
      }

      drawStaticFrame(now * 0.001);
    };

    if (prefersReducedMotion) {
      drawStaticFrame(0);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Subtle monochrome top/bottom vignette keeping pure showroom depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.055)_0%,rgba(0,0,0,0)_52%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/70" />
    </div>
  );
}
