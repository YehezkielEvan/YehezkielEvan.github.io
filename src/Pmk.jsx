import { useState } from "react";
import Viewer from "./Viewer.jsx";

const photo = (file, id, en) => ({
  src: `karya/pmk/${file}.webp`,
  thumb: `karya/pmk/${file}-kecil.webp`,
  key: file,
  id: { title: id[0], caption: id[1] },
  en: { title: en[0], caption: en[1] },
});

const photos = [
  photo("tim", ["Tim Intermedia", "Persekutuan Mahasiswa Kristen ITB"], ["The Intermedia team", "ITB Christian Student Fellowship"]),
  photo("permainan", ["Kegiatan kebersamaan", "Bermain tebak kata"], ["Team bonding", "A guessing game"]),
  photo("kebersamaan", ["Kumpul tim", "Bersama anggota Intermedia"], ["Team gathering", "With Intermedia members"]),
  photo("rekan", ["Rekan satu tim", "Selepas kumpul bersama"], ["Teammates", "After a gathering"]),
];

const text = {
  id: { title: "Intermedia PMK ITB", role: "Penanggung Jawab Intermedia, Persekutuan Mahasiswa Kristen ITB",
    body: "Sejak Maret 2026 saya memimpin tim yang mengurus:", work: ["Flyer dan materi publikasi", "Multimedia persekutuan"],
    zoom: { fit: "Pas layar", in: "Perbesar", out: "Perkecil", prev: "Sebelumnya", next: "Berikutnya", original: "Buka gambar", close: "Tutup" } },
  en: { title: "Intermedia at PMK ITB", role: "Head of Intermedia, ITB Christian Student Fellowship",
    body: "Since March 2026 I have led the team in charge of:", work: ["Flyers and publicity material", "Multimedia for the fellowship"],
    zoom: { fit: "Fit", in: "Zoom in", out: "Zoom out", prev: "Previous", next: "Next", original: "Open image", close: "Close" } },
};

export default function Pmk({ lang }) {
  const [view, setView] = useState(null);
  const t = text[lang];
  return (
    <section id="pmk" className="wrap">
      <div className="pmk">
        <div className="pmk-text">
          <h2>{t.title}</h2>
          <p className="org">{t.role}</p>
          <p>{t.body}</p>
          <ul>{t.work.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        {photos.map((p, i) => (
          <button key={p.key} className={p.key} onClick={() => setView(i)} aria-label={`${p[lang].title}: ${p[lang].caption}`}>
            <img src={p.thumb} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      {view !== null && <Viewer items={photos} index={view} lang={lang} labels={t.zoom} onIndex={setView} onClose={() => setView(null)} />}
    </section>
  );
}
