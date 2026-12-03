# KARIRKU

Prototype aplikasi web informasi lowongan kerja, magang, dan panduan karier untuk mahasiswa.
Dibuat dengan Next.js dan siap dipasang di Vercel. Semua data adalah data dummy.

## Isi aplikasi (9 layar)

| Layar | Alamat |
| --- | --- |
| Beranda | `/` |
| Cari Lowongan + Filter (lembar bawah) | `/cari` |
| Detail Lowongan / Tersimpan | `/lowongan/uiux-designer-intern` |
| Disimpan | `/disimpan` |
| Panduan Karier | `/panduan` |
| Artikel Panduan | `/panduan/tips-membuat-cv` |
| Profil | `/profil` |

Lowongan yang disimpan dan checklist dokumen tersimpan di browser (localStorage).
Tombol "Reset data demo" di halaman Profil mengembalikan data ke awal sebelum presentasi.

## Menjalankan di laptop

```bash
npm install
npm run dev
```

Lalu buka http://localhost:3000

## Memasang di Vercel

1. Unggah folder ini ke repository GitHub baru (tanpa folder `node_modules` dan `.next`).
2. Buka https://vercel.com, masuk dengan akun GitHub.
3. Pilih **Add New → Project**, pilih repository KARIRKU, lalu klik **Deploy**.
4. Vercel otomatis mengenali Next.js. Setelah selesai, aplikasi bisa dibuka di alamat `nama-proyek.vercel.app`.

Setiap perubahan yang di-push ke GitHub akan otomatis diterbitkan ulang oleh Vercel.
