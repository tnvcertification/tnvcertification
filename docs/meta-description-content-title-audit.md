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

1. Perbaiki hanya field `metaDescription` pada 168 file yang teridentifikasi; jangan mengubah `title`, `intro`, isi konten, atau alt gambar sebagai bagian dari pekerjaan ini.
2. Pertahankan meta description tetap ringkas dan spesifik. Tidak perlu memperpanjangnya demi Google AI.
3. Gunakan isi halaman—intro, heading, paragraf, definisi, proses, FAQ, dan informasi kontekstual—untuk memberikan penjelasan yang lebih lengkap bagi sistem pencarian dan AI.
4. Setelah perbaikan, jalankan validator konten dan seluruh quality gates yang tersedia. Pastikan formula bilingual diperiksa otomatis agar tidak kembali menyimpang.

## Status

**Audit selesai; belum ada meta description yang diubah.** Dokumen ini adalah baseline untuk pekerjaan perbaikan berikutnya.
