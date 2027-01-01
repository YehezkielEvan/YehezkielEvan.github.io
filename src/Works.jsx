import { useEffect, useRef, useState } from "react";
import { works } from "./data.js";
import { projects } from "./projects.js";
import { details } from "./details.js";
import { irigasi } from "./irigasi.js";
import Viewer from "./Viewer.jsx";

const all = [irigasi, ...projects, ...works];

// Angka dari laporan: rasio Qd/Qp ruas D01-D18 dan pencairan biaya per tahun (Rp miliar).
const ratio = [1.02, 0.32, 0, 0.25, 0.7, 0.3, 0.24, 0.21, 0.71, 0, 1.48, 1.57, 0.85, 1.38, 1.19, 0.82, 0, 1.08];
const invest = [1501.35, 1776.59, 892.47];
// Debit andalan Q80 Jan-Des (m3/s): historis dan median lima model.
const past = [6.74, 6.01, 5.67, 7.16, 3.22, 2.23, 2.14, 2.46, 4.55, 5.28, 6.21, 7.15];
const future = [6.48, 5.35, 4.7, 6.42, 3.34, 3.61, 2.94, 3.36, 4.05, 5.3, 5.74, 7.47];
const line = (values) => values.map((v, i) => `${8 + i * 31.3},${125 - v * 15}`).join(" ");

function Chart({ type }) {
  return (
    <svg className="chart" viewBox="0 0 360 140" aria-hidden="true">
      {type === "ratio" && ratio.map((r, i) => {
        const h = Math.max(3, r * 75);
        return <rect key={i} className={r < 1 ? "bad" : "ok"} x={4 + i * 20} y={138 - h} width="13" height={h} rx="2" />;
      })}
      {type === "ratio" && <line x1="0" x2="360" y1="63" y2="63" />}
      {type === "invest" && invest.map((v, i) => <rect key={i} className="ok" x={30 + i * 115} y={138 - v * 0.065} width="70" height={v * 0.065} rx="4" />)}
      {type === "invest" && <polyline points="65,95 180,40 295,12" />}
      {type === "debit" && <polyline className="hist" points={line(past)} />}
      {type === "debit" && <polyline className="proj" points={line(future)} />}
      {type === "debit" && [..."JFMAMJJASOND"].map((m, i) => <text key={i} x={8 + i * 31.3} y="138">{m}</text>)}
    </svg>
  );
}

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

function Table({ rows }) {
  const [head, ...body] = rows;
  return (
    <table>
      <thead><tr>{head.map((cell) => <th key={cell} scope="col">{cell}</th>)}</tr></thead>
      <tbody>{body.map((row) => <tr key={row[0]}>{row.map((cell, i) => (i ? <td key={i}>{cell}</td> : <th key={i} scope="row">{cell}</th>))}</tr>)}</tbody>
    </table>
  );
}

export default function Works({ lang, ui }) {
  const [filter, setFilter] = useState("*");
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  const [view, setView] = useState(null);
  const tags = [...new Set(all.map((w) => w[lang].tag))];
  const shown = all.filter((w) => filter === "*" || w[lang].tag === filter);

  useEffect(() => setFilter("*"), [lang]);
  useEffect(() => {
    if (!active || dialog.current.open) return;
    dialog.current.showModal();
    // Jangan lompat ke gambar pertama: mulai dari judul.
    dialog.current.focus({ preventScroll: true });
    dialog.current.scrollTop = 0;
  }, [active]);
  const sheets = active?.gallery?.flatMap((group) => group.items) ?? [];
  const rows = (active && (active.details ?? details[active.key])?.[lang]) ?? [];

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
          <button className={`card ${w.featured ? "featured" : w.art || w.chart}`} key={w.key} onClick={() => setActive(w)} aria-label={`${ui.open}: ${w[lang].title}`}>
            {w.cover ? <img className="cover" src={w.cover} alt="" /> : w.chart ? <Chart type={w.chart} /> : w.photos[0] ? <img src={w.photos[0]} alt="" loading="lazy" /> : <Art type={w.art} />}
            <span className="card-text">
              <span className="tag">{w[lang].tag}</span>
              <strong>{w[lang].title}</strong>
              <span>{w[lang].org}</span>
            </span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className={active?.gallery ? "wide" : ""} onClose={() => { setActive(null); setView(null); }} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {active && (
          <div className="modal">
            <h3>{active[lang].title}</h3>
            <p className="org">{active[lang].org}</p>
            <p>{active[lang].desc}</p>
            {active[lang].stats && <ul className="stats">{active[lang].stats.map(([v, l]) => <li key={l}><strong>{v}</strong><span>{l}</span></li>)}</ul>}
            {active.chart && <figure><Chart type={active.chart} /><figcaption>{active[lang].note}</figcaption></figure>}
            {active.gallery && (
              <div className="detail drawings">
                <h4>{active[lang].drawings}</h4>
                <p>{active[lang].hint}</p>
                {active.gallery.map((group) => (
                  <div key={group.en}>
                    <h5>{group[lang]}</h5>
                    <div className="sheets">
                      {group.items.map((item) => (
                        <button key={item.src} onClick={() => setView(sheets.indexOf(item))}>
                          <span className="frame"><img src={item.thumb} alt="" loading="lazy" /></span>
                          <strong>{item[lang].title}</strong>
                          <span>{item[lang].caption}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {rows.map(([head, body]) => (
              <div className="detail" key={head}>
                <h4>{head}</h4>
                {body.table ? <Table rows={body.table} /> : Array.isArray(body) ? <ul>{body.map((item) => <li key={item}>{item}</li>)}</ul> : <p>{body}</p>}
              </div>
            ))}
            {active.photos?.map((src) => <img key={src} src={src} alt={active[lang].title} />)}
            <div className="actions">
              {active.file && <a className="btn primary" href={active.file} target="_blank" rel="noreferrer">{ui.file}</a>}
              <button className="btn" onClick={() => dialog.current.close()}>{ui.close}</button>
            </div>
          </div>
        )}
      </dialog>
      {view !== null && sheets[view] && (
        <Viewer items={sheets} index={view} lang={lang} labels={active[lang].zoom} onIndex={setView} onClose={() => setView(null)} />
      )}
    </section>
  );
}
