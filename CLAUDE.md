# LiteGapps Website

Situs statis Hugo untuk https://litegapps.github.io, di-deploy otomatis lewat GitHub Pages (`.github/workflows/hugoo.yml`) setiap push ke `master`.

## Struktur
- `layouts/index.html` — halaman Home.
- `layouts/_default/single.html` dan `layouts/doc/single.html` — membungkus isi halaman dengan card. Pakai `nocard: true` di front matter kalau isi halaman sudah punya card sendiri (contoh: `content/download.html`, `content/doc/litegapps_variant.html`), supaya tidak ada card bertumpuk / border dobel. Versi tanpa card ada di `layouts/partials/page-plain.html`.
- `content/` — isi halaman (download, doc, changelog).
- `data/variants.yaml` — **satu-satunya sumber data varian** (nama, ukuran, ringkasan, deskripsi, daftar paket). Dipakai Home (`layouts/index.html`) dan halaman Variant (shortcode `{{< variants >}}` / `{{< variants-count >}}`). Ubah data varian hanya di file ini.
- UI memakai **BeerCSS 5** (Material 3) dari CDN jsDelivr, dimuat di `layouts/partials/framework.html`. Bootstrap sudah tidak dipakai, jangan tambahkan class Bootstrap (`col-*`, `btn`, `card`, `d-flex`, dll.).
- `assets/scss/` — lapisan style situs di atas BeerCSS: `_tokens.scss` (palet LiteGapps → variabel BeerCSS `--primary`, `--surface-container-low`, dst.; terang di `body.light`, gelap di `body.dark`), `_base.scss` (tipografi, `.readable`, `.icon-tile`, `.pill`), `_components.scss` (navbar, hero, list-tile, download, varian, packages, footer).
- Ikon: Material Symbols bawaan BeerCSS, tulis `<i>download</i>`.
- Tema terang/gelap: `layouts/partials/theme-init.html` (dipanggil paling awal di `<body>`) + `static/js/ui.js`, simpan pilihan di `localStorage.theme` (`light`/`dark`/`auto`).
- Hati-hati bentrok nama class dengan BeerCSS: contoh `.page` milik BeerCSS menyembunyikan elemen, jadi kolom baca memakai `.readable`. BeerCSS juga memberi `border-radius: inherit` ke semua elemen dan `margin-block-start: 1rem` ke blok yang bertumpuk.
- Kartu: pakai `<article class="border">` (satu border, tanpa bayangan).

## Cara kerja
- Jangan menumpuk card/panel (card di dalam card, atau card di dalam panel berlatar), dan jangan gabungkan border dengan bayangan tajam — pemilik repo menganggapnya "double border".
- Cek perubahan UI dengan build Hugo dan screenshot di lebar desktop dan HP (±390px), termasuk mode gelap bila relevan.

## Git (diizinkan pemilik repo)
- Setelah perbaikan selesai, **langsung commit dan push** ke `master` tanpa bertanya.
- `.claude/`, `CLAUDE.md`, dan `AGENTS.md` **selalu ikut di-commit dan di-push**.
- Detail: lihat `.claude/rules/git.md`.
