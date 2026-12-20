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

const data: Omit<Product, 'id'>[] = [
  // Insektisida
  {
    nama: 'Insektisida Tanaman',
    kategori: 'Insektisida',
    slug: 'insektisida-tanaman',
    gambar: '/images/product-1.webp',
    deskripsi: 'Pilihan untuk membantu mengendalikan hama serangga pada tanaman budidaya.',
    manfaat: 'Membantu melindungi tanaman dari hama sasaran yang tercantum pada label produk.',
  },
  {
    nama: 'Insektisida Sistemik Pengendali Wereng',
    kategori: 'Insektisida',
    slug: 'insektisida-sistemik-wereng',
    gambar: '/images/product-1.webp',
    deskripsi: 'Insektisida sistemik untuk membantu mengendalikan hama wereng, kutu daun, dan thrips pada padi, cabai, serta palawija.',
    manfaat: 'Diserap oleh jaringan tanaman sehingga membantu melindungi tunas dan daun dari hama penghisap sesuai anjuran kemasan.',
  },
  {
    nama: 'Insektisida Kontak & Lambung Anti Ulat',
    kategori: 'Insektisida',
    slug: 'insektisida-anti-ulat',
    gambar: '/images/product-1.webp',
    deskripsi: 'Insektisida spektrum luas untuk membantu mengendalikan ulat grayak, ulat buah, dan ulat daun pada tanaman.',
    manfaat: 'Bekerja secara kontak dan racun lambung untuk menekan serangan ulat pemakan daun dan buah sesuai dosis label.',
  },
  {
    nama: 'Insektisida Pengendali Penggerek Batang',
    kategori: 'Insektisida',
    slug: 'insektisida-penggerek-batang',
    gambar: '/images/product-1.webp',
    deskripsi: 'Pilihan pengendali hama penggerek batang (sundep/beluk) pada budidaya padi dan jagung.',
    manfaat: 'Membantu menjaga batang dan malai tanaman tetap sehat sejak fase vegetatif hingga pengisian bulir.',
  },
  {
    nama: 'Insektisida Lalat Buah & Kutu Kebul',
    kategori: 'Insektisida',
    slug: 'insektisida-lalat-buah-kutu-kebul',
    gambar: '/images/product-8.webp',
    deskripsi: 'Membantu mengendalikan serangan lalat buah, kutu kebul, dan serangga vektor virus pada hortikultura.',
    manfaat: 'Melindungi buah cabai, tomat, dan sayuran agar tidak mudah rontok atau busuk akibat tusukan hama.',
  },
  {
    nama: 'Insektisida Granul Tabur Tanah',
    kategori: 'Insektisida',
    slug: 'insektisida-granul-tabur',
    gambar: '/images/product-6.webp',
    deskripsi: 'Insektisida berbentuk butiran yang ditaburkan di sekitar perakaran atau pucuk tanaman.',
    manfaat: 'Praktis diaplikasikan tanpa penyemprotan untuk membantu mengendalikan hama tanah dan penggerek awal tanam.',
  },

  // Pupuk
  {
    nama: 'Pupuk Organik Granul',
    kategori: 'Pupuk',
    slug: 'pupuk-organik-granul',
    gambar: '/images/product-2.webp',
    deskripsi: 'Pupuk berbentuk granul untuk mendukung kesuburan tanah dan pertumbuhan tanaman.',
    manfaat: 'Menambah bahan organik ke tanah dan melengkapi pemupukan rutin.',
  },
  {
    nama: 'Pupuk NPK 16-16-16',
    kategori: 'Pupuk',
    slug: 'pupuk-npk-16-16-16',
    gambar: '/images/product-2.webp',
    deskripsi: 'Pupuk majemuk dengan kandungan nitrogen, fosfor, dan kalium seimbang untuk berbagai jenis tanaman.',
    manfaat: 'Mendukung pertumbuhan akar, batang, daun, hingga pembungaan secara merata pada tanaman pangan dan hortikultura.',
  },
  {
    nama: 'Pupuk Urea (Nitrogen 46%)',
    kategori: 'Pupuk',
    slug: 'pupuk-urea-nitrogen',
    gambar: '/images/product-2.webp',
    deskripsi: 'Pupuk tunggal sumber nitrogen tinggi untuk fase pertumbuhan vegetatif padi, jagung, dan sayuran.',
    manfaat: 'Membantu mempercepat pertumbuhan daun hijau, tunas baru, dan jumlah anakan produktif.',
  },
  {
    nama: 'Pupuk SP-36 / Fosfat',
    kategori: 'Pupuk',
    slug: 'pupuk-sp-36-fosfat',
    gambar: '/images/product-6.webp',
    deskripsi: 'Pupuk sumber unsur hara fosfor untuk pemupukan dasar maupun susulan tanaman budidaya.',
    manfaat: 'Merangsang perkembangan perakaran yang kuat, memperkokoh batang, serta mendukung pembentukan bunga dan biji.',
  },
  {
    nama: 'Pupuk KCl (Kalium Klorida)',
    kategori: 'Pupuk',
    slug: 'pupuk-kcl-kalium',
    gambar: '/images/product-6.webp',
    deskripsi: 'Pupuk sumber kalium tinggi untuk fase generatif dan pengisian buah, umbi, maupun bulir.',
    manfaat: 'Membantu meningkatkan bobot, ukuran, kualitas hasil panen, serta daya tahan tanaman terhadap kerebahan.',
  },
  {
    nama: 'Pupuk ZA (Amonium Sulfat)',
    kategori: 'Pupuk',
    slug: 'pupuk-za-amonium-sulfat',
    gambar: '/images/product-2.webp',
    deskripsi: 'Pupuk sumber nitrogen dan belerang (sulfur) yang cocok untuk bawang merah, tebu, padi, dan hortikultura.',
    manfaat: 'Membantu menghijaukan daun sekaligus meningkatkan kualitas aroma, warna, dan ketahanan tanaman.',
  },
  {
    nama: 'Pupuk NPK Grower & Pembesar Buah',
    kategori: 'Pupuk',
    slug: 'pupuk-npk-grower-buah',
    gambar: '/images/product-6.webp',
    deskripsi: 'Pupuk majemuk berkadar kalium tinggi untuk fase pembungaan hingga pematangan hasil panen.',
    manfaat: 'Mendukung pengisian bulir padi, tongkol jagung, umbi bawang, serta pembesaran buah cabai dan tomat.',
  },
  {
    nama: 'Pupuk Dolomit (Kapur Pertanian)',
    kategori: 'Pupuk',
    slug: 'pupuk-dolomit-kapur-pertanian',
    gambar: '/images/product-2.webp',
    deskripsi: 'Pembenah tanah kaya kalsium dan magnesium untuk persiapan lahan sebelum tanam.',
    manfaat: 'Membantu menetralkan keasaman (pH) tanah sehingga penyerapan unsur hara pupuk menjadi lebih optimal.',
  },

  // Nutrisi Tanaman
  {
    nama: 'Nutrisi Daun Cair',
    kategori: 'Nutrisi Tanaman',
    slug: 'nutrisi-daun-cair',
    gambar: '/images/product-3.webp',
    deskripsi: 'Nutrisi pelengkap untuk membantu memenuhi kebutuhan unsur hara tanaman.',
    manfaat: 'Melengkapi suplai unsur hara sesuai kebutuhan tanaman dan petunjuk pada kemasan.',
  },
  {
    nama: 'Pupuk Organik Cair (POC)',
    kategori: 'Nutrisi Tanaman',
    slug: 'pupuk-organik-cair',
    gambar: '/images/product-3.webp',
    deskripsi: 'Pupuk cair berbahan organik yang mudah diserap melalui daun maupun kocor pada perakaran.',
    manfaat: 'Membantu menyuburkan tanah, merangsang pertumbuhan tunas, dan memulihkan tanaman yang stres cuaca.',
  },
  {
    nama: 'ZPT (Zat Pengatur Tumbuh)',
    kategori: 'Nutrisi Tanaman',
    slug: 'zpt-zat-pengatur-tumbuh',
    gambar: '/images/product-8.webp',
    deskripsi: 'Zat pengatur tumbuh untuk membantu memacu perakaran, pembungaan, dan pembentukan buah.',
    manfaat: 'Membantu mengurangi kerontokan bunga dan buah serta mendukung pertumbuhan tanaman lebih seragam.',
  },
  {
    nama: 'Pupuk Mikro & Kalsium Boron',
    kategori: 'Nutrisi Tanaman',
    slug: 'pupuk-mikro-kalsium-boron',
    gambar: '/images/product-2.webp',
    deskripsi: 'Nutrisi kalsium, boron, dan unsur hara mikro pelengkap untuk tanaman buah dan sayuran.',
    manfaat: 'Membantu mencegah busuk ujung buah, buah pecah, daun keriting akibat kekurangan hara, serta memperkuat jaringan tanaman.',
  },

  // Herbisida
  {
    nama: 'Herbisida Pengendali Gulma',
    kategori: 'Herbisida',
    slug: 'herbisida-pengendali-gulma',
    gambar: '/images/product-5.webp',
    deskripsi: 'Produk perawatan lahan untuk membantu mengendalikan gulma sasaran.',
    manfaat: 'Membantu mengelola persaingan gulma pada area yang sesuai dengan label.',
  },
  {
    nama: 'Herbisida Sistemik Pembasmi Akar',
    kategori: 'Herbisida',
    slug: 'herbisida-sistemik-gulma',
    gambar: '/images/product-5.webp',
    deskripsi: 'Herbisida purna tumbuh sistemik untuk membantu mengendalikan alang-alang dan gulma membandel.',
    manfaat: 'Ditranslokasikan hingga ke jaringan akar gulma sehingga pertumbuhan gulma baru lebih terkendali.',
  },
  {
    nama: 'Herbisida Kontak Cepat',
    kategori: 'Herbisida',
    slug: 'herbisida-kontak-cepat',
    gambar: '/images/product-5.webp',
    deskripsi: 'Herbisida kontak non-selektif untuk membantu mengeringkan gulma permukaan dengan cepat.',
    manfaat: 'Membantu mempercepat pembersihan lahan sebelum pengolahan tanah atau penanaman.',
  },
  {
    nama: 'Herbisida Selektif Padi',
    kategori: 'Herbisida',
    slug: 'herbisida-selektif-padi',
    gambar: '/images/product-5.webp',
    deskripsi: 'Herbisida khusus lahan sawah untuk membantu mengendalikan gulma berdaun lebar, teki, dan rumputan.',
    manfaat: 'Membantu menjaga petakan sawah tetap bersih dari gulma tanpa mengganggu tanaman padi bila dipakai sesuai dosis.',
  },
  {
    nama: 'Herbisida Selektif Jagung',
    kategori: 'Herbisida',
    slug: 'herbisida-selektif-jagung',
    gambar: '/images/product-5.webp',
    deskripsi: 'Herbisida khusus pertanaman jagung untuk membantu mengatasi gulma di sela barisan tanaman.',
    manfaat: 'Mengurangi persaingan unsur hara antara gulma dan tanaman jagung pada masa pertumbuhan awal.',
  },

  // Fungisida
  {
    nama: 'Fungisida Tanaman',
    kategori: 'Fungisida',
    slug: 'fungisida-tanaman',
    gambar: '/images/product-6.webp',
    deskripsi: 'Pilihan perlindungan tanaman dari penyakit akibat jamur sasaran.',
    manfaat: 'Mendukung pengelolaan penyakit tanaman sesuai sasaran yang tertera pada kemasan.',
  },
  {
    nama: 'Fungisida Sistemik Anti Blast & Hawar',
    kategori: 'Fungisida',
    slug: 'fungisida-sistemik-blast-hawar',
    gambar: '/images/product-6.webp',
    deskripsi: 'Fungisida sistemik untuk membantu mengatasi penyakit blast, bercak daun, dan hawar pelepah pada padi maupun jagung.',
    manfaat: 'Melindungi jaringan tanaman dari dalam untuk menekan penyebaran jamur terutama saat musim hujan.',
  },
  {
    nama: 'Fungisida Kontak Protektif (Mankozeb)',
    kategori: 'Fungisida',
    slug: 'fungisida-kontak-protektif',
    gambar: '/images/product-6.webp',
    deskripsi: 'Fungisida kontak berbentuk tepung yang melindungi permukaan daun dan buah dari infeksi jamur.',
    manfaat: 'Membantu mencegah busuk daun, embun tepung, dan bercak daun pada cabai, tomat, bawang merah, dan kentang.',
  },
  {
    nama: 'Fungisida Anti Busuk Akar & Layu',
    kategori: 'Fungisida',
    slug: 'fungisida-busuk-akar-layu',
    gambar: '/images/product-1.webp',
    deskripsi: 'Pilihan fungisida untuk membantu mengendalikan jamur tular tanah penyebab busuk akar dan rebah semai.',
    manfaat: 'Membantu menjaga perakaran dan pangkal batang tetap sehat saat kelembapan lahan tinggi.',
  },
  {
    nama: 'Fungisida Khusus Patek / Antraknosa',
    kategori: 'Fungisida',
    slug: 'fungisida-antraknosa-patek',
    gambar: '/images/product-6.webp',
    deskripsi: 'Fungisida untuk membantu mengendalikan penyakit patek (antraknosa) dan bercak ungu pada hortikultura.',
    manfaat: 'Membantu melindungi buah cabai dan daun bawang merah agar hasil panen tetap mulus dan terjaga.',
  },

  // Pestisida & Penunjang Semprot
  {
    nama: 'Pestisida Nabati',
    kategori: 'Pestisida',
    slug: 'pestisida-nabati',
    gambar: '/images/product-8.webp',
    deskripsi: 'Pilihan berbahan nabati untuk mendukung perawatan tanaman.',
    manfaat: 'Melengkapi pilihan pengendalian hama sesuai petunjuk produk.',
  },
  {
    nama: 'Bakterisida Hawar & Layu Bakteri',
    kategori: 'Pestisida',
    slug: 'bakterisida-hawar-layu-bakteri',
    gambar: '/images/product-8.webp',
    deskripsi: 'Obat pertanian untuk membantu mengendalikan penyakit akibat bakteri seperti kresek padi dan layu bakteri.',
    manfaat: 'Membantu menekan infeksi bakteri pada daun, batang, dan perakaran terutama di musim penghujan.',
  },
  {
    nama: 'Akarisida Pengendali Tungau',
    kategori: 'Pestisida',
    slug: 'akarisida-pengendali-tungau',
    gambar: '/images/product-8.webp',
    deskripsi: 'Pestisida khusus untuk membantu mengendalikan hama tungau penyebab daun keriting dan kusam.',
    manfaat: 'Membantu memulihkan pertumbuhan pucuk daun cabai, jeruk, dan tanaman sayur dari serangan tungau.',
  },
  {
    nama: 'Moluskisida Pengendali Keong Mas',
    kategori: 'Pestisida',
    slug: 'moluskisida-keong-mas',
    gambar: '/images/product-6.webp',
    deskripsi: 'Obat pengendali hama keong mas dan siput pada lahan sawah maupun kebun.',
    manfaat: 'Membantu melindungi bibit padi muda dari kerusakan batang akibat serangan keong mas di awal tanam.',
  },
  {
    nama: 'Perekat & Perata Pestisida',
    kategori: 'Pestisida',
    slug: 'perekat-perata-pestisida',
    gambar: '/images/product-3.webp',
    deskripsi: 'Bahan pembantu semprot (adjuvan) untuk dicampurkan bersama pestisida, fungisida, maupun pupuk daun.',
    manfaat: 'Membantu larutan semprot menempel lebih merata pada permukaan daun berlilin dan tidak mudah tercuci air hujan.',
  },

  // Benih & Alat Pertanian
  {
    nama: 'Benih Jagung Hibrida',
    kategori: 'Benih',
    slug: 'benih-jagung-hibrida',
    gambar: '/images/product-4.webp',
    deskripsi: 'Benih jagung untuk kebutuhan budidaya petani dan pekebun.',
    manfaat: 'Menjadi pilihan benih untuk rencana penanaman jagung. Tanyakan varietas yang sesuai dengan kondisi lahan Anda.',
  },
  {
    nama: 'Sprayer Pompa Manual',
    kategori: 'Alat Pertanian',
    slug: 'sprayer-pompa-manual',
    gambar: '/images/product-7.webp',
    deskripsi: 'Alat penyemprot berpompa tangan untuk perawatan tanaman di kebun.',
    manfaat: 'Membantu mengatur arah semprotan dan tidak memerlukan sambungan listrik.',
  },
]

export const products: Product[] = data.map((item, i) => ({
  ...item, id: i + 1,
}))
