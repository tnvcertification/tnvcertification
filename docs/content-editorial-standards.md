# Standar Editorial Konten TNV Certification

Dokumen ini adalah standar editorial tetap untuk seluruh konten publik website TNV Certification. Berlaku untuk halaman layanan, artikel, halaman pelatihan, jadwal, metadata, dan komponen yang memuat teks publik.

## Prinsip utama

Website TNV Certification dibangun sebagai **sumber informasi yang bernilai**, bukan sekadar katalog layanan atau kumpulan halaman SEO.

Dua kesalahan yang harus dihindari:

1. **Memasukkan percakapan internal ke dalam konten publik.** Diskusi strategi, instruksi, koreksi, workflow, evaluasi pekerjaan, catatan proses pengembangan, dan arahan AI tidak boleh menjadi materi website.
2. **Menyajikan hasil riset hanya sebagai referensi atau tautan.** Riset harus diolah menjadi konten yang substantif, lengkap, akurat, dan bermanfaat bagi pembaca, lalu ditulis langsung ke halaman yang relevan.

## Standar yang diterapkan

| Elemen | Standar |
|---|---|
| Kedalaman konten | Pembahasan menyeluruh, bukan definisi singkat atau teks pemasaran generik. |
| Landasan informasi | Standar ISO, regulasi, pedoman teknis, praktik industri, dan hasil riset kredibel. |
| Implementasi riset | Informasi hasil riset diolah dan dimasukkan langsung ke halaman layanan. |
| Referensi eksternal | Digunakan sebagai sumber riset. Tidak ditampilkan sebagai backlink kompetitor. |
| Identitas konten | Tidak ada percakapan internal, instruksi AI, catatan strategi, atau komentar proses pengembangan di konten publik. |
| SEO | Mengutamakan relevansi, kedalaman topik, topical authority, struktur semantik, search intent, dan kualitas pengalaman pengguna. |
| Nilai bagi pembaca | Pengunjung mendapatkan pemahaman yang cukup tanpa harus mencari penjelasan dasar dari situs lain. |

## Target setiap halaman layanan

Halaman `/services/<slug>` dikembangkan menjadi pusat informasi mengenai layanan tersebut. Struktur berikut menjadi acuan, tetapi tidak dipaksakan identik untuk setiap layanan:

- Pemahaman dasar dan definisi layanan.
- Tujuan, manfaat, dan urgensi.
- Ruang lingkup serta objek penilaian.
- Standar, regulasi, atau persyaratan yang relevan.
- Kriteria dan aspek yang dinilai.
- Tahapan proses secara terperinci.
- Persyaratan organisasi atau calon klien.
- Dokumen dan persiapan yang diperlukan.
- Contoh penerapan dalam konteks industri.
- FAQ yang benar-benar menjawab pertanyaan calon pelanggan.
- CTA yang relevan dan tidak mengganggu pembahasan informatif.

## SEO dan mutu informasi

Peringkat bukan target yang dikejar dengan menambah panjang artikel secara arbitrer, mengulang kata kunci, atau membuat halaman yang isinya seragam. Target halaman 1 Google diperjuangkan melalui kualitas informasi, relevansi, kepercayaan, struktur website, dan penguatan topical authority secara konsisten.

**Target akhir:** ketika pengguna mencari informasi tentang layanan sertifikasi, website TNV Certification harus menjadi salah satu sumber terbaik yang mereka temukan. Ketika mereka membutuhkan layanan tersebut, mereka tidak perlu diarahkan ke kompetitor.

## Alur kerja yang mengikuti standar ini

1. Audit konten layanan yang sudah ada.
2. Identifikasi kekurangan informasi berdasarkan riset kredibel.
3. Perbaiki konten langsung di repository sebagai materi publik yang profesional dan layak dipublikasikan.

Hasil diskusi internal dan evaluasi proses tetap berada di dokumentasi agent atau catatan operasional, bukan di konten publik.

## Kesetaraan substansi pasangan terjemahan ID/EN

Artikel atau halaman dalam bahasa Indonesia dan bahasa Inggris yang saling berpasangan harus memiliki **kesetaraan substansi dan cakupan informasi**, bukan kesamaan mekanis pada jumlah atau susunan block.

Aturan wajib:

- Tidak ada ketentuan editorial bahwa jumlah seluruh block, jumlah `content-section`, atau urutan block ID dan EN harus selalu sama.
- Setiap bahasa harus tetap utuh, akurat, mudah dipahami, dan memenuhi kebutuhan pembaca dalam bahasa tersebut. Cakupan topik penting, fakta, persyaratan, risiko, proses, dan kesimpulan yang relevan harus setara; penjelasan dapat disusun dengan jumlah atau jenis block yang berbeda.
- Perbedaan struktur diperbolehkan apabila sesuai dengan kelaziman bahasa, konteks pembaca, kejelasan alur, dan tujuan editorial. Jangan menambah block kosong, repetitif, atau tidak bermakna hanya untuk menyamakan hitungan.
- Periksa setiap berkas secara mandiri terhadap schema, aturan frontmatter, metadata, alt, heading hierarchy, dan validator yang berlaku untuk berkas tersebut. Kelulusan satu bahasa tidak membuktikan bahasa pasangannya valid.
- Saat test atau validator mengharuskan jumlah block tertentu, baca implementasi dan diagnostiknya untuk mengetahui kontrak yang sebenarnya. Jangan langsung menyimpulkan bahwa jumlah block harus sama antarbahasa, dan jangan mengubah konten hanya demi memenuhi angka tanpa alasan editorial.
- Jika test memaksakan kesamaan jumlah block yang tidak menjadi kebijakan editorial, perlakukan sebagai potensi ketidaksesuaian test terhadap standar. Evaluasi dan perbaiki test secara terpisah dengan alasan yang terdokumentasi; jangan melemahkan validator lain atau menghapus pemeriksaan substansi.
- Translation parity check yang direncanakan harus menilai hubungan pasangan, metadata wajib, dan cakupan substansi. Ia tidak boleh menjadikan jumlah atau urutan block identik sebagai syarat lulus.

**Prinsip:** ukur kesetaraan terjemahan dari kelengkapan makna dan informasi yang diterima pembaca, bukan dari jumlah block. Struktur adalah alat penyampaian, bukan target hitungan.

---

## Aturan operasional featured image dan pencegahan kegagalan CI

Aturan ini wajib diperiksa setiap kali membuat atau mengubah konten, termasuk artikel ID/EN, halaman layanan, pelatihan, jadwal, dan halaman umum. Jangan mengandalkan ingatan atau hanya memeriksa apakah kalimat alt terdengar alami.

### Format alt yang wajib

- Setiap entri publishable memiliki tepat satu objek `featuredImage` dengan `src` dan `alt` yang valid.
- Alt harus menjelaskan hubungan gambar dengan judul halaman, bukan sekadar mengulang judul atau memakai deskripsi generik.
- Untuk `lang: id`, alt harus memuat judul frontmatter secara utuh sebagai frasa dan menjelaskannya dengan kata `adalah`.
- Untuk `lang: en`, alt harus memuat judul frontmatter secara utuh sebagai frasa dan menjelaskannya dengan kata `is`.
- **Judul harus dibatasi spasi di kedua sisi dalam kalimat alt.** Artinya, harus ada setidaknya satu karakter spasi sebelum karakter pertama judul dan setidaknya satu spasi setelah karakter terakhir judul. Jangan meletakkan judul tepat di awal atau akhir nilai alt. Ini penting karena validator konten menguji judul sebagai frasa yang dibatasi spasi, bukan sekadar substring.
- Letakkan kata pengantar yang wajar sebelum judul, misalnya `Gambar yang menjelaskan ...` atau `The article ...`; setelah judul, lanjutkan dengan klausa penjelas yang memakai `adalah` atau `is` sesuai bahasa.
- Alt harus ringkas, spesifik terhadap gambar dan konteks halaman, tidak mengandung keyword stuffing, dan tidak mengulang intro.
- Jangan menambahkan nama legal perusahaan atau prefix tetap seperti `PT. Intiprima Sertifikasi -` kecuali benar-benar diperlukan untuk menjelaskan isi gambar. Identitas perusahaan bukan pengganti deskripsi gambar.

### Contoh pemeriksaan batas judul

Misalkan judul bahasa Inggris adalah `Assessing Conformity with Global Standards`.

- **Tidak valid:** `Assessing Conformity with Global Standards is an evaluation of organisational practices.` Judul berada tepat di awal alt sehingga tidak memiliki spasi pembatas di sebelah kiri.
- **Tidak valid:** `The article Assessing Conformity with Global Standards` Judul berada tepat di akhir alt sehingga tidak memiliki spasi pembatas di sebelah kanan.
- **Valid:** `The article Assessing Conformity with Global Standards is an evaluation of organisational practices.` Judul utuh memiliki spasi pembatas di kedua sisi dan diikuti klausa penjelas.

Untuk bahasa Indonesia, terapkan pemeriksaan batas yang sama dan gunakan `adalah`, misalnya: `Gambar yang menjelaskan Sertifikasi ISO 9001 adalah proses penilaian sistem manajemen mutu.` Pastikan kalimat tersebut benar-benar sesuai dengan gambar yang digunakan.

### Preflight wajib sebelum setiap commit konten

1. Baca `AGENTS.md` dan dokumen ini sebelum mengubah konten. Jangan mulai mengedit sebelum aturan yang relevan dipahami.
2. Periksa frontmatter lengkap: `lang`, `title`, `intro`, `metaDescription`, `pubDate`, `updatedDate`, `featuredImage.src`, dan `featuredImage.alt`.
3. Cocokkan alt dengan judul frontmatter karakter demi karakter. Pastikan judul utuh muncul sebagai frasa yang dibatasi spasi di kiri dan kanan; pastikan kata `adalah`/`is` sesuai bahasa dan kalimat menjelaskan gambar.
4. Jika konten memiliki pasangan terjemahan, periksa masing-masing file secara mandiri. Jangan menganggap alt atau struktur yang valid dalam bahasa Indonesia otomatis valid dalam bahasa Inggris.
5. Periksa keunikan `updatedDate` global, format UTC detik dengan akhiran `Z`, dan pastikan nilainya lebih baru dari `pubDate`.
6. Jalankan validator preflight repository untuk seluruh berkas yang berubah (`validate:changed` atau perintah aktual yang ditentukan `package.json`). Jangan menebak nama perintah; periksa script yang tersedia.
7. Jalankan tes editorial/validator yang relevan. Jika preflight lokal tidak dapat dijalankan, jangan menganggap perubahan lolos; nyatakan keterbatasannya dan jangan melaporkan pekerjaan selesai.
8. Tinjau diff final untuk memastikan tidak ada perubahan tak terkait. Setelah commit, pantau seluruh CI sampai status akhir `success`. Jika gagal, baca log, perbaiki akar masalah, jalankan ulang, dan terus pantau sampai hijau. Jangan melaporkan selesai ketika CI masih berjalan atau merah.

**Prinsip pencegahan:** setiap aturan yang sudah diketahui dari kegagalan validator harus diterjemahkan menjadi pemeriksaan eksplisit sebelum commit. Jangan menggunakan CI sebagai pengganti pemeriksaan awal dan jangan mengulang commit spekulatif tanpa membaca diagnostik serta aturan validator yang menjadi sumbernya.

---

## Validasi YAML frontmatter: pencegahan error parsing

Kesalahan YAML frontmatter pernah menyebabkan validasi konten gagal karena delimiter penutup tidak ada. Aturan ini wajib diterapkan pada setiap pembuatan atau pengeditan berkas konten Markdown.

### Struktur delimiter

- Frontmatter YAML harus dimulai dengan delimiter `---` pada baris pertama berkas.
- Frontmatter harus diakhiri dengan delimiter `---` tersendiri pada baris berikutnya, sebelum isi Markdown dimulai.
- Jangan menghapus, memindahkan, atau menggabungkan delimiter pembuka/penutup ketika mengedit metadata.
- Pastikan delimiter penutup bukan bagian dari nilai scalar, komentar, atau fenced code block; ia harus menjadi baris delimiter frontmatter yang berdiri sendiri.
- Setelah delimiter penutup, isi Markdown (misalnya intro atau section) harus berada di luar frontmatter.
- Berkas yang hanya berisi frontmatter tanpa delimiter penutup dianggap tidak valid, meskipun semua field YAML tampak benar.

Contoh struktur minimum yang valid:

```yaml
---
title: "Contoh Judul"
lang: "id"
draft: false
---
```

### Pemeriksaan nilai YAML

- Gunakan string berpetik untuk nilai yang mengandung karakter yang dapat ditafsirkan khusus oleh YAML, termasuk titik dua diikuti spasi, tanda pagar, tanda kutip, atau karakter sintaks lain.
- Untuk teks panjang atau multiline, gunakan block scalar YAML (`>` atau `|`) dengan indentasi konsisten.
- Pastikan indentasi konsisten menggunakan spasi; jangan gunakan tab.
- Pastikan array, object bertingkat, boolean, tanggal, dan nilai null memakai sintaks YAML yang benar dan tipe yang sesuai schema Astro.
- Hindari duplikasi key dalam mapping YAML.
- Jangan mengubah nama atau tipe field schema hanya untuk mengatasi parsing error.

### Preflight YAML wajib

Sebelum commit setiap berkas konten:

1. Periksa baris pertama berkas adalah `---`.
2. Pastikan ada delimiter penutup `---` yang berdiri sendiri setelah seluruh metadata dan sebelum konten Markdown.
3. Parse frontmatter menggunakan parser/validator repository yang sebenarnya; jangan mengandalkan inspeksi visual atau regex saja.
4. Jalankan schema validation Astro/content dan validator editorial pada semua berkas yang berubah.
5. Jika ada pasangan ID/EN, parse dan validasi kedua berkas secara terpisah.
6. Setelah perubahan metadata, periksa diff dari awal sampai akhir frontmatter untuk memastikan delimiter, indentasi, kutip, dan struktur nested tidak rusak.
7. Jangan commit jika parser YAML, schema validation, atau preflight editorial gagal. Perbaiki berdasarkan pesan error yang tepat, lalu ulangi seluruh preflight.

**Larangan:** jangan menyatakan berkas valid hanya karena perubahan yang dilakukan tampak kecil. Satu delimiter penutup yang hilang dapat membuat seluruh isi setelah frontmatter dibaca sebagai bagian YAML dan menggagalkan validasi.

---

---

## Matriks validator aktif dan pemeriksaan hasil build

Bagian ini memetakan aturan editorial ke validator yang benar-benar tersedia di repository. Nama perintah harus diperiksa di `package.json`; jangan mengasumsikan semua audit dijalankan oleh satu perintah.

### 1. Validasi tanggal konten — `audit:content-dates`

Script: `scripts/audit-content-dates.mjs`.

- Memeriksa berkas Markdown dan YAML di `src/content` serta `docs/drafts`; berkas dengan akhiran `-research.md` dikecualikan.
- Setiap berkas harus memiliki tepat satu `pubDate` dan satu `updatedDate`.
- Kedua nilai harus berupa timestamp UTC ISO-8601 dengan presisi detik dan akhiran `Z`, serta harus merupakan tanggal/waktu yang valid.
- Nilai `pubDate` harus unik secara global; nilai `updatedDate` juga harus unik secara global.
- `updatedDate` harus lebih baru daripada `pubDate`.
- Script memiliki mode perbaikan `--fix`; jangan menjalankannya secara massal tanpa memeriksa dampak diff. Untuk perubahan konten biasa, tetapkan timestamp unik secara sengaja dan tinjau hasilnya.

Perintah ini dijalankan pada `prebuild` dan juga tersedia sebagai `pnpm audit:content-dates`. Perubahan tanggal bukan sekadar memperbarui tampilan; seluruh korpus harus tetap memenuhi keunikan global.

### 2. Validasi konten yang berubah — `validate:changed`

Script: `scripts/validate-changed-content.mjs`.

- Mengambil daftar berkas Markdown/MDX yang berubah dari rentang commit yang diberikan.
- Hanya perubahan dengan status Git `A` atau `M` yang diterima. Status lain atau path di luar koleksi editorial menghentikan selective validation dan memerlukan jalur validasi penuh.
- Memastikan delimiter frontmatter benar, YAML dapat diparse, dan hasil parse berupa object.
- Menjalankan validator entri individual serta pemeriksaan frontmatter-only.
- Pemeriksaan lintas entri seperti duplikasi global, taxonomy, certification scheme, dan relasi tetap menjadi tanggung jawab full Astro build; selective validation bukan pengganti build penuh.

Perintah: `pnpm validate:changed <base-sha> <head-sha>`. Selalu gunakan SHA rentang yang benar, jangan mengarang base commit.

### 3. Audit SEO, canonical, tautan, dan sitemap — `audit:seo`

Script: `scripts/audit-seo-build.mjs`. Audit dilakukan pada HTML hasil build di `dist`.

Untuk setiap halaman HTML normal, validator memeriksa:

- Tepat satu elemen `<title>`.
- Tepat satu meta description.
- Tepat satu canonical link.
- Tepat satu elemen H1.
- Tidak ada canonical URL duplikat di antara halaman yang diaudit.
- Setiap tautan internal yang dapat diperiksa memiliki format URL valid dan target halaman yang benar-benar ada pada hasil build.
- Sitemap XML harus ditemukan (`sitemap-index.xml` atau `sitemap.xml`).
- Setiap `loc` pada sitemap harus berupa URL valid; sitemap bertingkat ditelusuri; setiap URL halaman harus memiliki hasil build yang sesuai.

Pengecualian yang memang diterapkan script: file verifikasi Google Search Console bukan halaman editorial; halaman redirect berbasis meta refresh tidak diwajibkan memiliki metadata editorial/canonical, tetapi tautan internalnya tetap diperiksa. Jangan menghapus pengecualian tersebut dengan mengubah file verifikasi menjadi halaman konten biasa.

### 4. Audit gambar utama dan hero — `audit:page-images`

Script: `scripts/audit-page-images.mjs`, dengan aturan rekaman gambar dari `src/lib/page-image-validation.mjs`.

- Setiap halaman HTML hasil build (kecuali artefak verifikasi Google dan redirect) harus memiliki canonical, kecuali penanganan khusus halaman 404.
- Setiap URL halaman harus memiliki tepat satu elemen gambar yang ditandai `data-page-image`.
- `src` gambar utama harus berupa path lokal root-relative, dan aset yang dirujuk harus benar-benar tersedia di `dist`.
- Validator membandingkan hash aset untuk mendeteksi pemakaian ulang gambar utama yang tidak diperbolehkan.
- Halaman arsip dan pagination dikelompokkan; halaman detail jadwal ID/EN dapat berbagi gambar sesuai pengecualian yang ditetapkan validator.
- Route yang diwajibkan memiliki hero harus menampilkan H1, paragraf intro, dan featured image di dalam hero yang sama. Cakupan route ditentukan oleh `isHeroRequiredRoute()` di script, bukan asumsi manual.

Alt text dan kecocokan alt dengan judul tetap divalidasi oleh validator konten; audit gambar hasil build ini berfokus pada keberadaan, penempatan, path, aset, dan keunikan gambar utama.

### 5. Audit struktur block — `audit:blocks`

Script: `scripts/audit-block-sections.mjs`. Cakupan saat ini adalah halaman hasil build pada direktori `services`, `trainings`, `en/services`, dan `en/trainings`.

Setiap elemen section/aside yang memakai `block-section` diperiksa untuk memastikan:

- Memiliki ID yang valid dengan pola kebab-case dan tidak duplikat pada halaman yang sama.
- Memiliki tepat satu kelas tipe block yang dikenal: `content-section`, `faq`, `howto`, atau `cta`.
- Memiliki tepat satu kelas surface yang dikenal: `white`, `blue`, `navy`, `mint`, `coral`, atau `cream`.
- Memiliki `aria-labelledby` yang menunjuk ke elemen heading di dalam block yang sama.
- Tidak menggunakan kelas warna hex hardcoded.

Jangan menganggap pemeriksaan ini mencakup seluruh route website; cakupan direktori di atas adalah batas aktual script saat ini.

### 6. Audit hierarchy dan bahasa heading hasil render — `audit:headings`

Script: `scripts/audit-heading-hierarchy.mjs`. Script dijalankan setelah build melalui `postbuild`, dan tersedia sebagai `pnpm audit:headings`.

- Memeriksa urutan seluruh heading H1–H6 pada HTML hasil render; tingkat heading tidak boleh melompat, misalnya H1 langsung diikuti H3.
- Pada halaman berbahasa Inggris, heading H2 untuk block FAQ dan HowTo tidak boleh mengandung istilah Indonesia yang masuk daftar pemeriksaan script.
- Pemeriksaan ini melengkapi validasi struktur heading pada Markdown: komponen/layout dapat menghasilkan heading tambahan, sehingga HTML hasil render juga wajib diperiksa.

### 7. Hubungan validator dengan Quality Gates CI

Workflow `.github/workflows/quality.yml` menjalankan urutan utama berikut:

1. Klasifikasi perubahan untuk menentukan mode build.
2. `validate:changed` jika perubahan diklasifikasikan sebagai content-only.
3. `pnpm check` untuk audit tanggal, sinkronisasi Astro, dan pemeriksaan TypeScript.
4. `pnpm lint`.
5. `pnpm build`, termasuk `prebuild` dan `postbuild`.
6. `pnpm test`.
7. `pnpm audit:page-images`.
8. `pnpm audit:seo`.
9. `pnpm audit:blocks`.

Catatan penting: langkah `validate:changed` dapat dilewati untuk perubahan yang bukan content-only. Itu bukan berarti validasi konten tidak diperlukan; `check`, build, tes, dan audit sesuai workflow tetap harus diperhatikan. Status akhir pekerjaan hanya boleh dilaporkan berhasil setelah seluruh job Quality Gates berstatus `success`.

### 8. Batas cakupan dan disiplin dokumentasi

- Dokumentasikan validator berdasarkan perilaku script saat ini. Jangan menulis bahwa sebuah aturan diperiksa otomatis jika pemeriksaannya hanya manual atau masih berupa backlog.
- Jika script, cakupan route, pengecualian, atau urutan CI berubah, perbarui matriks ini dalam perubahan yang sama.
- Bedakan validator sumber/frontmatter, validator lintas entri, audit HTML hasil build, unit/integration tests, dan pemeriksaan manual. Masing-masing menemukan jenis masalah yang berbeda.
- Jangan menyimpulkan bahwa lolos satu audit berarti semua aspek konten sudah valid. Periksa seluruh Quality Gates dan diagnostik yang relevan.

## Peralatan untuk korpus Markdown besar

Ketika jumlah berkas konten melebihi ratusan, alat yang dibutuhkan adalah content tooling, bukan code graph. CodeGraph memetakan simbol, call path, dan dependency kode. Alat itu tidak memvalidasi makna editorial, pasangan terjemahan, atau aturan konten proyek ini.

### Yang sudah dipakai repository

- **Astro Content Collections + Zod** untuk schema, tipe, dan field wajib.
- **`remark-parse` AST** untuk struktur heading dan intro. Jangan gunakan regex untuk aturan struktur Markdown.
- **Validator konten kustom** untuk aturan CONTENT, copula `adalah`/`is`, alt teks, keunikan intro dan `metaDescription`, hierarchy heading, dan frontmatter-only entries.
- **`validate:changed`** untuk preflight berkas konten yang berubah.
- **Audit hasil build** untuk SEO, canonical, blok, gambar, dan heading.

### Yang perlu ditambahkan bertahap

Keenam alat ini adalah backlog content tooling. Rincian implementasi Fase 1 ada di `docs/superpowers/plans/2026-11-24-content-audit-report.md`.

1. **Inventory script** — merangkum slug, collection, `lang`, `translationKey`, status draft, judul, tanggal, jumlah kata, gambar, dan halaman tanpa tautan masuk. *Status: direncanakan di Fase 1 sebagai laporan.*
2. **Translation parity check** — membandingkan pasangan ID/EN berdasarkan `translationKey`, status draft, dan metadata wajib. *Status: direncanakan di Fase 1 sebagai laporan; belum mewajibkan setiap entri ID memiliki pasangan EN.*
3. **Link audit** — memeriksa tautan internal di berkas `.md`, anchor, dan route hasil build. Pemeriksaan tautan eksternal bersifat opsional dan harus dibedakan dari referensi riset; jangan mengubah sumber riset menjadi backlink kompetitor. *Status: direncanakan di Fase 1 untuk tautan internal dan anchor; opsi `--external` ditunda.*
4. **Duplicate dan near-duplicate check** — memeriksa judul, intro, `metaDescription`, dan kesamaan isi antar halaman. *Status: duplikat persis dan near-duplicate masuk Fase 1 sebagai laporan; hanya duplikat persis yang diusulkan menjadi gate setelah baseline dibersihkan.*
5. **Terminology check** — memeriksa istilah baku dan larangan kata tertentu. *Status: mekanisme config masuk Fase 1; larangan `konsult`/`consult` dan salinan status internal tetap ditangani validator `CONTENT-013` dan aturan konten yang sudah ada, agar tidak diduplikasi.*
6. **Full-text search** — untuk kerja harian, `rg` sudah cukup. SQLite FTS5 baru diperlukan bila dibuat antarmuka pencarian sendiri. *Status: tidak diimplementasikan; tetap menjadi catatan untuk keperluan di masa depan.*

Validator harus tetap deterministik dan berada di repository. AI boleh membantu menulis atau meninjau konten, tetapi tidak menggantikan aturan yang dijalankan pada `check`, `build`, `test`, dan `audit:*`. Obsidian atau alat sejenis boleh dipakai untuk menjelajah konten secara manual, tetapi repository tetap source of truth.
