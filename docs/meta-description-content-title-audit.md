# Audit Formula Meta Description terhadap Content Title

**Tanggal audit:** 27 Desember 2026  
**Repository:** `tnvcertification/tnvcertification`  
**Branch yang diperiksa:** `main`  
**Commit dasar:** `02d52ff78e18235888bbb06171fd0837ab22e76c`

## Tujuan

Mengidentifikasi seluruh konten editorial yang nilai `metaDescription`-nya tidak diawali dengan content title secara langsung, diikuti kata penghubung definisional sesuai bahasa konten.

## Kriteria pemeriksaan

Pola harus berada di awal nilai `metaDescription`:

- **Bahasa Indonesia (`lang: id`):** `<title> adalah ...`
- **Bahasa Inggris (`lang: en`):** `<title> is ...`

Pemeriksaan mencocokkan keseluruhan nilai `title` dari frontmatter, bukan sekadar keberadaan kata `adalah` atau `is` di bagian lain meta description. Kapitalisasi dan tanda kutip YAML tidak memengaruhi hasil.

## Ringkasan hasil

| Collection | Total konten | Tidak sesuai | Sesuai |
|---|---:|---:|---:|
| Articles | 43 | 43 | 0 |
| Pages | 33 | 32 | 1 |
| Services | 40 | 40 | 0 |
| Training | 54 | 53 | 1 |
| **Total** | **170** | **168** | **2** |

**Temuan utama:** 168 dari 170 konten editorial (98,8%) belum menggunakan formula content title + copula di awal `metaDescription`.

## Daftar cakupan file yang tidak sesuai

Daftar berikut bersifat lengkap berdasarkan inventory file pada commit dasar di atas.

### Articles — 43/43 tidak sesuai

Seluruh file Markdown pada:

`src/content/articles/*.md`

### Pages — 32/33 tidak sesuai

Seluruh file Markdown pada:

`src/content/pages/*.md`

**Pengecualian yang sudah sesuai:**
- `src/content/pages/0020-halaman-home.md`

### Services — 40/40 tidak sesuai

Seluruh file Markdown pada:

`src/content/services/*.md`

### Training — 53/54 tidak sesuai

Seluruh file Markdown pada:

`src/content/training/*.md`

**Pengecualian yang sudah sesuai:**
- `src/content/training/pelatihan-auditor-internal-iso-50001.md`

## Catatan pengecualian collection

- `src/content/categories/` menggunakan field `description`, bukan `metaDescription`; tidak termasuk dalam pemeriksaan formula ini.
- `src/content/training-schedules/` menyimpan data jadwal dan tidak memiliki pasangan field editorial `title` + `metaDescription`; tidak termasuk dalam pemeriksaan ini.

## Batas audit

Audit ini hanya memeriksa formula pembuka meta description terhadap content title. Audit ini **belum** menilai:
- panjang karakter dan potensi pemotongan snippet di hasil pencarian;
- keunikan antar-meta description;
- kesesuaian deskripsi dengan search intent dan isi halaman;
- daya tarik deskripsi untuk meningkatkan CTR;
- kecukupan isi halaman untuk pemahaman Google AI.

## Arahan tindak lanjut

1. Perbaiki field `metaDescription` pada 168 file yang teridentifikasi dengan pola judul + kata penghubung sesuai bahasa.
2. Perbarui `updatedDate` pada setiap konten yang metadata-nya diubah. Jangan mengubah `pubDate`, `title`, `intro`, isi konten, atau alt gambar sebagai bagian dari pekerjaan ini.
3. Pertahankan meta description tetap ringkas dan spesifik. Tidak perlu memperpanjangnya demi Google AI.
4. Setelah setiap batch, jalankan validator konten dan seluruh quality gates. Batch berikutnya baru dimulai setelah CI hijau.

## Tracking pengerjaan

**Total temuan awal:** 168 konten dari 170.  
**Sudah diperbaiki:** 20 konten.  
**Belum diperbaiki:** 148 konten.  
**Rencana:** 17 batch — 16 batch berisi 10 konten dan batch terakhir berisi 8 konten.

### Batch 1 — Selesai

**Collection:** Articles  
**Jumlah:** 10 konten  
**Commit konten awal:** `d54fe7c`  
**Commit koreksi YAML:** `5539855`

File yang diperbaiki:
1. `src/content/articles/0001-posisi-kualitas-sebagai-talenta-kompetitif.md`
2. `src/content/articles/0002-sertifikasi-iso-9001-2015.md`
3. `src/content/articles/0003-mengendalikan-risiko-kualitas-di-pabrik.md`
4. `src/content/articles/0004-sertifikasi-iso-45001-2018.md`
5. `src/content/articles/0005-manajemen-beasiswa-kualitas-di-industri.md`
6. `src/content/articles/0006-penilaian-kepatuhan-terhadap-standar-global.md`
7. `src/content/articles/0007-sertifikasi-iso-9001-2015.md`
8. `src/content/articles/0008-manajemen-kualitas-nononkonformitas.md`
9. `src/content/articles/0009-sertifikasi-iso-9001-2015.md`
10. `src/content/articles/0010-pengendalian-dokumen-iso-9001-id.md`

**Catatan CI:**
- Quality Gates #1072 — gagal pada `Type and Astro checks` karena sembilan duplikasi `updatedDate` pada sepuluh artikel Batch 1; penyebabnya adalah timestamp yang sama pada seluruh file. Koreksi timestamp unik dilakukan setelah run ini.
- Quality Gates #1070 — gagal pada `Validate changed editorial content` karena nilai `metaDescription` dan `pubDate` tergabung pada satu baris sehingga YAML tidak valid.
- Format frontmatter diperbaiki melalui commit `5539855`.
- Quality Gates #1071 — **berhasil**. Validasi editorial, type/Astro checks, lint, production build, tests, page image uniqueness, SEO/link audit, dan block section audit semuanya lulus.

**Koreksi metadata Batch 1:** Quality Gates #1072 menemukan sembilan duplikasi karena sepuluh konten memakai `updatedDate` yang sama. Koreksi menetapkan timestamp UTC unik berurutan dari `2026-12-27T09:30:00Z` sampai `2026-12-27T09:30:09Z`; setiap nilai tetap lebih baru daripada `pubDate`. Nilai `pubDate` dan `metaDescription` tidak diubah.

**Catatan CI lanjutan:** Quality Gates #1073 gagal pada satu test `tests/english-routing-foundation.test.mjs` karena ekspektasi urutan slug belum mengikuti urutan artikel setelah Batch 1 dipublikasikan. Ekspektasi test diselaraskan pada commit berikutnya. Quality Gates #1074 dan #1075 dibatalkan saat koreksi lanjutan masuk. Quality Gates #1076 pada commit `64884ff` berhasil; seluruh tahapan yang dijalankan, termasuk type/Astro checks, lint, production build, tests, page image uniqueness, SEO/link audit, dan block section audit, lulus.


### Batch 2 — Selesai

**Collection:** Articles  
**Jumlah:** 10 konten  
**Rentang inventory:** artikel 0011–0020

File yang diperbaiki:
1. `src/content/articles/0011-pengendalian-dokumen-iso-9001-en.md`
2. `src/content/articles/0012-sertifikasi-iso-iec-20000-1.md`
3. `src/content/articles/0013-iso-iec-20000-1-certification-en.md`
4. `src/content/articles/0014-sistem-manajemen-mutu-otomotif.md`
5. `src/content/articles/0015-automotive-quality-management-system-en.md`
6. `src/content/articles/0016-membangun-dan-mengembangkan-laboratorium-iso-15189.md`
7. `src/content/articles/0017-building-and-scaling-iso-15189-laboratories-en.md`
8. `src/content/articles/0018-audit-csms-adalah.md`
9. `src/content/articles/0019-what-is-a-csms-audit-en.md`
10. `src/content/articles/0020-sistem-manajemen-keselamatan-kontraktor.md`

Semua `metaDescription` diawali dengan judul frontmatter secara persis, diikuti `is` untuk bahasa Inggris atau `adalah` untuk bahasa Indonesia. Deskripsi dipertahankan ringkas (116–139 karakter). `updatedDate` diperbarui dengan detik unik dari `2026-12-27T09:31:00Z` sampai `2026-12-27T09:31:09Z`. `pubDate` dan isi konten lainnya tidak diubah.

**Koreksi test setelah Batch 2:** perubahan `updatedDate` mengubah urutan arsip artikel sesuai aturan selector yang memang mengurutkan berdasarkan `updatedDate` terbaru. Dua test yang masih mengunci urutan/pagination lama diperbarui:
- `tests/english-routing-foundation.test.mjs`: memverifikasi urutan kanonis berdasarkan `effectiveDate`, `pubDate`, ID, dan slug.
- `tests/english-article-content.test.mjs`: memverifikasi artikel ISO 15189 tampil pada halaman pertama arsip ID dan EN sesuai urutan terbaru.

Quality Gates #1079 pada commit `e254758` **berhasil**: type/Astro checks, lint, production build, tests, page image uniqueness, SEO/link audit, dan block section audit semuanya lulus.

## Status

**Batch 1 dan Batch 2 selesai; keduanya telah lulus CI.** Batch 1: Quality Gates #1076. Batch 2: Quality Gates #1079. Total 20 dari 168 konten telah diperbaiki; 148 konten tersisa. Batch berikutnya belum dimulai.
