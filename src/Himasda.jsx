import { useState } from "react";
import Viewer from "./Viewer.jsx";

const photo = (file, id, en, page = true) => ({
  src: `karya/himasda/${file}.webp`,
  thumb: page && `karya/himasda/${file}-kecil.webp`,
  key: file,
  id: { title: id[0], caption: id[1] },
  en: { title: en[0], caption: en[1] },
});

// Lima foto pertama tampil di halaman, sisanya hanya di penampil foto.
const photos = [
  photo("voli", ["Bermain voli", "Dengan seragam himpunan"], ["Playing volleyball", "In the association’s jersey"]),
  photo("poster", ["Biro Media Kreatif", "Poster perkenalan biro"], ["Creative Media Bureau", "The bureau’s introduction poster"]),
  photo("bendera-himpunan", ["Bendera HIMASDA-ITB", "Di Puncak Panyawangan"], ["The HIMASDA-ITB flag", "At Panyawangan peak"]),
  photo("jaket", ["Malam bersama", "Berjaket himpunan, Oktober 2026"], ["A night together", "In association jackets, October 2026"]),
  photo("kebersamaan", ["Kebersamaan", "Bersama teman-teman himpunan"], ["Togetherness", "With friends from the association"]),
  photo("wisuda", ["Perayaan wisuda", "Di depan bendera himpunan"], ["Graduation celebration", "In front of the association’s flag"], false),
  photo("malam", ["Acara malam", "Foto bersama, Oktober 2026"], ["Evening event", "Group photo, October 2026"], false),
  photo("makan", ["Makan bersama", "Bersama teman seangkatan"], ["Eating together", "With classmates"], false),
  photo("motor", ["Arak-arakan malam", "Berkendara bersama"], ["Night convoy", "Riding together"], false),
];

const text = {
  id: { title: "HIMASDA-ITB", role: "Staf Biro Media Kreatif, Himpunan Mahasiswa Sumber Daya Air ITB",
    body: "Sejak Oktober 2025 saya ikut membuat konten visual dan digital himpunan, sekaligus aktif di olahraga dan kegiatan kebersamaannya.", all: `Lihat ${photos.length} foto`,
    zoom: { fit: "Pas layar", in: "Perbesar", out: "Perkecil", prev: "Sebelumnya", next: "Berikutnya", original: "Buka gambar", close: "Tutup" } },
  en: { title: "HIMASDA-ITB", role: "Creative Media Bureau staff, ITB Water Resources Student Association",
    body: "Since October 2025 I have helped produce the association’s visual and digital content, and joined its sports and social activities.", all: `View ${photos.length} photos`,
    zoom: { fit: "Fit", in: "Zoom in", out: "Zoom out", prev: "Previous", next: "Next", original: "Open image", close: "Close" } },
};

export default function Himasda({ lang }) {
  const [view, setView] = useState(null);
  const t = text[lang];
  return (
    <section id="himasda" className="pita">
      <div className="wrap hima">
        <div className="hima-text">
          <h2>{t.title}</h2>
          <p className="org">{t.role}</p>
          <p>{t.body}</p>
          <button className="btn" onClick={() => setView(0)}>{t.all}</button>
        </div>
        {photos.filter((p) => p.thumb).map((p, i) => (
          <button key={p.key} className={`shot ${p.key}`} onClick={() => setView(i)} aria-label={`${p[lang].title}: ${p[lang].caption}`}>
            <img src={p.thumb} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      {view !== null && <Viewer items={photos} index={view} lang={lang} labels={t.zoom} onIndex={setView} onClose={() => setView(null)} />}
    </section>
  );
}
