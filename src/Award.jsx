import { useState } from "react";
import Viewer from "./Viewer.jsx";

// Penghargaan Dean's List. Nomor sertifikat, NIM, tanda tangan, dan nama teman di foto sudah dikaburkan.
const photo = (file, id, en) => ({
  src: `karya/deanslist/${file}.webp`,
  thumb: `karya/deanslist/${file}-kecil.webp`,
  key: file,
  id: { title: id[0], caption: id[1] },
  en: { title: en[0], caption: en[1] },
});

const photos = [
  photo("bersama", ["Penerima Dean’s List", "Bersama sesama penerima di ITB, Agustus 2026"], ["Dean’s List recipients", "With fellow recipients at ITB, August 2026"]),
  photo("saya", ["Sertifikat prestasi akademik", "Tahun akademik 2025/2026"], ["Academic achievement certificate", "Academic year 2025/2026"]),
];

const text = {
  id: { title: "Penerima Dean’s List", body: "Penghargaan prestasi akademik Program Studi Teknik dan Pengelolaan Sumber Daya Air, Fakultas Teknik Sipil dan Lingkungan ITB, tahun akademik 2025/2026.",
    zoom: { fit: "Pas layar", in: "Perbesar", out: "Perkecil", prev: "Sebelumnya", next: "Berikutnya", original: "Buka gambar", close: "Tutup" } },
  en: { title: "Dean’s List recipient", body: "Academic achievement award from the Water Resources Engineering and Management program, Faculty of Civil and Environmental Engineering, ITB, academic year 2025/2026.",
    zoom: { fit: "Fit", in: "Zoom in", out: "Zoom out", prev: "Previous", next: "Next", original: "Open image", close: "Close" } },
};

export default function Award({ lang }) {
  const [view, setView] = useState(null);
  const t = text[lang];
  return (
    <div className="award">
      <div className="award-text"><h3>{t.title}</h3><p>{t.body}</p></div>
      {photos.map((p, i) => (
        <button key={p.key} className={p.key} onClick={() => setView(i)} aria-label={`${p[lang].title}: ${p[lang].caption}`}>
          <img src={p.thumb} alt="" loading="lazy" />
        </button>
      ))}
      {view !== null && <Viewer items={photos} index={view} lang={lang} labels={t.zoom} onIndex={setView} onClose={() => setView(null)} />}
    </div>
  );
}
