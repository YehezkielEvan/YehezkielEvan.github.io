import { useState } from "react";
import Viewer from "./Viewer.jsx";
import Clip from "./Clip.jsx";

// Dokumentasi asisten praktikum: dua video dan empat foto di halaman, satu foto lagi di penampil.
const photo = (file, id, en) => ({
  src: `karya/mekflu/${file}.webp`,
  thumb: `karya/mekflu/${file}-kecil.webp`,
  key: file,
  id: { title: id[0], caption: id[1] },
  en: { title: en[0], caption: en[1] },
});

const photos = [
  photo("saya", ["Mendampingi praktikum", "Di laboratorium bersama praktikan"], ["Assisting a lab session", "In the laboratory with students"]),
  photo("kelompok", ["Kerja kelompok", "Praktikan membaca alat dan mencatat data"], ["Group work", "Students reading the apparatus and taking notes"]),
  photo("alat", ["Diskusi di alat uji", "Membahas pembacaan pada tabung"], ["Discussion at the apparatus", "Going over the tube readings"]),
  photo("ruang", ["Sesi praktikum", "Beberapa kelompok bekerja bersamaan"], ["Lab session", "Several groups working at once"]),
  photo("pose", ["Di sela praktikum", "Selfie di laboratorium"], ["Between experiments", "A selfie in the laboratory"]),
];

const text = {
  id: { title: "Asisten praktikum Mekanika Fluida", lead: "Di ITB, Agustus sampai Desember 2026: membuat soal tes awal, membimbing sesi praktikum, dan menilai laporan.",
    quiz: "Membuat soal tes awal", session: "Suasana praktikum",
    zoom: { fit: "Pas layar", in: "Perbesar", out: "Perkecil", prev: "Sebelumnya", next: "Berikutnya", original: "Buka gambar", close: "Tutup" } },
  en: { title: "Fluid Mechanics lab assistant", lead: "At ITB, August to December 2026: writing pre-lab test questions, guiding lab sessions and grading reports.",
    quiz: "Writing a pre-lab test", session: "During a lab session",
    zoom: { fit: "Fit", in: "Zoom in", out: "Zoom out", prev: "Previous", next: "Next", original: "Open image", close: "Close" } },
};

export default function Lab({ lang }) {
  const [view, setView] = useState(null);
  const t = text[lang];
  const tile = (key) => {
    const i = photos.findIndex((p) => p.key === key), p = photos[i];
    return (
      <button className={key} onClick={() => setView(i)} aria-label={`${p[lang].title}: ${p[lang].caption}`}>
        <img src={p.thumb} alt="" loading="lazy" />
      </button>
    );
  };
  return (
    <section id="lab" className="wrap">
      <div className="lab">
        <div className="lab-text"><h2>{t.title}</h2><p className="lead">{t.lead}</p></div>
        <Clip dir="karya/mekflu" name="soal" label={t.quiz} lang={lang} />
        <Clip dir="karya/mekflu" name="praktikum" label={t.session} lang={lang} />
        {tile("kelompok")}
        {tile("saya")}
        {tile("alat")}
        {tile("ruang")}
      </div>
      {view !== null && <Viewer items={photos} index={view} lang={lang} labels={t.zoom} onIndex={setView} onClose={() => setView(null)} />}
    </section>
  );
}
