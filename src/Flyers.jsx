import { useState } from "react";

// Deretan flyer yang bergerak pelan dan memudar di kedua ujung. Isinya digandakan supaya geraknya tidak terputus.
export default function Flyers({ items, lang, label, words, onOpen }) {
  const [paused, setPaused] = useState(false);
  const row = (copy) => items.map((item, i) => (
    <button key={copy + item.src} onClick={() => onOpen(i)} tabIndex={copy ? -1 : 0} aria-hidden={copy ? true : undefined}
      aria-label={`${item[lang].title}: ${item[lang].caption}`}>
      <img src={item.src} alt="" width={item.w} height={item.h} loading="lazy" />
    </button>
  ));
  return (
    <div className="flyers">
      <div className="wrap flyers-head">
        <h3>{label}</h3>
        <button className="pill" onClick={() => setPaused(!paused)}>{paused ? words.play : words.pause}</button>
      </div>
      <div className="flyers-window">
        <div className="flyers-track" style={paused ? { animationPlayState: "paused" } : undefined}>{row(0)}{row(1)}</div>
      </div>
    </div>
  );
}
