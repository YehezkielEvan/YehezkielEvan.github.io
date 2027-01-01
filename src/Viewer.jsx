import { useCallback, useEffect, useRef, useState } from "react";

// Penampil gambar layar penuh: perbesar (tombol, roda mouse, cubit), geser, dan pindah gambar.
export default function Viewer({ items, index, lang, labels, onIndex, onClose }) {
  const dialog = useRef(null);
  const stage = useRef(null);
  const [size, setSize] = useState(null); // ukuran asli gambar
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [zoom, setZoom] = useState(1);
  const anchor = useRef(null);
  const drag = useRef(null);
  const pinch = useRef(null);
  const item = items[index];

  const fit = size?.src === item.src && box.w ? Math.min(box.w / size.w, box.h / size.h) : 0;
  const max = fit ? Math.max(4, 1.5 / fit) : 8; // sampai 150% ukuran asli

  // Perbesar dengan titik (x, y) di layar sebagai pusat.
  const zoomTo = useCallback((next, x, y) => {
    const el = stage.current;
    const r = el.getBoundingClientRect();
    const px = x === undefined ? r.width / 2 : x - r.left;
    const py = y === undefined ? r.height / 2 : y - r.top;
    const img = el.firstElementChild;
    if (img) anchor.current = { fx: (el.scrollLeft + px - img.offsetLeft) / img.offsetWidth, fy: (el.scrollTop + py - img.offsetTop) / img.offsetHeight, px, py };
    setZoom((z) => Math.min(max, Math.max(1, typeof next === "function" ? next(z) : next)));
  }, [max]);

  useEffect(() => {
    const el = stage.current, a = anchor.current, img = el?.firstElementChild;
    if (!a || !img) return;
    el.scrollLeft = img.offsetLeft + a.fx * img.offsetWidth - a.px;
    el.scrollTop = img.offsetTop + a.fy * img.offsetHeight - a.py;
    anchor.current = null;
  }, [zoom]);

  useEffect(() => { dialog.current.showModal(); }, []);
  useEffect(() => { setZoom(1); anchor.current = null; }, [index]);

  useEffect(() => {
    const el = stage.current;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    const watch = new ResizeObserver(measure);
    watch.observe(el);
    measure();
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    const el = stage.current;
    const wheel = (e) => { e.preventDefault(); zoomTo((z) => z * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); };
    const span = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const move = (e) => {
      if (e.touches.length !== 2) return;
      e.preventDefault();
      const d = span(e.touches);
      if (pinch.current) {
        const ratio = d / pinch.current;
        zoomTo((z) => z * ratio, (e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2);
      }
      pinch.current = d;
    };
    const end = () => { pinch.current = null; };
    el.addEventListener("wheel", wheel, { passive: false });
    el.addEventListener("touchmove", move, { passive: false });
    el.addEventListener("touchend", end);
    return () => { el.removeEventListener("wheel", wheel); el.removeEventListener("touchmove", move); el.removeEventListener("touchend", end); };
  }, [zoomTo]);

  const step = (by) => onIndex((index + by + items.length) % items.length);

  return (
    <dialog
      ref={dialog}
      className="viewer"
      onClose={onClose}
      aria-label={item[lang].title}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" && zoom === 1) step(1);
        if (e.key === "ArrowLeft" && zoom === 1) step(-1);
        if (e.key === "+" || e.key === "=") zoomTo((z) => z * 1.5);
        if (e.key === "-") zoomTo((z) => z / 1.5);
        if (e.key === "0") setZoom(1);
      }}
    >
      <div className="viewer-bar">
        <p><strong>{item[lang].title}</strong><span>{item[lang].caption}</span></p>
        <div>
          {items.length > 1 && <>
            <button onClick={() => step(-1)} aria-label={labels.prev}>‹</button>
            <span className="count">{index + 1} / {items.length}</span>
            <button onClick={() => step(1)} aria-label={labels.next}>›</button>
          </>}
          <button onClick={() => zoomTo((z) => z / 1.5)} aria-label={labels.out} disabled={zoom <= 1}>−</button>
          <button onClick={() => zoomTo((z) => z * 1.5)} aria-label={labels.in} disabled={zoom >= max}>+</button>
          <button onClick={() => setZoom(1)}>{labels.fit}</button>
          <a href={item.src} target="_blank" rel="noreferrer">{labels.original}</a>
          <button onClick={() => dialog.current.close()}>{labels.close}</button>
        </div>
      </div>
      <div
        className={`viewer-stage${zoom > 1 ? " zoomed" : ""}`}
        ref={stage}
        onDoubleClick={(e) => zoomTo(zoom > 1 ? 1 : 3, e.clientX, e.clientY)}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || e.button !== 0) return;
          e.preventDefault();
          drag.current = { x: e.clientX, y: e.clientY, left: stage.current.scrollLeft, top: stage.current.scrollTop };
          stage.current.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          stage.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
          stage.current.scrollTop = drag.current.top - (e.clientY - drag.current.y);
        }}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
      >
        <img
          key={item.src}
          src={item.src}
          alt={`${item[lang].title}. ${item[lang].caption}`}
          draggable="false"
          onLoad={(e) => setSize({ src: item.src, w: e.target.naturalWidth, h: e.target.naturalHeight })}
          style={fit ? { width: size.w * fit * zoom, height: size.h * fit * zoom } : { maxWidth: "100%", maxHeight: "100%" }}
        />
      </div>
    </dialog>
  );
}
