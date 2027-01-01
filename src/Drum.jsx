import { useState } from "react";
import Viewer from "./Viewer.jsx";
import Clip from "./Clip.jsx";

// Bagian drum: satu foto utama selebar layar, dua video, dan dua foto pendukung. Sisanya ada di penampil foto.
const photo = (file, id, en) => ({
  src: `karya/drum/${file}.webp`,
  thumb: `karya/drum/${file}-kecil.webp`,
  key: file,
  id: { title: id[0], caption: id[1] },
  en: { title: en[0], caption: en[1] },
});

const photos = [
  photo("utama", ["Bermain drum", "Mengiringi pujian dalam ibadah"], ["On the drums", "Accompanying worship"]),
  photo("tim-natal", ["Tim pelayanan Natal", "Bersama tim di depan pohon Natal"], ["Christmas service team", "With the team by the Christmas tree"]),
  photo("tim-pohon", ["Tim musik dan pujian", "Foto bersama di panggung"], ["Music and worship team", "Group photo on stage"]),
  photo("band", ["Ibadah bersama", "Bermain bersama band dan penyanyi"], ["Worship service", "Playing with the band and singers"]),
  photo("balik-drum", ["Dari balik drum", "Drum elektrik dan suasana Natal"], ["Behind the kit", "Electronic drums at Christmas"]),
  photo("tim-awal-tahun", ["Tim awal tahun", "Pelayanan di awal tahun"], ["New Year team", "Serving at the start of the year"]),
];

const clips = [
  { key: "video-drum", id: "Bermain drum saat ibadah", en: "Drumming during a service" },
  { key: "video-band", id: "Bersama tim musik", en: "With the music team" },
];

const text = {
  id: { title: "Drum dan pelayanan", lead: "Di luar kuliah, saya melayani sebagai pemain drum bersama tim musik gereja.", all: `Lihat ${photos.length} foto`,
    zoom: { fit: "Pas layar", in: "Perbesar", out: "Perkecil", prev: "Sebelumnya", next: "Berikutnya", original: "Buka gambar", close: "Tutup" } },
  en: { title: "Drums and ministry", lead: "Outside of class, I serve as a drummer with a church music team.", all: `View ${photos.length} photos`,
    zoom: { fit: "Fit", in: "Zoom in", out: "Zoom out", prev: "Previous", next: "Next", original: "Open image", close: "Close" } },
};

export default function Drum({ lang }) {
  const [loud, setLoud] = useState(null); // hanya satu video yang bersuara
  const [view, setView] = useState(null);
  const t = text[lang];
  return (
    <section id="drum">
      <div className="stage">
        <img src="sampul/drum.webp" alt={photos[0][lang].title} loading="lazy" />
        <div className="wrap">
          <h2>{t.title}</h2>
          <p>{t.lead}</p>
          <button className="btn" onClick={() => setView(0)}>{t.all}</button>
        </div>
      </div>
      <div className="wrap clips">
        {clips.map((c) => (
          <Clip key={c.key} dir="karya/drum" name={c.key} label={c[lang]} lang={lang} loud={loud === c.key} onLoud={(on) => setLoud(on ? c.key : null)} />
        ))}
      </div>
      <div className="wrap strip">
        {["band", "tim-natal"].map((key) => {
          const i = photos.findIndex((p) => p.key === key), p = photos[i];
          return (
            <button key={key} className={key} onClick={() => setView(i)} aria-label={`${p[lang].title}: ${p[lang].caption}`}>
              <img src={p.thumb} alt="" loading="lazy" />
            </button>
          );
        })}
      </div>
      {view !== null && <Viewer items={photos} index={view} lang={lang} labels={t.zoom} onIndex={setView} onClose={() => setView(null)} />}
    </section>
  );
}
