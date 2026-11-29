# Rekap isi konten service per entri

Rekap dibuat 2026-11-29 dari 8 entri di `src/content/services/`. Tabel di bawah diurutkan dari konten paling sedikit ke paling banyak, sehingga entri yang perlu diperluas berada di atas.

## Temuan singkat

- 8 entri terdiri dari 7 entri bahasa Indonesia dan 1 entri bahasa Inggris. Satu entri berstatus draft, yaitu CSMS.
- Entri paling minim secara keseluruhan adalah draft CSMS: 3 blok, 2 H2, 6 H3, dan 93 kata isi di luar `hero`. Entri ini tidak tampil di situs publik.
- Entri published paling minim adalah `8 · Sertifikasi Sistem Manajemen Energi ISO 50001`: 8 blok, 7 H2, 16 H3, dan 597 kata isi di luar `hero`.
- Dua entri published berikutnya yang paling ringan adalah ISO 45001 (611 kata) dan ISO/IEC 27001 (612 kata).
- Entri paling kaya adalah FSSC 22000: 17 blok, 16 H2, 62 H3, dan 2.263 kata isi di luar `hero`.
- Total seluruh entri: 73 blok, 65 H2 konten, dan 185 H3 konten.

Jika yang dicari adalah entri published dengan isi paling sedikit, lihat baris 2 sampai 5. Baris 1 adalah draft dan tidak dipublikasikan.

## Cara menghitung

- **Blok** adalah panjang array `blocks` di frontmatter, termasuk `hero`.
- **Non-hero** adalah jumlah blok setelah `hero` dibuang.
- **H2 konten** mengikuti aturan `parseFrontmatterContent` di `src/lib/content-validation.ts`. `hero` menghasilkan H1, bukan H2. `content-section`, `link-grid`, `listing`, `upcoming-schedules`, dan `contact` menghasilkan H2 hanya jika punya `title` atau `eyebrow`. `faq`, `howto`, dan `cta` selalu menghasilkan H2.
- **H3 konten** adalah jumlah `items` pada `content-section` dan `link-grid`, ditambah `steps` pada `howto`.
- **Kata isi** dihitung dari kolom teks editorial pada blok: `eyebrow`, `title`, `description`, `question`, `answer`, `alt`, `caption`, `actionLabel`, `emptyTitle`, `emptyDescription`, `emptyActionLabel`, `label`, `email`, `phone`, dan `address`. Kolom teknis seperti `type`, `id`, `surface`, `layout`, `schema`, `src`, `href`, `url`, `source`, dan `variant` tidak dihitung.
- **Kata isi tanpa hero** memakai aturan yang sama dengan blok `hero` dibuang. Ini angka utama untuk menilai kedalaman isi.
- **Kata semua blok** masih menyertakan teks `hero`, terutama judul dan deskripsi pembuka.
- **Status** mengikuti field `draft` di frontmatter. Entri draft tidak boleh dianggap sebagai halaman publik yang sudah lengkap.

## Peringkat per entri

| # | Entri | Bahasa | Status | Blok | Non-hero | H2 | H3 | Kata isi tanpa hero | Kata semua blok |
|---:|---|---|---|---:|---:|---:|---:|---:|---:|
| 1 | `1 · Penilaian Contractor Safety Management System (CSMS) · csms-contractor-safety-management-system.md` | id | draft | 3 | 2 | 2 | 6 | 93 | 128 |
| 2 | `8 · Sertifikasi Sistem Manajemen Energi ISO 50001 · sertifikasi-iso-50001.md` | id | published | 8 | 7 | 7 | 16 | 597 | 626 |
| 3 | `6 · Sertifikasi Sistem Manajemen Kesehatan dan Keselamatan Kerja ISO 45001 · sertifikasi-iso-45001.md` | id | published | 8 | 7 | 7 | 16 | 611 | 649 |
| 4 | `7 · Sertifikasi Sistem Manajemen Keamanan Informasi ISO/IEC 27001 · sertifikasi-iso-iec-27001.md` | id | published | 8 | 7 | 7 | 16 | 612 | 647 |
| 5 | `2 · Sertifikasi Sistem Manajemen Mutu ISO 9001:2026 · sertifikasi-iso-9001-2026.md` | id | published | 9 | 8 | 8 | 16 | 629 | 665 |
| 6 | `3 · Sertifikasi Sistem Manajemen Lingkungan ISO 14001:2026 · sertifikasi-iso-14001-2026.md` | id | published | 10 | 9 | 9 | 27 | 895 | 927 |
| 7 | `4 · ISO 14001:2026 Environmental Management System Certification · iso-14001-2026-certification.md` | en | published | 10 | 9 | 9 | 26 | 1.075 | 1.112 |
| 8 | `5 · Sertifikasi Sistem Manajemen Keamanan Pangan FSSC 22000 · sertifikasi-fssc-22000.md` | id | published | 17 | 16 | 16 | 62 | 2.263 | 2.303 |

## Sumber data

- `src/content/services/*.md`
- `src/content.config.ts` untuk tipe blok yang didukung
- `src/lib/content-validation.ts` untuk aturan turunan H1/H2/H3
- Hasil build di `dist/services/` tidak dipakai sebagai dasar tabel ini, karena tabel mengukur isi frontmatter sumber
