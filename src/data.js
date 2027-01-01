// Semua isi website ada di file ini. Ubah teks di sini, lalu commit & push.
import foto from "./photo.js";

// KARYA & DOKUMENTASI
// Tambahkan foto ke public/karya/ lalu tulis namanya di "photos".
// Untuk melampirkan PDF karya, isi "file". Foto pertama jadi sampul kartu.
export const works = [
  { key: "air", art: "contour", photos: [], file: "",
    id: { title: "Studi Lapangan Air Perdesaan", tag: "Lapangan", org: "Gebrakan Indonesia", desc: "Mengkaji desa untuk mengidentifikasi masalah akses air dan sanitasi, lalu mengusulkan solusi praktis pengelolaan air bagi masyarakat pertanian dengan konsep hidrologi dan hidraulika." },
    en: { title: "Rural Water Field Study", tag: "Field", org: "Gebrakan Indonesia", desc: "Assessed rural communities to identify water access and sanitation challenges, then proposed practical water management solutions for agricultural communities using hydrology and hydraulics." } },
  { key: "fluida", art: "flow", photos: [], file: "",
    id: { title: "Asisten Mekanika Fluida", tag: "Akademik", org: "ITB", desc: "Memimpin sesi tutorial, membimbing praktikum, dan menilai laporan praktikum mahasiswa." },
    en: { title: "Fluid Mechanics Assistant", tag: "Academic", org: "ITB", desc: "Led tutorials, guided laboratory sessions and graded student lab reports." } },
  { key: "kkn", art: "rings", photos: [], file: "",
    id: { title: "Media KKN ITB 2026", tag: "Media", org: "Kepala Divisi Media", desc: "Memimpin strategi konten digital untuk meningkatkan interaksi audiens." },
    en: { title: "KKN ITB 2026 Media", tag: "Media", org: "Head of Media Division", desc: "Led digital content strategy to boost engagement." } },
  { key: "blue", art: "waves", photos: [], file: "",
    id: { title: "Journey Into The Blue", tag: "Media", org: "Kepala Publikasi dan Dokumentasi", desc: "Mengawasi dokumentasi dan publikasi kegiatan proyek." },
    en: { title: "Journey Into The Blue", tag: "Media", org: "Head of Publication and Documentation", desc: "Oversaw documentation and publication of project activities." } },
];
export const profile = {
  name: "Yehezkiel Evan Tanditiansah",
  shortName: "Yehezkiel Evan",
  email: "15824003@mahasiswa.itb.ac.id",
  linkedin: "", // isi URL, contoh: https://www.linkedin.com/in/nama-kamu
  github: "https://github.com/YehezkielEvan",
  photo: foto,
};

export const content = {
  id: {
    ui: {
      tagline: "Merancang cara air mengalir: dari drainase kota sampai air untuk desa.",
      seeWork: "Lihat karya", contact: "Hubungi saya", hello: "Halo, saya",
      aboutTitle: "Tentang saya", workTitle: "Karya dan dokumentasi", workText: "Kegiatan lapangan, akademik, dan media yang pernah saya kerjakan.",
      all: "Semua", open: "Lihat detail", close: "Tutup", file: "Buka lampiran",
      focus: [["Drainase", "Sistem drainase yang menyalurkan limpasan hujan dengan aman."], ["Bangunan air", "Struktur hidraulik untuk irigasi, pengendalian, dan pemanfaatan air."], ["Mitigasi banjir", "Memahami hidrologi daerah aliran untuk mengurangi risiko banjir."]],
    },
    nav: { work: "Karya", about: "Tentang", experience: "Pengalaman", education: "Pendidikan", org: "Organisasi", skills: "Keahlian", contact: "Kontak" },
    role: "Mahasiswa Teknik dan Pengelolaan Sumber Daya Air, ITB",
    place: "Depok, Jawa Barat",
    summary: "Saya tertarik pada sistem drainase, bangunan air, dan mitigasi banjir. Saya penerima Dean’s List dengan pengalaman sebagai asisten dosen dan asisten praktikum Mekanika Fluida, serta kajian lapangan air perdesaan bersama Gebrakan Indonesia. Saya siap menerapkan ilmu hidrologi dan hidraulika pada proyek infrastruktur air.",
    emailBtn: "Kirim email",
    seeExp: "Lihat pengalaman",
    expTitle: "Pengalaman mengajar dan lapangan",
    experience: [
      { date: "Agu – Des 2026", role: "Asisten Dosen, Mekanika Fluida", org: "Institut Teknologi Bandung", points: ["Memimpin sesi tutorial dan membantu mahasiswa dalam tugas kuliah."] },
      { date: "Agu – Des 2026", role: "Asisten Praktikum, Mekanika Fluida", org: "Institut Teknologi Bandung", points: ["Membimbing sesi praktikum dan menilai laporan praktikum mahasiswa."] },
      { date: "Studi lapangan", role: "Pengelolaan Air Perdesaan", org: "Gebrakan Indonesia", points: ["Mengkaji desa untuk mengidentifikasi masalah akses air dan sanitasi.", "Menerapkan konsep hidrologi dan hidraulika untuk mengusulkan solusi praktis pengelolaan air bagi masyarakat pertanian."] },
    ],
    eduTitle: "Pendidikan",
    education: { date: "Jul 2024 – sekarang", degree: "Sarjana Teknik dan Pengelolaan Sumber Daya Air", school: "Institut Teknologi Bandung (ITB)", note: "Dean’s List TPSDA tahun ajaran 2025/2026.", courseLabel: "Mata kuliah relevan", courseGroups: [
      ["Hidrologi dan lingkungan air", ["Hidrologi", "Rekayasa Hidrologi", "Hidroklimatologi", "Ekosistem Air Tawar", "Proteksi dan Restorasi Waduk dan Danau"]],
      ["Hidraulika dan bangunan air", ["Mekanika Fluida", "Hidraulika", "Sistem dan Rekayasa Irigasi", "Rekayasa Drainase", "Rekayasa Sungai", "Rekayasa Pondasi Bangunan Air", "Sistem dan Rekayasa Transportasi Air"]],
      ["Struktur dan tanah", ["Statika", "Analisis Struktur", "Mekanika Tanah", "Ilmu Tanah", "Geologi", "Rekayasa Bahan Konstruksi"]],
      ["Analisis, pemetaan, dan manajemen", ["Matematika Rekayasa", "Matematika dan Statistika", "Pemetaan dan Sistem Informasi Geospasial", "Menggambar Teknik", "Manajemen Proyek", "Manajemen Konstruksi Bangunan Air", "Teknologi Tepat Guna SDA"]],
    ] },
    orgTitle: "Organisasi dan kepanitiaan",
    org: [
      { date: "Mei – Okt 2026", role: "Kepala Divisi Media", org: "KKN ITB 2026", point: "Memimpin strategi konten digital untuk meningkatkan interaksi audiens." },
      { date: "Mar 2026 – sekarang", role: "Kepala Divisi Intermedia", org: "Persekutuan Mahasiswa Kristen ITB", point: "Memimpin konten digital dan komunikasi organisasi." },
      { date: "Okt 2025 – sekarang", role: "Staf Biro Media Kreatif", org: "HIMASDA-ITB", point: "Mendukung proyek kreatif melalui produksi konten visual dan digital." },
      { date: "Jun 2025 – sekarang", role: "Staf Media Kreatif", org: "Gebrakan Indonesia", point: "Membuat konten multimedia untuk kampanye dan kegiatan organisasi." },
      { date: "Agu 2025 – Feb 2026", role: "Kepala Divisi Operasional Sekolah", org: "Gebrakan Indonesia", point: "Mengelola operasional sekolah dan logistik acara secara efisien." },
      { date: "Jul – Okt 2025", role: "Kepala Publikasi dan Dokumentasi", org: "Proyek “Journey Into The Blue”", point: "Mengawasi dokumentasi dan publikasi kegiatan proyek." },
      { date: "Jun – Agu 2025", role: "Mentor Rohani", org: "OSKM ITB 2025", point: "Memberikan bimbingan rohani dan mendampingi mahasiswa baru." },
      { date: "Jan – Feb 2024", role: "Ketua Panitia Natal", org: "SMA Negeri 1 Depok", point: "Memimpin perencanaan dan pelaksanaan acara Natal sekolah." },
    ],
    skillsTitle: "Keahlian dan bahasa",
    skills: [
      ["Teknik", ["Analisis hidrologi dan hidroklimatologi", "Hidraulika dan mekanika fluida", "Perencanaan irigasi dan drainase", "Rekayasa sungai dan bangunan air", "Analisis struktur, mekanika tanah, dan pondasi", "Pemetaan dan SIG", "Gambar teknik", "Manajemen proyek dan konstruksi", "Kajian air perdesaan"]],
      ["Bahasa", ["Indonesia: penutur asli", "Jepang: JLPT N3", "Inggris: TOEFL ITP 510, CEFR B1 (Mar 2026)"]],
      ["Cara bekerja", ["Komunikasi antarbudaya", "Perencanaan strategis", "Koordinasi logistik", "Media kreatif"]],
      ["Di luar kampus", ["Drummer rutin dalam ibadah gereja"]],
    ],
    contactTitle: "Mari terhubung",
    contactText: "Untuk peluang magang, proyek, atau kolaborasi di bidang sumber daya air, silakan hubungi saya lewat email.",
  },
  en: {
    ui: {
      tagline: "Designing how water moves: from city drainage to water for villages.",
      seeWork: "See my work", contact: "Get in touch", hello: "Hello, I am",
      aboutTitle: "About me", workTitle: "Work and documentation", workText: "Field, academic and media work I have done.",
      all: "All", open: "View details", close: "Close", file: "Open attachment",
      focus: [["Drainage", "Drainage systems that carry storm runoff away safely."], ["Hydraulic structures", "Structures for irrigation, control and use of water."], ["Flood mitigation", "Reading catchment hydrology to reduce flood risk."]],
    },
    nav: { work: "Work", about: "About", experience: "Experience", education: "Education", org: "Organizations", skills: "Skills", contact: "Contact" },
    role: "Water Resources Engineering and Management student, ITB",
    place: "Depok, West Java",
    summary: "I am interested in drainage systems, hydraulic structures and flood mitigation. I am a Dean’s List recipient with experience as a Fluid Mechanics teaching and laboratory assistant, and in rural water field assessments with Gebrakan Indonesia. I am eager to apply hydrology and hydraulics to water infrastructure projects.",
    emailBtn: "Send an email",
    seeExp: "See experience",
    expTitle: "Teaching and field experience",
    experience: [
      { date: "Aug – Dec 2026", role: "Teaching Assistant, Fluid Mechanics", org: "Institut Teknologi Bandung", points: ["Led tutorial sessions and supported students with coursework."] },
      { date: "Aug – Dec 2026", role: "Laboratory Assistant, Fluid Mechanics", org: "Institut Teknologi Bandung", points: ["Guided laboratory sessions and graded student lab reports."] },
      { date: "Field study", role: "Rural Water Management", org: "Gebrakan Indonesia", points: ["Assessed rural communities to identify challenges in water access and sanitation.", "Applied hydrology and hydraulics to propose practical water management solutions for agricultural communities."] },
    ],
    eduTitle: "Education",
    education: { date: "Jul 2024 – present", degree: "Bachelor of Water Resources Engineering and Management", school: "Institut Teknologi Bandung (ITB)", note: "TPSDA Dean’s List, academic year 2025/2026.", courseLabel: "Relevant coursework", courseGroups: [
      ["Hydrology and water environment", ["Hydrology", "Hydrological Engineering", "Hydroclimatology", "Freshwater Ecosystems", "Reservoir and Lake Protection and Restoration"]],
      ["Hydraulics and water structures", ["Fluid Mechanics", "Hydraulics", "Irrigation Systems and Engineering", "Drainage Engineering", "River Engineering", "Foundation Engineering for Water Structures", "Water Transportation Systems and Engineering"]],
      ["Structures and soil", ["Statics", "Structural Analysis", "Soil Mechanics", "Soil Science", "Geology", "Construction Materials Engineering"]],
      ["Analysis, mapping and management", ["Engineering Mathematics", "Mathematics and Statistics", "Mapping and Geospatial Information Systems", "Technical Drawing", "Project Management", "Construction Management of Water Structures", "Appropriate Technology for Water Resources"]],
    ] },
    orgTitle: "Organizations and committees",
    org: [
      { date: "May – Oct 2026", role: "Head of Media Division", org: "KKN ITB 2026", point: "Led digital content strategy to boost engagement." },
      { date: "Mar 2026 – present", role: "Head of Intermedia Division", org: "Persekutuan Mahasiswa Kristen ITB", point: "Lead digital content and communications for the organization." },
      { date: "Oct 2025 – present", role: "Creative Media Bureau Staff", org: "HIMASDA-ITB", point: "Support creative projects with visual and digital content production." },
      { date: "Jun 2025 – present", role: "Creative Media Staff", org: "Gebrakan Indonesia", point: "Create multimedia content for campaigns and organizational initiatives." },
      { date: "Aug 2025 – Feb 2026", role: "Head of School Operations Division", org: "Gebrakan Indonesia", point: "Managed school operations and event logistics efficiently." },
      { date: "Jul – Oct 2025", role: "Head of Publication and Documentation", org: "“Journey Into The Blue” Projects", point: "Oversaw documentation and publication of project activities." },
      { date: "Jun – Aug 2025", role: "Religious Mentor", org: "OSKM ITB 2025", point: "Provided spiritual guidance and mentorship to new students." },
      { date: "Jan – Feb 2024", role: "Christmas Committee Chairperson", org: "SMA Negeri 1 Depok", point: "Led the school Christmas event planning and execution." },
    ],
    skillsTitle: "Skills and languages",
    skills: [
      ["Engineering", ["Hydrological and hydroclimate analysis", "Hydraulics and fluid mechanics", "Irrigation and drainage design", "River engineering and water structures", "Structural analysis, soil mechanics and foundations", "Mapping and GIS", "Technical drawing", "Project and construction management", "Rural water assessment"]],
      ["Languages", ["Indonesian: native", "Japanese: JLPT N3", "English: TOEFL ITP 510, CEFR B1 (Mar 2026)"]],
      ["Ways of working", ["Intercultural communication", "Strategic planning", "Logistics coordination", "Creative media"]],
      ["Outside campus", ["Regular drummer for church worship services"]],
    ],
    contactTitle: "Get in touch",
    contactText: "For internships, projects or collaboration in water resources, please reach me by email.",
  },
};
