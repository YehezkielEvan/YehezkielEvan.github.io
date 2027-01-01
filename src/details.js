// Isi rinci tiap kartu, diringkas dari laporan. Tanpa nama anggota dan tanpa laporan utuh.
export const details = {
  drainase: {
    id: [
      ["Latar belakang", "RSU Harapan Keluarga di Cipacing, Jatinangor, butuh akses yang tidak terganggu genangan. Saat survei hujan pada 26 September 2026, muka air saluran hilir naik sekitar 20 cm dan melimpas ke jalan."],
      ["Tahapan", ["Survei dimensi dan arah aliran saluran, lalu membagi daerah layanan dengan Google Earth", "Mengolah hujan harian maksimum 25 tahun (BMKG dan satelit): uji outlier, tren, independensi, dan distribusi", "Menghitung debit tiap ruas dan membandingkannya dengan kapasitas saluran", "Mendesain ulang dimensi, menguji di SWMM, lalu menyusun RAB"]],
      ["Metode", "Distribusi Gumbel dipilih (MAE 2,98%), dengan hujan rencana 96,36 mm (T5) dan 148,08 mm (T50). Debit dihitung dengan metode Rasional, waktu konsentrasi Kirpich, intensitas Mononobe, dan kapasitas Manning."],
      ["Temuan", ["Saluran gang terlalu kecil untuk debit rencana", "Beberapa ruas berdasar datar sehingga air tidak mengalir", "Model SWMM: 6 titik banjir pada T5 dan 9 titik pada T50"]],
      ["Solusi dan biaya", "Penampang diperbesar dan ruas datar diberi kemiringan minimum 0,002. Di SWMM, desain baru tidak lagi banjir pada T5 maupun T50. Perkiraan biaya U-Ditch precast sepanjang 1.370,6 m sekitar Rp5,24 miliar."],
      ["Catatan lanjutan", "Beberapa saluran primer berkecepatan di atas 1,5 m/s, jadi perlu bangunan terjun atau peredam energi."],
    ],
    en: [
      ["Background", "RSU Harapan Keluarga, a hospital in Cipacing, Jatinangor, needs access free from flooding. During a rain survey on 26 September 2026 the downstream channel rose about 20 cm and spilled onto the road."],
      ["Workflow", ["Surveyed channel sizes and flow directions, then delineated catchments in Google Earth", "Processed 25 years of daily maximum rainfall (BMKG and satellite): outlier, trend, independence and distribution tests", "Computed discharge for each segment and compared it with channel capacity", "Redesigned the sections, tested them in SWMM and prepared a cost estimate"]],
      ["Method", "Gumbel distribution (MAE 2.98%) with design rainfall of 96.36 mm (5-year) and 148.08 mm (50-year). Rational method for discharge, Kirpich time of concentration, Mononobe intensity and Manning capacity."],
      ["Findings", ["Alley drains are too small for the design discharge", "Some segments have a flat bed, so water does not move", "SWMM model: 6 flooded nodes at 5-year and 9 at 50-year rainfall"]],
      ["Solution and cost", "Larger sections, with a minimum 0.002 slope on flat segments. In SWMM the new design has no flooded nodes at either return period. Precast U-ditch over 1,370.6 m is estimated at about Rp5.24 billion."],
      ["Follow-up", "Some primary channels exceed 1.5 m/s, so drop structures or energy dissipators are needed."],
    ],
  },
  plta: {
    id: [
      ["Gambaran proyek", "PLTA 90 MW (2 × 45 MW turbin Francis) di Sungai Simanggo, Humbang Hasundutan. Produksi sekitar 416 GWh per tahun dengan beban puncak 5 jam, daerah tangkapan 478,3 km², dan jalur air 5,55 km."],
      ["Yang disusun", ["Kerangka Acuan Kerja dari pra-konstruksi sampai serah terima", "WBS tiga tingkat dengan delapan komponen utama", "RAB dari volume dan harga satuan yang dieskalasi ke 2026", "Jadwal, Kurva S, dan analisis kelayakan finansial"]],
      ["Biaya dan jadwal", "Biaya konstruksi Rp3,14 T tanpa PPN (pekerjaan sipil 41,2%, elektromekanikal 31,6%). Lintasan kritis ada di terowongan 3.980 m, dikerjakan dari empat muka galian lewat dua work adit."],
      ["Hasil kelayakan", ["NPV −Rp28,91 miliar pada MARR 10%", "BCR 0,993 dan Annual Worth −Rp3,02 miliar per tahun", "Payback sederhana 10,09 tahun, tetapi payback terdiskonto tidak tercapai dalam 33 tahun"]],
      ["Agar menjadi layak", "Cukup salah satu: pendapatan naik 0,74%, investasi turun 0,83%, biaya O&M turun 6,52%, atau umur operasi 50 tahun. Kesimpulannya proyek nyaris layak, dan pendapatan adalah faktor paling sensitif."],
    ],
    en: [
      ["Project", "A 90 MW hydropower plant (2 × 45 MW Francis turbines) on the Simanggo River, Humbang Hasundutan. About 416 GWh a year with 5 peak hours, a 478.3 km² catchment and a 5.55 km waterway."],
      ["Deliverables", ["Terms of reference from pre-construction to handover", "Three level WBS with eight main components", "Cost estimate from quantities and unit prices escalated to 2026", "Schedule, S-curve and financial feasibility analysis"]],
      ["Cost and schedule", "Construction costs Rp3.14 T before VAT (civil works 41.2%, electromechanical 31.6%). The critical path is the 3,980 m tunnel, excavated from four faces through two work adits."],
      ["Feasibility", ["NPV of −Rp28.91 billion at a 10% MARR", "BCR 0.993 and annual worth of −Rp3.02 billion", "Simple payback of 10.09 years, but discounted payback is not reached within 33 years"]],
      ["What would make it viable", "Any one of: revenue up 0.74%, investment down 0.83%, O&M down 6.52%, or 50 years of operation. The project is marginal, and revenue is the most sensitive factor."],
    ],
  },
  iklim: {
    id: [
      ["Tujuan", "Memperkirakan bagaimana perubahan iklim menggeser hujan, evapotranspirasi, dan debit andalan sebuah DAS di Sumatera Barat sampai tahun 2100."],
      ["Data", "DAS sekitar 94 km², data Stasiun Minangkabau 2001–2021. Rata-rata hujan BMKG 4.316 mm per tahun, sedangkan data satelit 2.933 mm (hanya 68%)."],
      ["Tahapan", ["Membandingkan hujan BMKG dengan satelit dan menghitung hujan rencana", "Menghitung evapotranspirasi Penman-Monteith dengan pembanding CRU TS", "Mengalibrasi model NRECA dan menghitung debit andalan", "Mengoreksi lima model CMIP6 tiap bulan, lalu memproyeksikan sampai 2100"]],
      ["Lima model iklim", "MRI-ESM2-0, CESM, AWI-CM-1-1-MR, CNRM-CM6-1, dan ACCESS-CM2, dengan skenario SSP3-7.0. MRI paling kering, AWI paling basah, CNRM dan ACCESS dekat dengan kondisi historis."],
      ["Keterbatasan", ["Kalibrasi NRECA masih lemah (NSE 0,28 dengan data BMKG)", "Data debit observasi perlu diverifikasi", "Perencanaan sebaiknya memakai rentang beberapa model, bukan satu model"]],
    ],
    en: [
      ["Goal", "Estimate how climate change shifts rainfall, evapotranspiration and dependable flow of a West Sumatra watershed up to 2100."],
      ["Data", "A watershed of about 94 km², with Minangkabau station records from 2001 to 2021. Mean annual rainfall is 4,316 mm from BMKG but 2,933 mm from satellite data (only 68%)."],
      ["Workflow", ["Compared BMKG and satellite rainfall and computed design rainfall", "Computed Penman-Monteith evapotranspiration and checked it against CRU TS", "Calibrated the NRECA model and computed dependable flow", "Bias corrected five CMIP6 models by month and projected to 2100"]],
      ["Five climate models", "MRI-ESM2-0, CESM, AWI-CM-1-1-MR, CNRM-CM6-1 and ACCESS-CM2 under SSP3-7.0. MRI is the driest, AWI the wettest, while CNRM and ACCESS stay close to the historical record."],
      ["Limitations", ["NRECA calibration is still weak (NSE 0.28 with BMKG data)", "Observed discharge data needs verification", "Planning should use the range of several models, not a single one"]],
    ],
  },
  mektan: {
    id: [
      ["Pengambilan sampel", "Pengeboran tangan lalu mengambil sampel terganggu dan tidak terganggu dengan tabung Shelby, yang disegel parafin agar kadar airnya terjaga."],
      ["Sifat fisik", ["Kadar air dengan pengeringan oven", "Berat jenis dengan piknometer", "Berat volume tanah basah dan kering", "Ukuran butiran dengan analisis saringan dan hidrometer", "Batas Atterberg: batas cair dan batas plastis"]],
      ["Sifat mekanik", ["Konsolidasi: perilaku pemampatan tanah terhadap beban", "Permeabilitas dengan metode falling head", "Pemadatan (modified compaction) untuk kadar air optimum", "Triaksial UU untuk kohesi dan sudut geser"]],
      ["Sebagian hasil", ["Kadar air rata-rata sekitar 45,7%", "Berat volume basah 1,90 g/cm³ dan kering 1,31 g/cm³", "Batas plastis 37,4%", "Kohesi 1,24 kg/cm² dan sudut geser 4,8°"]],
    ],
    en: [
      ["Sampling", "Hand auger boring, then disturbed and undisturbed samples with a Shelby tube, sealed with paraffin to keep their water content."],
      ["Index properties", ["Water content by oven drying", "Specific gravity with a pycnometer", "Wet and dry unit weight", "Grain size by sieve and hydrometer analysis", "Atterberg liquid and plastic limits"]],
      ["Mechanical properties", ["Consolidation: how the soil compresses under load", "Falling head permeability", "Modified compaction for optimum water content", "UU triaxial for cohesion and friction angle"]],
      ["Selected results", ["Average water content of about 45.7%", "Unit weight of 1.90 g/cm³ wet and 1.31 g/cm³ dry", "Plastic limit of 37.4%", "Cohesion of 1.24 kg/cm² and friction angle of 4.8°"]],
    ],
  },
  hidraulika: {
    id: [
      ["Modul 1: ambang", "Mengamati aliran melewati ambang tajam dan ambang lebar pada lima kondisi, dari loncat sampai tenggelam, serta hubungan tinggi muka air dengan debit. Koefisien pengaliran ambang tajam berkisar 2,13–2,71 m⁰·⁵/s."],
      ["Modul 2: pintu sorong", "Percobaan dengan bukaan berubah dan debit berubah untuk koefisien kontraksi, gaya pada pintu, dan air loncat. Koefisien kontraksi 0,61–0,68. Pada debit tetap, bilangan Froude 1,63–2,44 menghasilkan rasio kedalaman loncatan 1,93–2,82."],
      ["Modul 3: aliran berubah lambat laun", "Profil muka air pada tiga debit dihitung dengan metode direct step lalu dibandingkan dengan pengukuran. Polanya sejalan, muka air naik ke arah ambang, dengan selisih terbesar pada debit terbesar."],
      ["Yang dilatih", ["Mengukur debit dengan venturimeter", "Membaca profil aliran subkritis dan superkritis", "Membandingkan teori dengan hasil laboratorium"]],
    ],
    en: [
      ["Module 1: weirs", "Flow over sharp and broad crested weirs in five conditions, from free jump to submerged, and the head to discharge relation. The sharp crested weir coefficient ranged from 2.13 to 2.71 m⁰·⁵/s."],
      ["Module 2: sluice gate", "Runs with varying gate openings and varying discharge for contraction coefficient, forces on the gate and the hydraulic jump. Contraction coefficient of 0.61–0.68. At constant discharge, Froude numbers of 1.63–2.44 gave jump depth ratios of 1.93–2.82."],
      ["Module 3: gradually varied flow", "Water surface profiles at three discharges computed with the direct step method and compared with measurements. The trends agree, rising towards the weir, with the largest gap at the highest discharge."],
      ["Skills practised", ["Measuring discharge with a venturi meter", "Reading subcritical and supercritical flow profiles", "Comparing theory with laboratory results"]],
    ],
  },
};
