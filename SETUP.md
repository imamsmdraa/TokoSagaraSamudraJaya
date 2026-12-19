# Sagara Samudra Jaya

- Isi `src/store.ts` dengan nomor WhatsApp dalam format internasional tanpa tanda `+` (untuk Indonesia awali dengan `62`), alamat, jam operasional, dan URL publik situs. Isi `mapQuery` jika pencarian alamat perlu diganti dengan koordinat yang sudah diverifikasi.
- Ganti contoh produk di `src/products.ts` dan foto ilustrasinya di `public/images/` dengan data serta foto produk asli.
- `pnpm dev:site` menjalankan situs Next.js App Router. `pnpm build:site` mengekspor situs statis beserta halaman produk ke `out/`. Publikasikan direktori tersebut di hosting statis. `pnpm dev` dan `pnpm build` tetap memakai Vite untuk pratinjau Make.
- Katalog bersifat statis. Formulir menyiapkan draf di WhatsApp tanpa menyimpan pesan. Tidak ada backend, pembayaran, checkout, atau keranjang.
