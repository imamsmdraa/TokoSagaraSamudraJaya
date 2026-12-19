export const categories = ['Pestisida', 'Pupuk', 'Benih', 'Herbisida', 'Fungisida', 'Insektisida', 'Alat Pertanian', 'Nutrisi Tanaman'] as const

export type Product = {
  id: number
  nama: string
  kategori: (typeof categories)[number]
  gambar: string
  deskripsi: string
  slug: string
  manfaat: string
}

const data: Omit<Product, 'id' | 'gambar'>[] = [
  { nama: 'Insektisida Tanaman', kategori: 'Insektisida', slug: 'insektisida-tanaman', deskripsi: 'Pilihan untuk membantu mengendalikan hama serangga pada tanaman budidaya.', manfaat: 'Membantu melindungi tanaman dari hama sasaran yang tercantum pada label produk.' },
  { nama: 'Pupuk Organik Granul', kategori: 'Pupuk', slug: 'pupuk-organik-granul', deskripsi: 'Pupuk berbentuk granul untuk mendukung kesuburan tanah dan pertumbuhan tanaman.', manfaat: 'Menambah bahan organik ke tanah dan melengkapi pemupukan rutin.' },
  { nama: 'Nutrisi Daun Cair', kategori: 'Nutrisi Tanaman', slug: 'nutrisi-daun-cair', deskripsi: 'Nutrisi pelengkap untuk membantu memenuhi kebutuhan unsur hara tanaman.', manfaat: 'Melengkapi suplai unsur hara sesuai kebutuhan tanaman dan petunjuk pada kemasan.' },
  { nama: 'Benih Jagung Hibrida', kategori: 'Benih', slug: 'benih-jagung-hibrida', deskripsi: 'Benih jagung untuk kebutuhan budidaya petani dan pekebun.', manfaat: 'Menjadi pilihan benih untuk rencana penanaman jagung. Tanyakan varietas yang sesuai dengan kondisi lahan Anda.' },
  { nama: 'Herbisida Pengendali Gulma', kategori: 'Herbisida', slug: 'herbisida-pengendali-gulma', deskripsi: 'Produk perawatan lahan untuk membantu mengendalikan gulma sasaran.', manfaat: 'Membantu mengelola persaingan gulma pada area yang sesuai dengan label.' },
  { nama: 'Fungisida Tanaman', kategori: 'Fungisida', slug: 'fungisida-tanaman', deskripsi: 'Pilihan perlindungan tanaman dari penyakit akibat jamur sasaran.', manfaat: 'Mendukung pengelolaan penyakit tanaman sesuai sasaran yang tertera pada kemasan.' },
  { nama: 'Sprayer Pompa Manual', kategori: 'Alat Pertanian', slug: 'sprayer-pompa-manual', deskripsi: 'Alat penyemprot berpompa tangan untuk perawatan tanaman di kebun.', manfaat: 'Membantu mengatur arah semprotan dan tidak memerlukan sambungan listrik.' },
  { nama: 'Pestisida Nabati', kategori: 'Pestisida', slug: 'pestisida-nabati', deskripsi: 'Pilihan berbahan nabati untuk mendukung perawatan tanaman.', manfaat: 'Melengkapi pilihan pengendalian hama sesuai petunjuk produk.' },
]

export const products: Product[] = data.map((item, i) => ({
  ...item, id: i + 1, gambar: `/images/product-${i + 1}.webp`,
}))
