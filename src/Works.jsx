import { useEffect, useRef, useState } from "react";
import { works } from "./data.js";

// Sampul bawaan, dipakai selama kartu belum punya foto.
function Art({ type }) {
  const n = Array.from({ length: 11 }, (_, i) => i);
  return (
    <svg className="art" viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {type === "contour" && n.map((i) => <path key={i} d={`M-20 ${40 + i * 24} C 80 ${-10 + i * 30}, 170 ${120 + i * 14}, 260 ${50 + i * 22} S 380 ${30 + i * 26}, 430 ${70 + i * 18}`} />)}
      {type === "flow" && n.map((i) => { const y = 20 + i * 22, b = (y - 130) * 0.2 + (y < 130 ? -46 : 46) * Math.max(0, 1 - Math.abs(y - 130) / 150); return <path key={i} d={`M-10 ${y} C 100 ${y}, 120 ${y + b}, 200 ${y + b} S 300 ${y}, 410 ${y}`} />; })}
      {type === "rings" && n.map((i) => <circle key={i} cx="290" cy="90" r={14 + i * 26} />)}
      {type === "waves" && n.map((i) => <path key={i} d={`M-10 ${30 + i * 22} q 52 -26 104 0 t 104 0 t 104 0 t 104 0`} />)}
    </svg>
  );
}

export default function Works({ lang, ui }) {
  const [filter, setFilter] = useState("*");
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  const tags = [...new Set(works.map((w) => w[lang].tag))];
  const shown = works.filter((w) => filter === "*" || w[lang].tag === filter);

  useEffect(() => setFilter("*"), [lang]);
  useEffect(() => { if (active && !dialog.current.open) dialog.current.showModal(); }, [active]);

  return (
    <section id="work" className="wrap">
      <div className="head">
        <div><h2>{ui.workTitle}</h2><p className="lead">{ui.workText}</p></div>
        <div className="filters">
          {["*", ...tags].map((t) => (
            <button key={t} aria-pressed={filter === t} onClick={() => setFilter(t)}>{t === "*" ? ui.all : t}</button>
          ))}
        </div>
      </div>
      <div className="grid">
        {shown.map((w) => (
          <button className={`card ${w.art}`} key={w.key} onClick={() => setActive(w)} aria-label={`${ui.open}: ${w[lang].title}`}>
            {w.photos[0] ? <img src={w.photos[0]} alt="" loading="lazy" /> : <Art type={w.art} />}
            <span className="card-text">
              <span className="tag">{w[lang].tag}</span>
              <strong>{w[lang].title}</strong>
              <span>{w[lang].org}</span>
            </span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} onClose={() => setActive(null)} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {active && (
          <div className="modal">
            <h3>{active[lang].title}</h3>
            <p className="org">{active[lang].org}</p>
            <p>{active[lang].desc}</p>
            {active.photos.map((src) => <img key={src} src={src} alt={active[lang].title} />)}
            <div className="actions">
              {active.file && <a className="btn primary" href={active.file} target="_blank" rel="noreferrer">{ui.file}</a>}
              <button className="btn" onClick={() => dialog.current.close()}>{ui.close}</button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
