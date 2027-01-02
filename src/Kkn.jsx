import { useState } from "react";
import Viewer from "./Viewer.jsx";
import Clip from "./Clip.jsx";

const photo = (file, id, en) => ({
  src: `karya/kkn/${file}.webp`,
  thumb: `karya/kkn/${file}-kecil.webp`,
  key: file,
  id: { title: id[0], caption: id[1] },
  en: { title: en[0], caption: en[1] },
});

const photos = [
  photo("bendung", ["Bendung yang kami bangun", "Dusun Kiarakoneng 1, Desa Talagasari, Subang"], ["The weir we built", "Kiarakoneng 1, Talagasari village, Subang"]),
  photo("tim", ["Kelompok H2One", "Part of KKN ITB 2026"], ["The H2One group", "Part of KKN ITB 2026"]),
];

const text = {
  id: { title: "Air bersih untuk Kiarakoneng", group: "Kelompok H2One, part of KKN ITB 2026", role: "Ketua Tim Publikasi dan Media",
    body: "Kami mengoptimalkan sistem distribusi air bersih di Dusun Kiarakoneng 1, Desa Talagasari, Subang, dengan membangun:",
    built: ["Bak penampung sentral", "Bendung"],
    brand: "Saya memimpin tim publikasi dan media H2One, sekaligus merancang logonya. Lihat hasilnya di", logo: "Logo H2One", clip: "Mengecat logo di bendung",
    zoom: { fit: "Pas layar", in: "Perbesar", out: "Perkecil", prev: "Sebelumnya", next: "Berikutnya", original: "Buka gambar", close: "Tutup" } },
  en: { title: "Clean water for Kiarakoneng", group: "H2One group, part of KKN ITB 2026", role: "Head of Publication and Media",
    body: "We improved the clean water distribution system in Kiarakoneng 1, Talagasari village, Subang, by building:",
    built: ["A central storage tank", "A weir"],
    brand: "I led H2One’s publication and media team and designed its logo. See the work at", logo: "H2One logo", clip: "Painting logos on the weir",
    zoom: { fit: "Fit", in: "Zoom in", out: "Zoom out", prev: "Previous", next: "Next", original: "Open image", close: "Close" } },
};

export default function Kkn({ lang }) {
  const [view, setView] = useState(null);
  const t = text[lang];
  const tile = (i) => (
    <button className={photos[i].key} onClick={() => setView(i)} aria-label={`${photos[i][lang].title}: ${photos[i][lang].caption}`}>
      <img src={photos[i].thumb} alt="" loading="lazy" />
    </button>
  );
  return (
    <section id="kkn" className="wrap">
      <div className="kkn">
        {tile(0)}
        <div className="kkn-text">
          <h2>{t.title}</h2>
          <p className="org">{t.group}<br />{t.role}</p>
          <p>{t.body}</p>
          <ul>{t.built.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="brand-row">
            <img src="karya/kkn/logo-h2one.webp" alt={t.logo} width="76" height="76" loading="lazy" />
            <p>{t.brand} <a href="https://www.instagram.com/h2one__/" target="_blank" rel="noreferrer">@h2one__</a></p>
          </div>
        </div>
        <Clip dir="karya/kkn" name="video-kkn" label={t.clip} lang={lang} />
        {tile(1)}
      </div>
      {view !== null && <Viewer items={photos} index={view} lang={lang} labels={t.zoom} onIndex={setView} onClose={() => setView(null)} />}
    </section>
  );
}
