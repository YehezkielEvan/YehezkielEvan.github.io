// Tugas besar hidroklimatologi: gambar asli dari slide dan workbook kelompok, angka dari workbook final.
const pic = (file, id, en) => ({
  src: `karya/iklim/${file}.webp`,
  thumb: `karya/iklim/${file}-kecil.webp`,
  id: { title: id[0], caption: id[1] },
  en: { title: en[0], caption: en[1] },
});

const model = (key, name) => [
  pic(`${key}-kal1`, ["Kalibrasi hujan, Januari sampai Juni", `${name}: satelit, model mentah, dan model terkoreksi`], ["Rainfall calibration, January to June", `${name}: satellite, raw model and corrected model`]),
  pic(`${key}-kal2`, ["Kalibrasi hujan, Juli sampai Desember", `${name}: satelit, model mentah, dan model terkoreksi`], ["Rainfall calibration, July to December", `${name}: satellite, raw model and corrected model`]),
  pic(`${key}-hist`, ["Hujan historis terkoreksi", `${name}: deret 2001–2021 dan rata-rata bulanan`], ["Corrected historical rainfall", `${name}: 2001–2021 series and monthly means`]),
  pic(`${key}-sebaran`, ["Sebaran hujan bulanan", `${name}: sebelum dan sesudah koreksi`], ["Monthly rainfall spread", `${name}: before and after correction`]),
  pic(`${key}-proyeksi`, ["Proyeksi hujan sampai 2100", `${name}: deret, tren, dan rata-rata 20 tahunan`], ["Rainfall projection to 2100", `${name}: series, trend and 20-year means`]),
  pic(`${key}-evapo`, ["Proyeksi evapotranspirasi", `${name}: model, CRU TS, dan hasil koreksi bias`], ["Evapotranspiration projection", `${name}: model, CRU TS and bias corrected`]),
  pic(`${key}-nreca`, ["Debit model NRECA", `${name}: deret 2001–2100 dan kurva durasi`], ["NRECA modelled flow", `${name}: 2001–2100 series and duration curve`]),
  pic(`${key}-debit`, ["Debit andalan", `${name}: 2001–2021 dibanding 2022–2100`], ["Dependable flow", `${name}: 2001–2021 against 2022–2100`]),
];

const gallery = [
  { id: "DAS dan alur kerja", en: "Watershed and workflow", items: [
    pic("das", ["Delineasi DAS", "Batas DAS, sungai, dan topografi di HEC-HMS"], ["Watershed delineation", "Boundary, river and terrain in HEC-HMS"]),
    pic("lokasi", ["Lokasi DAS", "Di utara Kota Padang, Sumatera Barat"], ["Watershed location", "North of Padang, West Sumatra"]),
    pic("alur", ["Diagram alir", "Dari data historis sampai proyeksi debit 2100"], ["Flowchart", "From historical data to flow projections for 2100"]),
  ] },
  { id: "Hujan dan evapotranspirasi", en: "Rainfall and evapotranspiration", items: [
    pic("hujan-rerata", ["Hujan rata-rata bulanan", "Stasiun BMKG dan satelit BHLK Sithala, 2001–2021"], ["Mean monthly rainfall", "BMKG station and BHLK Sithala satellite, 2001–2021"]),
    pic("hujan-banding", ["Perbandingan hujan bulanan", "Deret 21 tahun dan lima uji kecocokan"], ["Monthly rainfall comparison", "21-year series and five goodness-of-fit measures"]),
    pic("hujan-rencana", ["Hujan rencana", "Periode ulang 2 sampai 200 tahun"], ["Design rainfall", "Return periods of 2 to 200 years"]),
    pic("peluang-bmkg", ["Uji distribusi, BMKG", "Hujan harian maksimum terhadap beberapa distribusi"], ["Distribution fit, BMKG", "Annual maximum daily rainfall against several distributions"]),
    pic("peluang-satelit", ["Uji distribusi, satelit", "Hujan harian maksimum terhadap beberapa distribusi"], ["Distribution fit, satellite", "Annual maximum daily rainfall against several distributions"]),
    pic("evapo", ["Evapotranspirasi acuan", "Penman-Monteith dibanding CRU TS"], ["Reference evapotranspiration", "Penman-Monteith against CRU TS"]),
  ] },
  { id: "Model NRECA dan debit historis", en: "NRECA model and historical flow", items: [
    pic("kalibrasi", ["Kalibrasi NRECA", "Debit model dan observasi 2010–2012, serta kurva durasi"], ["NRECA calibration", "Modelled and observed flow 2010–2012, with duration curves"]),
    pic("parameter", ["Parameter NRECA", "Hasil kalibrasi dengan hujan BMKG dan satelit"], ["NRECA parameters", "Calibrated with BMKG and satellite rainfall"]),
    pic("debit-historis", ["Debit andalan historis", "Q50, Q80, dan Q90 tiap bulan, 2001–2021"], ["Historical dependable flow", "Monthly Q50, Q80 and Q90, 2001–2021"]),
  ] },
  { id: "Rekapitulasi lima model", en: "Five-model summary", items: [
    pic("rekap-debit", ["Debit andalan lima model", "Q50, Q80, dan Q90 dibanding kondisi historis"], ["Dependable flow, five models", "Q50, Q80 and Q90 against the historical record"]),
    pic("rekap-tabel", ["Tabel rekapitulasi", "Debit andalan dan hujan rata-rata bulanan tiap model"], ["Summary tables", "Dependable flow and mean monthly rainfall by model"]),
  ] },
  { id: "MRI-ESM2-0 (bagian saya)", en: "MRI-ESM2-0 (my part)", fold: true, open: true, items: model("mri", "MRI-ESM2-0") },
  { id: "CESM", en: "CESM", fold: true, items: model("cesm", "CESM") },
  { id: "AWI-CM-1-1-MR", en: "AWI-CM-1-1-MR", fold: true, items: model("awi", "AWI-CM-1-1-MR") },
  { id: "CNRM-CM6-1", en: "CNRM-CM6-1", fold: true, items: model("cnrm", "CNRM-CM6-1") },
  { id: "ACCESS-CM2", en: "ACCESS-CM2", fold: true, items: model("access", "ACCESS-CM2") },
];

// Angka ditulis sekali (format Indonesia), lalu diubah ke format Inggris.
const en = (rows) => rows.map((r) => r.map((c) => c.replace(/[.,]/g, (x) => (x === "," ? "." : ","))));
const design = [["2", "207,3", "71,8"], ["5", "280,4", "85,9"], ["10", "336,2", "95,8"], ["25", "416,5", "109,1"], ["50", "484,2", "119,6"], ["100", "558,9", "130,6"], ["200", "641,7", "142,0"]];
const nreca = [["PSUB", "0,90", "0,90"], ["GWF", "0,53", "0,74"], ["CR", "0,40", "0,40"], ["NSE", "0,28", "0,11"]];
const rmse = [["MRI-ESM2-0", "199,5", "146,2"], ["CESM", "194,7", "139,7"], ["AWI-CM-1-1-MR", "160,0", "174,1"], ["CNRM-CM6-1", "139,3", "140,3"], ["ACCESS-CM2", "133,5", "127,4"]];
const rain = [["MRI-ESM2-0", "2.771", "2.349"], ["CESM", "2.987", "3.026"], ["AWI-CM-1-1-MR", "3.389", "4.646"], ["CNRM-CM6-1", "2.883", "3.185"], ["ACCESS-CM2", "2.864", "3.545"]];
const months = { id: "Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des".split(" "), en: "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ") };
const flow = [
  ["6,74", "6,48", "−4%", "3,93–9,38"], ["6,01", "5,35", "−11%", "1,82–7,10"], ["5,67", "4,70", "−17%", "1,86–7,47"],
  ["7,16", "6,42", "−10%", "2,93–11,70"], ["3,22", "3,34", "+4%", "3,23–9,13"], ["2,23", "3,61", "+62%", "2,06–9,00"],
  ["2,14", "2,94", "+37%", "1,46–7,71"], ["2,46", "3,36", "+37%", "1,41–8,88"], ["4,55", "4,05", "−11%", "0,39–11,40"],
  ["5,28", "5,30", "0%", "2,30–9,08"], ["6,21", "5,74", "−8%", "4,88–9,35"], ["7,15", "7,47", "+5%", "4,63–11,21"],
];
const byMonth = (lang, rows) => rows.map((r, i) => [months[lang][i], ...r]);

const details = {
  id: [
    ["Tujuan", "Memperkirakan bagaimana perubahan iklim menggeser hujan, evapotranspirasi, dan debit andalan sebuah DAS di Sumatera Barat sampai tahun 2100."],
    ["Bagian saya", "Setiap anggota menangani satu model iklim. Saya mengerjakan MRI-ESM2-0 (Jepang): kalibrasi hujan tiap bulan, koreksi proyeksi sampai 2100, evapotranspirasi, simulasi NRECA, dan debit andalannya."],
    ["Karakteristik DAS", [
      "Luas 94,09 km², dengan lintasan aliran terpanjang 24,7 km",
      "Kemiringan DAS rata-rata 0,30 m/m, beda tinggi 1.342 m",
      "Kerapatan drainase 0,28 km/km²",
    ]],
    ["Data hujan", [
      "Stasiun Minangkabau (BMKG) 2001–2021, data kosong diisi dengan metode nisbah dari Stasiun Teluk Bayur",
      "Rata-rata tahunan: BMKG 4.316 mm, satelit BHLK Sithala 2.933 mm (68% dari BMKG)",
      "Kecocokan satelit terhadap stasiun masih lemah: r² 0,51, NSE −0,07, PBIAS 35,1%",
    ]],
    ["Hujan rencana (mm per hari)", { table: [["Periode ulang (tahun)", "BMKG", "Satelit"], ...design] }],
    ["Distribusi hujan", "Hujan rencana memakai GEV-Max (L-Moments). Uji Kolmogorov-Smirnov menerima distribusi ini, dengan DMax 0,075 untuk BMKG dan 0,127 untuk satelit."],
    ["Evapotranspirasi", "Evapotranspirasi acuan dihitung dengan Penman-Monteith dan dibandingkan dengan CRU TS. Hasilnya r² 0,14 dan PBIAS 12,8%, jadi CRU TS kurang mewakili pola lokal."],
    ["Kalibrasi NRECA 2010–2012", { table: [["Parameter", "Hujan BMKG", "Hujan satelit"], ...nreca] }],
    ["Koreksi bias lima model", [
      "Hujan model dan satelit diurutkan tiap bulan, lalu dibagi menjadi enam kelas peluang",
      "Setiap kelas mendapat faktor koreksi sendiri, dibatasi paling besar 3",
      "Faktor yang sama dipakai untuk mengoreksi proyeksi sampai 2100",
      "Evapotranspirasi dikoreksi dengan penskalaan rata-rata dan varians terhadap CRU TS",
    ]],
    ["Galat hujan bulanan, RMSE (mm)", { table: [["Model", "Sebelum", "Sesudah"], ...rmse] }],
    ["Hujan tahunan terkoreksi (mm)", { table: [["Model", "20 tahun pertama", "20 tahun terakhir"], ...rain] }],
    ["Debit andalan Q80 (m³/s)", { table: [["Bulan", "2001–2021", "Median 2022–2100", "Perubahan", "Rentang model"], ...byMonth("id", flow)] }],
    ["Kesimpulan", [
      "Debit andalan Juni sampai Agustus naik 37–62% menurut median lima model",
      "Februari sampai April dan September turun 10–17%",
      "MRI paling kering (Q80 September turun 91%), AWI paling basah, CNRM dan ACCESS dekat dengan kondisi historis",
      "Perencanaan sebaiknya memakai rentang beberapa model, bukan satu model",
    ]],
    ["Keterbatasan", [
      "Kalibrasi NRECA masih lemah, jadi debit dibaca sebagai indikasi",
      "Debit observasi 2012 sama persis dengan 2011, sehingga datanya perlu diverifikasi",
    ]],
  ],
  en: [
    ["Goal", "Estimate how climate change shifts rainfall, evapotranspiration and dependable flow of a West Sumatra watershed up to 2100."],
    ["My part", "Each member handled one climate model. I worked on MRI-ESM2-0 (Japan): monthly rainfall calibration, corrected projections to 2100, evapotranspiration, NRECA simulation and the resulting dependable flow."],
    ["Watershed", [
      "Area of 94.09 km², with a longest flow path of 24.7 km",
      "Mean basin slope of 0.30 m/m and relief of 1,342 m",
      "Drainage density of 0.28 km/km²",
    ]],
    ["Rainfall data", [
      "Minangkabau station (BMKG) 2001–2021, with gaps filled by the ratio method from Teluk Bayur station",
      "Annual mean: 4,316 mm from BMKG and 2,933 mm from the BHLK Sithala satellite product (68% of BMKG)",
      "Satellite data fits the station poorly: r² 0.51, NSE −0.07, PBIAS 35.1%",
    ]],
    ["Design rainfall (mm per day)", { table: [["Return period (years)", "BMKG", "Satellite"], ...en(design)] }],
    ["Rainfall distribution", "Design rainfall uses GEV-Max (L-Moments). The Kolmogorov-Smirnov test accepts it, with a DMax of 0.075 for BMKG and 0.127 for satellite data."],
    ["Evapotranspiration", "Reference evapotranspiration was computed with Penman-Monteith and compared with CRU TS. With an r² of 0.14 and a PBIAS of 12.8%, CRU TS does not represent the local pattern well."],
    ["NRECA calibration 2010–2012", { table: [["Parameter", "BMKG rainfall", "Satellite rainfall"], ...en(nreca)] }],
    ["Bias correction of five models", [
      "Model and satellite rainfall were ranked by month and split into six probability classes",
      "Each class has its own correction factor, capped at 3",
      "The same factors were applied to projections up to 2100",
      "Evapotranspiration was corrected to CRU TS by mean and variance scaling",
    ]],
    ["Monthly rainfall error, RMSE (mm)", { table: [["Model", "Before", "After"], ...en(rmse)] }],
    ["Corrected annual rainfall (mm)", { table: [["Model", "First 20 years", "Last 20 years"], ...en(rain)] }],
    ["Q80 dependable flow (m³/s)", { table: [["Month", "2001–2021", "Median 2022–2100", "Change", "Model range"], ...byMonth("en", en(flow))] }],
    ["Conclusions", [
      "June to August dependable flow rises 37–62% in the five-model median",
      "February to April and September fall 10–17%",
      "MRI is the driest (September Q80 falls 91%), AWI the wettest, while CNRM and ACCESS stay close to the historical record",
      "Planning should use the range of several models, not a single one",
    ]],
    ["Limitations", [
      "NRECA calibration is still weak, so flows are indicative",
      "Observed flow for 2012 is identical to 2011, so the data needs verification",
    ]],
  ],
};

export const iklim = {
  key: "iklim",
  featured: true,
  cover: "karya/iklim/sampul.webp",
  gallery,
  details,
  id: {
    title: "Proyeksi debit DAS Sumatera Barat", tag: "Tugas besar", org: "Tugas kelompok, Hidroklimatologi, 2026",
    desc: "Evapotranspirasi Penman-Monteith, debit andalan dengan model NRECA, dan proyeksi lima model iklim CMIP6 (SSP3-7.0) hingga 2100. Kalibrasi model masih lemah, jadi hasilnya dibaca sebagai indikasi, bukan angka pasti.",
    stats: [["5 model", "iklim CMIP6, proyeksi sampai 2100"], ["+37–62%", "debit andalan Juni sampai Agustus"], ["−10–17%", "debit Februari sampai April dan September"]],
    drawings: "Gambar dan grafik", hint: "Ketuk gambar untuk membuka dan memperbesar.",
    zoom: { fit: "Pas layar", in: "Perbesar", out: "Perkecil", prev: "Sebelumnya", next: "Berikutnya", original: "Berkas asli", close: "Tutup" },
  },
  en: {
    title: "West Sumatra river flow outlook", tag: "Course project", org: "Group project, Hydroclimatology, 2026",
    desc: "Penman-Monteith evapotranspiration, dependable flow with the NRECA model, and projections from five CMIP6 climate models (SSP3-7.0) to 2100. Model calibration is still weak, so results are indicative rather than exact.",
    stats: [["5 models", "CMIP6 climate projections to 2100"], ["+37–62%", "dependable flow, June to August"], ["−10–17%", "flow in February to April and September"]],
    drawings: "Figures and charts", hint: "Tap a figure to open and zoom.",
    zoom: { fit: "Fit", in: "Zoom in", out: "Zoom out", prev: "Previous", next: "Next", original: "Original file", close: "Close" },
  },
};
