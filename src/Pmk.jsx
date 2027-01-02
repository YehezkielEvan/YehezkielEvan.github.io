import { useState } from "react";
import Viewer from "./Viewer.jsx";
import Flyers from "./Flyers.jsx";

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

// [nomor slide, judul, keterangan, keterangan dalam bahasa Inggris]
const flyers = [
  ["01", "Selamat Tahun Baru 2027", "Januari 2027", "January 2027"],
  ["02", "Selamat Hari Natal", "Desember 2026", "December 2026"],
  ["03", "Cermin yang Jujur", "Ibadah Jumatan, 4 Desember 2026", "Friday service, 4 December 2026"],
  ["04", "Super Kumdiv", "30 November 2026", "30 November 2026"],
  ["05", "Held Together", "Ibadah Jumatan, 27 November 2026", "Friday service, 27 November 2026"],
  ["06", "A Heart Transformed, a Life Oriented", "Ibadah Jumatan, 20 November 2026", "Friday service, 20 November 2026"],
  ["07", "Re-charge", "Studi banding PMK ITB dan PMK UPI, 21 November 2026", "Exchange visit with PMK UPI, 21 November 2026"],
  ["08", "Untuk Siapa Kupacu Langkahku?", "Ibadah Jumatan, 13 November 2026", "Friday service, 13 November 2026"],
  ["09", "Childlike Faith", "Ibadah Jumatan, 6 November 2026", "Friday service, 6 November 2026"],
  ["10", "Masihkah Kita Mau Dibentuk?", "Ibadah Jumatan, 30 Oktober 2026", "Friday service, 30 October 2026"],
  ["11", "Genesis to Service", "Syukuran wisuda, 30 Oktober 2026", "Graduation thanksgiving, 30 October 2026"],
  ["14", "Beyond Escapism", "Ibadah Jumatan, 23 Oktober 2026", "Friday service, 23 October 2026"],
  ["15", "Re-heart", "Ibadah Jumatan, 2 Oktober 2026", "Friday service, 2 October 2026"],
  ["18", "Behind What I Do", "Ibadah Jumatan, 2 Oktober 2026", "Friday service, 2 October 2026"],
  ["21", "There Is No Time, or Is It Just Not a Priority?", "Ibadah Jumatan, 25 September 2026", "Friday service, 25 September 2026"],
  ["22", "Who Are You When No One Is Watching?", "Ibadah Jumatan, 18 September 2026", "Friday service, 18 September 2026"],
  ["25", "Hasil Open Recruitment Staf PMK ITB", "Kepengurusan 2026/2027", "2026/2027 term"],
  ["26", "Welcoming Party Staf PMK ITB", "30 September 2026", "30 September 2026"],
].map(([n, title, id, en]) => ({
  src: `karya/pmk/flyer/${n}.webp?v=2`, // naikkan angkanya kalau ada flyer yang diganti
  w: n === "07" ? 487 : 427,
  h: n === "07" ? 690 : 761,
  id: { title, caption: id },
  en: { title, caption: en },
}));

const text = {
  id: { title: "Intermedia PMK ITB", role: "Penanggung Jawab Intermedia, Persekutuan Mahasiswa Kristen ITB",
    body: "Sejak Maret 2026 saya memimpin tim yang mengurus:", work: ["Flyer dan materi publikasi", "Multimedia persekutuan"],
    flyers: "Flyer karya tim Intermedia", motion: { pause: "Jeda", play: "Putar" },
    zoom: { fit: "Pas layar", in: "Perbesar", out: "Perkecil", prev: "Sebelumnya", next: "Berikutnya", original: "Buka gambar", close: "Tutup" } },
  en: { title: "Intermedia at PMK ITB", role: "Head of Intermedia, ITB Christian Student Fellowship",
    body: "Since March 2026 I have led the team in charge of:", work: ["Flyers and publicity material", "Multimedia for the fellowship"],
    flyers: "Flyers by the Intermedia team", motion: { pause: "Pause", play: "Play" },
    zoom: { fit: "Fit", in: "Zoom in", out: "Zoom out", prev: "Previous", next: "Next", original: "Open image", close: "Close" } },
};

export default function Pmk({ lang }) {
  const [view, setView] = useState(null); // { items, index }
  const t = text[lang];
  return (
    <section id="pmk">
      <div className="wrap"><div className="pmk">
        <div className="pmk-text">
          <h2>{t.title}</h2>
          <p className="org">{t.role}</p>
          <p>{t.body}</p>
          <ul>{t.work.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        {photos.slice(0, 3).map((p, i) => (
          <button key={p.key} className={p.key} onClick={() => setView({ items: photos, index: i })} aria-label={`${p[lang].title}: ${p[lang].caption}`}>
            <img src={p.thumb} alt="" loading="lazy" />
          </button>
        ))}
      </div></div>
      <Flyers items={flyers} lang={lang} label={t.flyers} words={t.motion} onOpen={(index) => setView({ items: flyers, index })} />
      {view && <Viewer items={view.items} index={view.index} lang={lang} labels={t.zoom} onIndex={(index) => setView({ ...view, index })} onClose={() => setView(null)} />}
    </section>
  );
}
