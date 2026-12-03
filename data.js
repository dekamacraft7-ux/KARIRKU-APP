// Data dummy KARIRKU. Batas pendaftaran dihitung dari tanggal hari ini
// (tutupDalam = jumlah hari lagi), supaya demo selalu terlihat aktif.

export const KATEGORI = [
  { id: "Magang", ikon: "cap", jumlah: 125 },
  { id: "Penuh Waktu", ikon: "brief", jumlah: 420 },
  { id: "Paruh Waktu", ikon: "clock", jumlah: 87 },
  { id: "Remote", ikon: "laptop", jumlah: 190 },
];

export const BIDANG = ["Desain", "IT & Software", "Bisnis", "Data", "Marketing"];
export const LOKASI = ["Semua lokasi", "Denpasar, Bali", "Badung, Bali", "Gianyar, Bali", "Remote"];
export const JENIS = ["Magang", "Penuh Waktu", "Paruh Waktu"];
export const SISTEM = ["WFO", "Hybrid", "Remote"];

export const LOWONGAN = [
  {
    id: "uiux-designer-intern",
    posisi: "UI/UX Designer Intern",
    perusahaan: "PT Nusantara Digital",
    inisial: "N",
    warna: "#2D72B8",
    lokasi: "Denpasar, Bali",
    jenis: "Magang",
    sistem: "Hybrid",
    bidang: "Desain",
    durasi: "6 bulan",
    tutupDalam: 10,
    rekomendasi: true,
    deskripsi:
      "Membantu tim produk merancang alur dan tampilan aplikasi mobile, mulai dari riset sederhana hingga prototype di Figma.",
    persyaratan: [
      "Mahasiswa tingkat akhir atau fresh graduate",
      "Menguasai Figma dan dasar UI/UX",
      "Melampirkan CV dan portofolio",
    ],
    benefit: ["Uang saku bulanan", "Sertifikat magang", "Mentor desainer senior"],
    tentang:
      "PT Nusantara Digital adalah perusahaan pengembang aplikasi di Denpasar yang membangun produk untuk UMKM dan pariwisata.",
  },
  {
    id: "junior-web-developer",
    posisi: "Junior Web Developer",
    perusahaan: "CV Bali Kreatif",
    inisial: "B",
    warna: "#1F8A80",
    lokasi: "Badung, Bali",
    jenis: "Penuh Waktu",
    sistem: "WFO",
    bidang: "IT & Software",
    durasi: "Kontrak 1 tahun",
    tutupDalam: 18,
    rekomendasi: true,
    deskripsi:
      "Membangun dan merawat situs web klien menggunakan HTML, CSS, JavaScript, dan PHP bersama tim kecil.",
    persyaratan: [
      "Lulusan D3/S1 Sistem Informasi, Informatika, atau sejenis",
      "Memahami HTML, CSS, JavaScript, dan PHP",
      "Terbiasa memakai Git",
    ],
    benefit: ["Gaji sesuai UMK", "BPJS Kesehatan", "Laptop kerja"],
    tentang: "CV Bali Kreatif adalah agensi digital di Badung yang menangani situs web dan media sosial.",
  },
  {
    id: "data-analyst-intern",
    posisi: "Data Analyst Intern",
    perusahaan: "Sinar Data Indonesia",
    inisial: "D",
    warna: "#E36A1C",
    lokasi: "Remote",
    jenis: "Magang",
    sistem: "Remote",
    bidang: "Data",
    durasi: "3 bulan",
    tutupDalam: 3,
    rekomendasi: false,
    deskripsi:
      "Mengolah data penjualan, membuat dasbor sederhana, dan menyusun laporan mingguan untuk tim bisnis.",
    persyaratan: [
      "Mahasiswa semester 5 ke atas",
      "Menguasai Excel atau Google Sheets",
      "Memahami dasar SQL menjadi nilai tambah",
    ],
    benefit: ["Uang saku", "Kerja dari rumah", "Sertifikat"],
    tentang: "Sinar Data Indonesia membantu bisnis kecil membaca data penjualan mereka.",
  },
  {
    id: "ui-designer",
    posisi: "UI Designer",
    perusahaan: "Studio Pixel Bali",
    inisial: "S",
    warna: "#7C5CF0",
    lokasi: "Denpasar, Bali",
    jenis: "Paruh Waktu",
    sistem: "WFO",
    bidang: "Desain",
    durasi: "20 jam/minggu",
    tutupDalam: 28,
    rekomendasi: false,
    deskripsi: "Merancang tampilan aplikasi dan aset visual untuk klien studio.",
    persyaratan: ["Portofolio desain antarmuka", "Menguasai Figma", "Bisa bekerja paruh waktu"],
    benefit: ["Jam kerja fleksibel", "Honor per jam"],
    tentang: "Studio Pixel Bali adalah studio desain kecil yang fokus pada produk digital.",
  },
  {
    id: "social-media-specialist",
    posisi: "Social Media Specialist",
    perusahaan: "Warung Kopi Kita",
    inisial: "W",
    warna: "#B4572E",
    lokasi: "Gianyar, Bali",
    jenis: "Paruh Waktu",
    sistem: "Hybrid",
    bidang: "Marketing",
    durasi: "Kontrak 6 bulan",
    tutupDalam: 6,
    rekomendasi: true,
    deskripsi: "Mengelola akun Instagram dan TikTok, membuat konten, dan membalas pesan pelanggan.",
    persyaratan: ["Aktif di media sosial", "Bisa mengedit foto dan video sederhana", "Komunikatif"],
    benefit: ["Honor bulanan", "Kopi gratis"],
    tentang: "Warung Kopi Kita adalah kedai kopi lokal dengan tiga cabang di Gianyar.",
  },
  {
    id: "it-support-intern",
    posisi: "IT Support Intern",
    perusahaan: "Hotel Segara Asri",
    inisial: "H",
    warna: "#0E7490",
    lokasi: "Badung, Bali",
    jenis: "Magang",
    sistem: "WFO",
    bidang: "IT & Software",
    durasi: "4 bulan",
    tutupDalam: 21,
    rekomendasi: false,
    deskripsi: "Membantu perawatan komputer, jaringan, dan sistem reservasi hotel.",
    persyaratan: ["Mahasiswa Sistem Informasi atau Informatika", "Memahami dasar jaringan", "Teliti dan sigap"],
    benefit: ["Uang saku", "Makan siang", "Sertifikat"],
    tentang: "Hotel Segara Asri adalah hotel bintang empat di kawasan Kuta.",
  },
  {
    id: "business-analyst",
    posisi: "Business Analyst",
    perusahaan: "PT Wisata Cerdas",
    inisial: "P",
    warna: "#475569",
    lokasi: "Denpasar, Bali",
    jenis: "Penuh Waktu",
    sistem: "Hybrid",
    bidang: "Bisnis",
    durasi: "Tetap",
    tutupDalam: 35,
    rekomendasi: false,
    deskripsi: "Menerjemahkan kebutuhan bisnis menjadi kebutuhan sistem untuk aplikasi pemesanan wisata.",
    persyaratan: ["Lulusan S1 Sistem Informasi atau Manajemen", "Mampu membuat use case dan alur proses", "Komunikasi baik"],
    benefit: ["Gaji kompetitif", "BPJS", "Cuti 12 hari"],
    tentang: "PT Wisata Cerdas mengembangkan platform pemesanan paket wisata di Bali.",
  },
];

export const TOPIK = ["CV", "Wawancara", "Portofolio", "Tes Kerja"];

export const CHECKLIST = [
  { id: "cv", label: "CV satu halaman", awal: true },
  { id: "surat", label: "Surat lamaran", awal: true },
  { id: "transkrip", label: "Transkrip nilai", awal: false },
  { id: "portofolio", label: "Portofolio", awal: false },
];

export const ARTIKEL = [
  {
    slug: "tips-membuat-cv",
    topik: "CV",
    judul: "Tips Membuat CV yang Menarik",
    menit: 5,
    ikon: "file",
    warna: "#EAF2FB",
    ikonWarna: "#2D72B8",
    pembuka:
      "CV adalah kesan pertama perekrut terhadapmu. Untuk mahasiswa dan fresh graduate, fokuskan CV pada pendidikan, proyek, dan keterampilan yang relevan.",
    langkah: [
      "Gunakan satu halaman dengan tata letak yang rapi.",
      "Tulis ringkasan diri 2–3 kalimat di bagian atas.",
      "Cantumkan proyek kuliah dan pengalaman organisasi.",
      "Sesuaikan kata kunci dengan persyaratan lowongan.",
    ],
    catatan: ["Simpan dalam format PDF", "Beri nama file: Nama_CV_Posisi.pdf", "Periksa ejaan sekali lagi"],
  },
  {
    slug: "contoh-cv-fresh-graduate",
    topik: "CV",
    judul: "Contoh CV untuk Fresh Graduate",
    menit: 4,
    ikon: "folder",
    warna: "#E8F6EE",
    ikonWarna: "#2E9D5B",
    pembuka: "Belum punya pengalaman kerja bukan masalah. Isi CV dengan hal yang sudah kamu kerjakan selama kuliah.",
    langkah: [
      "Mulai dari data diri dan kontak yang aktif.",
      "Tulis pendidikan terakhir beserta IPK jika baik.",
      "Masukkan proyek tugas akhir atau tugas kelompok.",
      "Tambahkan pelatihan, sertifikat, dan kepanitiaan.",
    ],
    catatan: ["Hindari foto yang terlalu santai", "Gunakan email dengan nama asli"],
  },
  {
    slug: "kesalahan-umum-cv",
    topik: "CV",
    judul: "Kesalahan Umum dalam CV",
    menit: 6,
    ikon: "clipboard",
    warna: "#FFF1E6",
    ikonWarna: "#E8590C",
    pembuka: "Beberapa kesalahan kecil bisa membuat CV langsung dilewati perekrut.",
    langkah: [
      "Terlalu panjang hingga lebih dari dua halaman.",
      "Salah ketik pada nama perusahaan atau posisi.",
      "Satu CV dikirim ke semua lowongan tanpa disesuaikan.",
      "Desain terlalu ramai sehingga sulit dibaca.",
    ],
    catatan: ["Minta teman membaca CV-mu sebelum dikirim"],
  },
  {
    slug: "persiapan-wawancara",
    topik: "Wawancara",
    judul: "Persiapan Wawancara Kerja Pertama",
    menit: 6,
    ikon: "file",
    warna: "#EAF2FB",
    ikonWarna: "#2D72B8",
    pembuka: "Wawancara pertama memang menegangkan. Persiapan yang cukup membuatmu lebih tenang.",
    langkah: [
      "Pelajari profil dan produk perusahaan.",
      "Siapkan jawaban untuk pertanyaan perkenalan diri.",
      "Latih cerita proyek dengan pola situasi, tugas, aksi, hasil.",
      "Siapkan satu atau dua pertanyaan untuk pewawancara.",
    ],
    catatan: ["Datang 10 menit lebih awal", "Untuk wawancara online, cek kamera dan sinyal"],
  },
  {
    slug: "menyusun-portofolio",
    topik: "Portofolio",
    judul: "Menyusun Portofolio dari Tugas Kuliah",
    menit: 5,
    ikon: "folder",
    warna: "#E8F6EE",
    ikonWarna: "#2E9D5B",
    pembuka: "Tugas kuliah yang dikerjakan dengan serius bisa menjadi isi portofolio yang kuat.",
    langkah: [
      "Pilih 3–5 proyek terbaik saja.",
      "Jelaskan masalah, prosesmu, dan hasil akhirnya.",
      "Sertakan gambar atau tautan prototype.",
      "Simpan di satu tempat, misalnya PDF atau situs pribadi.",
    ],
    catatan: ["Tulis peranmu jika proyeknya kerja kelompok"],
  },
  {
    slug: "latihan-tes-kerja",
    topik: "Tes Kerja",
    judul: "Latihan Tes Psikotes dan Logika",
    menit: 7,
    ikon: "clipboard",
    warna: "#FFF1E6",
    ikonWarna: "#E8590C",
    pembuka: "Banyak perusahaan memakai tes logika dan psikotes pada tahap awal seleksi.",
    langkah: [
      "Kenali jenis soal: deret angka, logika, dan verbal.",
      "Latihan dengan batas waktu seperti tes asli.",
      "Istirahat cukup sehari sebelum tes.",
      "Baca instruksi soal dengan teliti sebelum menjawab.",
    ],
    catatan: ["Jangan terlalu lama di satu soal"],
  },
];

export const PROFIL = {
  nama: "Dewa",
  inisial: "D",
  prodi: "Mahasiswa Sistem Informasi",
  info: "Semester 7 · Denpasar",
  kelengkapan: 80,
  keterampilan: ["Figma", "HTML & CSS", "Riset UX", "Komunikasi"],
};

export function tanggalTutup(job) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + job.tutupDalam);
  return d;
}

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const BULAN_PANJANG = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export function tutupSingkat(job) {
  const d = tanggalTutup(job);
  return `Tutup ${d.getDate()} ${BULAN[d.getMonth()]}`;
}

export function tutupPanjang(job) {
  const d = tanggalTutup(job);
  return `${d.getDate()} ${BULAN_PANJANG[d.getMonth()]} ${d.getFullYear()}`;
}

export const SEGERA_HARI = 7;
export const segeraDitutup = (job) => job.tutupDalam <= SEGERA_HARI;
