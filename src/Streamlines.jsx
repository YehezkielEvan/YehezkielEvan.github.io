import { useEffect, useRef } from "react";

// Aliran potensial mengitari silinder (pilar): psi = y(1 - R²/(x² + y²)).
// Foto di hero menjadi "pilar" yang dilewati garis arus.
export default function Streamlines({ targetRef }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lines = [], frame = 0, w = 0, h = 0;

    const build = () => {
      const box = canvas.getBoundingClientRect();
      const t = targetRef.current.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      w = box.width; h = box.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cx = t.left - box.left + t.width / 2;
      const cy = t.top - box.top + t.height / 2;
      const R = t.width / 2 + 18;
      const gap = 24;
      lines = [];
      for (let k = -Math.ceil(h / gap); k <= Math.ceil(h / gap); k++) {
        const psi = (k + 0.5) * gap;
        const side = Math.sign(psi);
        const pts = [];
        for (let px = -20; px <= w + 20; px += 7) {
          const x = px - cx;
          let lo = Math.sqrt(Math.max(0, R * R - x * x));
          let hi = Math.abs(psi) + R + 1;
          for (let i = 0; i < 24; i++) {
            const m = (lo + hi) / 2;
            if (m * (1 - (R * R) / (x * x + m * m)) > Math.abs(psi)) hi = m; else lo = m;
          }
          pts.push([px, cy + side * lo]);
        }
        const near = Math.max(0, 1 - Math.abs(psi) / (h * 0.75));
        if (near > 0) lines.push({ pts, near, speed: 0.35 + near * 0.5, phase: (k * 97) % 300 });
      }
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, w, h);
      for (const l of lines) {
        ctx.beginPath();
        l.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.setLineDash([]);
        ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(86, 190, 224, ${0.05 + l.near * 0.16})`;
        ctx.stroke();
        ctx.setLineDash([46, 260]);
        ctx.lineDashOffset = -(time * 0.06 * l.speed + l.phase);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = `rgba(126, 232, 220, ${0.18 + l.near * 0.6})`;
        ctx.stroke();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };

    const start = () => { cancelAnimationFrame(frame); build(); draw(0); };
    const observer = new ResizeObserver(start);
    observer.observe(canvas);
    document.fonts?.ready.then(start);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [targetRef]);
  return <canvas ref={ref} className="streams" aria-hidden="true" />;
}
