import { useEffect, useRef } from 'react';

// Dust effect: wherever the cursor passes over the image, that part breaks
// into dust particles that drift away, leaving a hole that slowly heals
// back to the original image. Plain <img> is shown when idle, and for users
// who prefer reduced motion.

const MAX_PARTICLES = 5000;
const RADIUS = 48; // cursor brush size in CSS px

export default function SwipeImage({ className = '', wrapperClassName = '', ...imgProps }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !img || !canvas) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    // Hole mask (low resolution, scaled up when used = soft edges).
    const hole = document.createElement('canvas');
    const hx = hole.getContext('2d');
    const HOLE_SCALE = 0.25;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let pixels = null; // image RGBA at canvas size, for particle colours
    let ready = false;

    const prepare = () => {
      const r = img.getBoundingClientRect();
      if (!r.width || !img.naturalWidth) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.width = Math.max(1, Math.round(r.width * dpr));
      H = canvas.height = Math.max(1, Math.round(r.height * dpr));
      hole.width = Math.max(1, Math.round(W * HOLE_SCALE));
      hole.height = Math.max(1, Math.round(H * HOLE_SCALE));
      const off = document.createElement('canvas');
      off.width = W;
      off.height = H;
      const ox = off.getContext('2d');
      ox.drawImage(img, 0, 0, W, H);
      try {
        pixels = ox.getImageData(0, 0, W, H).data;
        ready = true;
      } catch {
        ready = false;
      }
    };

    if (img.complete && img.naturalWidth) prepare();
    else img.addEventListener('load', prepare, { once: true });
    const ro = new ResizeObserver(prepare);
    ro.observe(img);

    const particles = [];
    let raf = 0;
    let holeEnergy = 0;
    let last = null;
    let inside = false; // holes only heal after the cursor leaves the photo

    const setActive = (on) => {
      canvas.style.opacity = on ? '1' : '0';
      img.style.opacity = on ? '0' : '1';
    };

    const spawn = (cx, cy, radius, vx, vy) => {
      const count = Math.round(radius * 0.7);
      for (let i = 0; i < count && particles.length < MAX_PARTICLES; i += 1) {
        const a = Math.random() * Math.PI * 2;
        const d = Math.sqrt(Math.random()) * radius;
        const x = Math.round(cx + Math.cos(a) * d);
        const y = Math.round(cy + Math.sin(a) * d);
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        const k = (y * W + x) * 4;
        if (pixels[k + 3] < 40) continue; // skip transparent areas
        const push = 0.6 + Math.random() * 1.6;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * push + vx * 0.15 + (0.6 + Math.random()) * dpr,
          vy: Math.sin(a) * push + vy * 0.15 - (0.4 + Math.random() * 0.8) * dpr,
          life: 1,
          decay: 0.008 + Math.random() * 0.014,
          size: (0.8 + Math.random() * 1.8) * dpr,
          c: `${pixels[k]},${pixels[k + 1]},${pixels[k + 2]}`,
        });
      }
    };

    const frame = () => {
      // Heal the hole a little every frame, but only once the cursor has left.
      if (!inside) {
        hx.globalCompositeOperation = 'destination-out';
        hx.fillStyle = 'rgba(0,0,0,0.035)';
        hx.fillRect(0, 0, hole.width, hole.height);
        hx.globalCompositeOperation = 'source-over';
        holeEnergy *= 0.965;
      }

      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(img, 0, 0, W, H);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.drawImage(hole, 0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.vx += (Math.random() - 0.45) * 0.25 * dpr;
        p.vy += (Math.random() - 0.6) * 0.2 * dpr;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${p.c},${p.life.toFixed(3)})`;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      if (particles.length || (!inside && holeEnergy > 0.02)) raf = requestAnimationFrame(frame);
      else if (inside) raf = 0; // hole stays open while the cursor is on the photo
      else {
        raf = 0;
        hx.clearRect(0, 0, hole.width, hole.height);
        setActive(false);
      }
    };

    const blowAway = (x, y, vx, vy) => {
      const radius = RADIUS * dpr;
      const hxp = x * HOLE_SCALE;
      const hyp = y * HOLE_SCALE;
      const hr = radius * HOLE_SCALE;
      const g = hx.createRadialGradient(hxp, hyp, 0, hxp, hyp, hr);
      g.addColorStop(0, 'rgba(0,0,0,0.9)');
      g.addColorStop(0.6, 'rgba(0,0,0,0.5)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      hx.fillStyle = g;
      hx.fillRect(hxp - hr, hyp - hr, hr * 2, hr * 2);
      spawn(x, y, radius, vx, vy);
      holeEnergy = 1;
    };

    const onLeave = () => {
      last = null;
      inside = false;
      if (holeEnergy > 0.02 && !raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      if (!ready) return;
      const r = img.getBoundingClientRect();
      const x = (e.clientX - r.left) * dpr;
      const y = (e.clientY - r.top) * dpr;
      if (x < 0 || y < 0 || x > W || y > H) { onLeave(); return; }
      inside = true;
      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const len = Math.hypot(dx, dy);
        if (len < 2) return;
        const steps = Math.min(Math.ceil(len / (18 * dpr)), 8);
        for (let i = 1; i <= steps; i += 1) {
          blowAway(last.x + (dx * i) / steps, last.y + (dy * i) / steps, dx / steps, dy / steps);
        }
        setActive(true);
        if (!raf) raf = requestAnimationFrame(frame);
      }
      last = { x, y };
    };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      img.removeEventListener('load', prepare);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      img.style.opacity = '';
    };
  }, []);

  return (
    <div ref={wrapRef} className={`relative ${wrapperClassName}`}>
      <img ref={imgRef} className={className} {...imgProps} />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`${className} pointer-events-none`}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0 }}
      />
    </div>
  );
}
