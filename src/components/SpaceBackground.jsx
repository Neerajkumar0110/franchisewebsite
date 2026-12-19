import { useEffect, useRef } from 'react';

/* Space-style background for the whole site: a three-layer starfield that
   twinkles and drifts with scroll + mouse parallax, rare shooting stars, and two
   slow nebula glows in the brand blue / teal. Sits behind all content, never
   catches clicks, pauses when the tab is hidden, and shows a still sky for
   visitors who prefer reduced motion. */

const LAYERS = [
  { count: 90, size: [0.4, 0.9], alpha: [0.25, 0.55], depth: 0.012 }, // far
  { count: 55, size: [0.7, 1.3], alpha: [0.4, 0.75], depth: 0.03 }, // mid
  { count: 22, size: [1.1, 1.9], alpha: [0.6, 1], depth: 0.06 }, // near
];
const TINTS = ['234,240,250', '157,187,255', '94,234,212']; // white, brand blue, brand teal

const rand = (a, b) => a + Math.random() * (b - a);

export default function SpaceBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let w = 0;
    let h = 0;
    let dpr = 1;
    let stars = [];
    let comets = [];
    let raf = 0;
    let last = 0;
    let nextComet = performance.now() + rand(3500, 7000);
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollY = window.scrollY;

    const build = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const density = w < 700 ? 0.55 : 1; // lighter on phones
      stars = [];
      LAYERS.forEach((L, li) => {
        const n = Math.round(L.count * density);
        for (let i = 0; i < n; i++) {
          stars.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: rand(L.size[0], L.size[1]),
            a: rand(L.alpha[0], L.alpha[1]),
            depth: L.depth,
            tw: rand(0.4, 1.6), // twinkle speed
            ph: rand(0, Math.PI * 2),
            drift: rand(0.4, 1) * (li + 1) * 0.6, // px per second
            tint: li === 2 && Math.random() < 0.5 ? TINTS[1 + Math.floor(Math.random() * 2)] : TINTS[0],
          });
        }
      });
    };

    const spawnComet = () => {
      const fromLeft = Math.random() < 0.5;
      const speed = rand(520, 760);
      const angle = rand(0.35, 0.6); // downward slope
      comets.push({
        x: fromLeft ? rand(0, w * 0.5) : rand(w * 0.5, w),
        y: rand(-20, h * 0.35),
        vx: (fromLeft ? 1 : -1) * Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        max: rand(0.9, 1.4),
        len: rand(90, 150),
        tint: Math.random() < 0.5 ? TINTS[1] : TINTS[2],
      });
    };

    const draw = (t, dt, still) => {
      ctx.clearRect(0, 0, w, h);
      // ease the mouse parallax so it glides rather than snaps
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      for (const s of stars) {
        if (!still) {
          s.y += s.drift * dt;
          if (s.y > h + 4) {
            s.y = -4;
            s.x = Math.random() * w;
          }
        }
        // parallax: scroll moves near stars more than far ones; mouse shifts them slightly
        let y = s.y - scrollY * s.depth * 6 - mouse.y * s.depth * 40;
        y = ((y % (h + 8)) + (h + 8)) % (h + 8) - 4;
        const x = s.x - mouse.x * s.depth * 60;
        const tw = still ? 1 : 0.65 + 0.35 * Math.sin(t * 0.001 * s.tw + s.ph);
        ctx.globalAlpha = s.a * tw;
        ctx.fillStyle = `rgb(${s.tint})`;
        ctx.beginPath();
        ctx.arc(x, y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.5) {
          // soft halo on the brightest stars
          ctx.globalAlpha = s.a * tw * 0.18;
          ctx.beginPath();
          ctx.arc(x, y, s.r * 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (const c of comets) {
        const k = c.life / c.max;
        const fade = k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85;
        const mag = Math.hypot(c.vx, c.vy);
        const tx = c.x - (c.vx / mag) * c.len;
        const ty = c.y - (c.vy / mag) * c.len;
        const g = ctx.createLinearGradient(c.x, c.y, tx, ty);
        g.addColorStop(0, `rgba(${c.tint},${0.9 * fade})`);
        g.addColorStop(1, `rgba(${c.tint},0)`);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(c.x, c.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${0.95 * fade})`;
        ctx.beginPath();
        ctx.arc(c.x, c.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const frame = (t) => {
      const dt = Math.min((t - last) / 1000 || 0, 0.05);
      last = t;
      if (t > nextComet && comets.length < 2) {
        spawnComet();
        nextComet = t + rand(6000, 13000);
      }
      for (const c of comets) {
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.life += dt;
      }
      comets = comets.filter((c) => c.life < c.max && c.x > -200 && c.x < w + 200 && c.y < h + 200);
      draw(t, dt, false);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduceQuery.matches) {
        draw(0, 0, true);
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onResize = () => {
      build();
      start();
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onMove = (e) => {
      mouse.tx = e.clientX / w - 0.5;
      mouse.ty = e.clientY / h - 0.5;
    };
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else start();
    };

    build();
    start();
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    reduceQuery.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
      reduceQuery.removeEventListener('change', start);
    };
  }, []);

  return (
    <div className="space-bg" aria-hidden="true">
      <span className="space-nebula n1" />
      <span className="space-nebula n2" />
      <canvas ref={canvasRef} />
    </div>
  );
}
