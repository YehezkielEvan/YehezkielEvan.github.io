import { useEffect, useRef, useState } from "react";

const words = {
  id: { play: "Putar", pause: "Jeda", on: "Nyalakan suara", off: "Matikan suara" },
  en: { play: "Play", pause: "Pause", on: "Sound on", off: "Sound off" },
};

// Video berulang tanpa suara yang berputar selama terlihat di layar.
export default function Clip({ name, label, lang, loud, onLoud }) {
  const video = useRef(null);
  const wanted = useRef(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [playing, setPlaying] = useState(false);
  const t = words[lang];

  useEffect(() => {
    const el = video.current;
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && wanted.current) el.play().catch(() => {});
      else if (!entry.isIntersecting) el.pause();
    }, { threshold: 0.35 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  useEffect(() => { video.current.muted = !loud; }, [loud]);

  const toggle = () => {
    wanted.current = video.current.paused;
    if (wanted.current) video.current.play().catch(() => {}); else video.current.pause();
  };
  const sound = () => {
    video.current.muted = loud; // langsung di dalam klik supaya diizinkan browser
    onLoud(!loud);
    if (!loud && video.current.paused) toggle();
  };

  return (
    <figure className={`clip ${name}`}>
      <video ref={video} src={`karya/drum/${name}.mp4`} poster={`karya/drum/${name}.webp`} muted loop playsInline preload="none" aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onClick={toggle} />
      <figcaption>
        <span>{label}</span>
        <span className="clip-buttons">
          <button onClick={toggle}>{playing ? t.pause : t.play}</button>
          <button onClick={sound} aria-pressed={loud}>{loud ? t.off : t.on}</button>
        </span>
      </figcaption>
    </figure>
  );
}
