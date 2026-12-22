# Struktur Kode Program — Sagara Samudra Jaya

Dokumentasi ini menjelaskan susunan folder, fungsi setiap file, serta alur kerja build dan deploy pada proyek website katalog **Toko Pertanian Sagara Samudra Jaya**.

---

## Pohon Direktori

```text
Sagara_Samudra_Jaya/
├── .figma/                        # Konfigurasi & script bawaan Figma Make
│   ├── README.md
│   └── make/                      # Script dev, install, deploy, dan site.json
├── public/                        # Aset statis yang dapat diakses langsung dari root (/)
│   ├── favicon.png                # Favicon 64×64 PNG dari logo toko
│   ├── sagara.svg                 # Ikon SVG bawaan lama (opsional)
│   └── images/
│       ├── farm.webp              # Foto utama bagian Hero & Tentang Kami
│       ├── logo.png               # Logo resmi Sagara Samudra Jaya
│       └── product-1.webp .. product-8.webp  # Ilustrasi kemasan produk katalog
├── src/                           # Seluruh kode sumber aplikasi
│   ├── main.tsx                   # Entrypoint React untuk mode Vite
│   ├── App.tsx                    # Komponen utama pengatur halaman, navigasi produk, & WhatsApp
│   ├── index.css                  # Entrypoint Tailwind CSS v4, tema warna, font, dan style dasar
│   ├── products.ts                # Daftar kategori & data lengkap katalog produk (45 produk)
│   ├── store.ts                   # Data profil toko (nama, slogan, WA, alamat, jam) & helper WA
│   ├── vite-env.d.ts              # Deklarasi tipe bawaan Vite
│   ├── app/                       # Entrypoint & routing Next.js App Router (static export)
│   │   ├── layout.tsx             # Layout HTML root & metadata SEO / Open Graph situs
│   │   ├── page.tsx               # Halaman beranda (`/`)
│   │   └── produk/
│   │       └── [slug]/
│   │           └── page.tsx       # Halaman detail statis tiap produk (`/produk/<slug>/`)
│   └── components/                # Komponen UI modular yang dipakai oleh App.tsx
│       ├── ui.ts                  # Konstanta class Tailwind bersama, daftar nav, & helper URL produk
│       ├── Button.tsx             # Komponen tombol reusable (primary, outline, soft, ghost)
│       ├── Brand.tsx              # Komponen logo `Brand`, `WhatsAppIcon`, dan `Photo` (dengan fallback)
│       ├── Header.tsx             # Header sticky, navigasi desktop, dan menu drawer ponsel
│       ├── Hero.tsx               # Section Hero utama + strip 3 keunggulan toko
│       ├── Catalog.tsx            # Katalog produk, kolom pencarian, filter kategori, & kartu produk
│       ├── About.tsx              # Section Tentang Kami + daftar kategori produk
│       ├── FaqSection.tsx         # Section Pertanyaan Umum (FAQ akordeon) & area testimoni
│       ├── ContactSection.tsx     # Informasi alamat/WA/jam, peta Google Maps, & form pesan WA
│       ├── ProductDetail.tsx      # Tampilan detail produk tunggal (`/produk/<slug>/`)
│       ├── Footer.tsx             # Footer dengan logo, tautan jelajahi, kontak toko, & hak cipta
│       ├── ThemeToggle.tsx        # Tombol ikon pengalih mode terang/gelap (Bulan/Matahari)
│       └── WhatsappNoticeDialog.tsx # Modal draf pesan jika nomor WhatsApp belum tersedia
├── index.html                     # Dokumen HTML shell untuk mode Vite
├── package.json                   # Daftar dependensi & script npm/pnpm
├── package-lock.json              # Lockfile dependensi untuk npm
├── pnpm-lock.yaml                 # Lockfile dependensi untuk pnpm (CI/Vercel/Figma Make)
├── next.config.mjs                # Konfigurasi Next.js (`output: 'export'`, trailingSlash)
├── vite.config.ts                 # Konfigurasi Vite, React, Tailwind CSS v4, & plugin Figma Make
├── postcss.config.mjs             # Konfigurasi PostCSS Tailwind v4 untuk Next.js
├── tsconfig.json                  # Konfigurasi TypeScript utama (Vite)
├── tsconfig.next.json             # Konfigurasi TypeScript khusus build Next.js
├── vercel.json                    # Konfigurasi deploy statis Vercel (`next build` → `out/`)
├── .mise.toml                     # Versi toolchain Node.js dan pnpm
├── .gitignore                     # Daftar file/folder yang diabaikan Git
├── README.md                      # Ringkasan repositori & tautan hosting
├── SETUP.md                       # Panduan singkat penyesuaian data toko & build situs
└── strukture.md                   # Dokumentasi struktur proyek ini
```

---

## Fungsi Masing-Masing File

### 1. Data & Logika Bisnis (`src/`)
| File | Fungsi |
| --- | --- |
| `src/store.ts` | Menyimpan profil toko (`name`, `slogan`, `description`, `whatsapp`, `address`, `hours`, `mapQuery`, `siteUrl`) serta helper pembuat tautan `https://wa.me/...` (`whatsappUrl`, `greeting`, `generalMessage`, `productMessage`). **Ubah file ini jika ingin memperbarui kontak, alamat, atau jam operasional toko.** |
| `src/products.ts` | Menyimpan daftar kategori (`categories`), tipe TypeScript `Product`, dan array seluruh produk (`products`). **Ubah file ini untuk menambah, mengedit, atau menghapus produk beserta gambarnya.** |
| `src/App.tsx` | Komponen induk yang merangkai seluruh section halaman, menangani mode halaman beranda vs detail produk (`/produk/<slug>/`), tombol mengambang (kembali ke atas & WhatsApp), serta alur buka tautan WhatsApp. |
| `src/index.css` | Memuat font `Inter`, mengimpor Tailwind CSS v4, mendefinisikan variabel tema (`--color-ink`, `--color-pine`, `--color-line`, animasi `appear`), dan aturan dasar aksesibilitas (`@layer base`). |
| `src/main.tsx` | Titik masuk aplikasi React saat dijalankan dengan Vite (`npm run dev` / `npm run build`). |
| `src/vite-env.d.ts` | Referensi tipe bawaan Vite (`vite/client`). |

### 2. Komponen UI (`src/components/`)
| File | Fungsi |
| --- | --- |
| `src/components/ui.ts` | Berisi daftar tautan navigasi (`navLinks`), kelas styling utilitas yang dipakai ulang (`containerClass`, `kickerClass`, `headingClass`, `inputClass`), dan fungsi pembentuk URL detail produk (`detailUrl`). |
| `src/components/Button.tsx` | Komponen tombol fleksibel berbasis `@radix-ui/react-slot` dengan 4 varian tampilan (`primary`, `outline`, `soft`, `ghost`). |
| `src/components/Brand.tsx` | Menyediakan 3 komponen visual bersama: `Brand` (logo + nama toko untuk header/footer), `WhatsAppIcon` (ikon SVG WhatsApp), dan `Photo` (penampil gambar dengan fallback otomatis jika gambar gagal dimuat). |
| `src/components/Header.tsx` | Bilah navigasi atas yang menempel saat scroll (*sticky*), penanda section aktif, tombol CTA WhatsApp, serta menu responsif untuk layar ponsel. |
| `src/components/Hero.tsx` | Bagian pembuka halaman berisi judul utama, deskripsi toko, tombol aksi ke katalog/kontak, foto pertanian dengan badge logo + slogan, dan 3 poin keunggulan toko. |
| `src/components/Catalog.tsx` | Menampilkan katalog lengkap dengan pencarian real-time berdasarkan nama produk, filter tombol kategori, jumlah hasil, grid kartu produk, serta tampilan kosong + tombol reset jika pencarian tidak ditemukan. |
| `src/components/About.tsx` | Bagian profil singkat toko *Tentang Kami* beserta daftar centang seluruh kategori produk yang tersedia. |
| `src/components/FaqSection.tsx` | Daftar pertanyaan yang sering diajukan (*FAQ*) dalam format akordeon `<details>` dan kotak informasi testimoni pelanggan. |
| `src/components/ContactSection.tsx` | Menampilkan alamat toko, nomor WhatsApp, jam operasional, peta Google Maps tersemat (*embed*), serta formulir kirim pesan yang langsung diteruskan ke WhatsApp. |
| `src/components/ProductDetail.tsx` | Halaman detail untuk satu produk tertentu (foto kemasan, kategori, nama, deskripsi, manfaat, catatan ilustrasi, dan tombol *Pesan via WhatsApp*). |
| `src/components/Footer.tsx` | Bagian bawah halaman berwarna hijau gelap berisi `Brand`, tautan navigasi cepat, alamat & tombol WhatsApp toko, serta informasi hak cipta. |
| `src/components/ThemeToggle.tsx` | Tombol ikon (Bulan/Matahari) di samping tombol "Hubungi via WhatsApp" untuk beralih antara mode terang dan mode gelap (disimpan di `localStorage`). |
| `src/components/WhatsappNoticeDialog.tsx` | Dialog modal cadangan (`<dialog>`) yang menampilkan draf pesan siap salin apabila nomor WhatsApp di `src/store.ts` sedang kosong atau tidak valid. |

### 3. Routing Next.js Static Export (`src/app/`)
| File | Fungsi |
| --- | --- |
| `src/app/layout.tsx` | Kerangka dokumen HTML Next.js (`<html lang="id">`), metadata SEO global, favicon, dan konfigurasi Open Graph saat link dibagikan. |
| `src/app/page.tsx` | Halaman utama (`/`) yang merender komponen `<App />`. |
| `src/app/produk/[slug]/page.tsx` | Rute dinamis yang menghasilkan halaman statis untuk setiap produk lewat `generateStaticParams()` beserta metadata SEO & Open Graph per produk. |

### 4. Konfigurasi Proyek & Deployment (Root)
| File | Fungsi |
| --- | --- |
| `index.html` | HTML utama untuk Vite (berisi tag SEO dasar, favicon `/images/logo.png`, `<div id="root">`, dan loader `/src/main.tsx`). |
| `package.json` | Mendefinisikan dependensi dan perintah script (`dev`, `start`, `build`, `preview`, `dev:site`, `build:site`, `verify`, `format`). |
| `package-lock.json` & `pnpm-lock.yaml` | Mengunci versi pasti dependensi agar instalasi konsisten di lokal (`npm`) maupun server CI/Vercel (`pnpm`). |
| `vite.config.ts` | Mengatur bundler Vite 7, plugin React, Tailwind CSS v4, alias `@`, port server `8443`, serta plugin kompatibilitas Figma Make. |
| `next.config.mjs` | Mengaktifkan static export (`output: 'export'`), URL dengan garis miring akhir (`trailingSlash: true`), dan menunjuk ke `tsconfig.next.json`. |
| `postcss.config.mjs` | Menghubungkan `@tailwindcss/postcss` agar Tailwind CSS v4 diproses saat build Next.js. |
| `tsconfig.json` & `tsconfig.next.json` | Pengaturan compiler TypeScript dan alias path `@/*` → `./src/*` untuk mode Vite dan Next.js. |
| `vercel.json` | Menginstruksikan Vercel menjalankan `next build` dan mempublikasikan hasil static export dari folder `out/` (sehingga tidak mencari `.next/`). |

---

## Ringkasan Perintah Penting

- `npm run dev` atau `npm start` — Menjalankan server development Vite lokal di `http://localhost:8443`.
- `npm run build` — Mem-build proyek Vite ke folder `dist/`.
- `npm run preview` — Meninjau hasil build Vite dari folder `dist/`.
- `npm run dev:site` — Menjalankan mode development Next.js App Router.
- `npm run build:site` — Mengekspor situs statis Next.js lengkap beserta seluruh halaman `/produk/<slug>/` ke folder `out/` (digunakan otomatis oleh Vercel lewat `vercel.json`).
