export const categories = [
  'Pestisida',
  'Pupuk',
  'Benih',
  'Herbisida',
  'Fungisida',
  'Insektisida',
  'Alat Pertanian',
  'Nutrisi Tanaman',
] as const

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
  // Pupuk (Umum, NPK, KCl, & Khusus Bawang Merah)
  {
    nama: 'Pupuk NPK 16-16-16',
    kategori: 'Pupuk',
    slug: 'pupuk-npk-16-16-16',
    gambar: '/images/product-2.webp',
    deskripsi:
      'Pupuk majemuk dengan kandungan nitrogen, fosfor, dan kalium seimbang untuk bawang merah, padi, jagung, dan hortikultura.',
    manfaat:
      'Mendukung pertumbuhan akar, batang, daun, hingga pembentukan umbi dan buah secara merata.',
  },
  {
    nama: 'Pupuk NPK Phonska 15-15-15',
    kategori: 'Pupuk',
    slug: 'pupuk-npk-phonska-15-15-15',
    gambar: '/images/product-2.webp',
    deskripsi:
      'Pupuk majemuk NPK dilengkapi sulfur (S) untuk pemupukan dasar maupun susulan pada bawang merah, padi, dan palawija.',
    manfaat:
      'Menyediakan unsur hara makro lengkap agar tanaman tumbuh seragam, daun hijau segar, dan hasil panen meningkat.',
  },
  {
    nama: 'Pupuk KCl (Kalium Klorida)',
    kategori: 'Pupuk',
    slug: 'pupuk-kcl-kalium',
    gambar: '/images/product-6.webp',
    deskripsi:
      'Pupuk sumber kalium tinggi (K2O 60%) untuk fase generatif, pengisian buah, bulir, dan pembesaran umbi.',
    manfaat:
      'Membantu meningkatkan bobot, ukuran, kualitas hasil panen, serta daya tahan tanaman terhadap kerebahan dan kekeringan.',
  },
  {
    nama: 'Pupuk ZK (Kalium Sulfat / Khusus Bawang)',
    kategori: 'Pupuk',
    slug: 'pupuk-zk-kalium-sulfat',
    gambar: '/images/product-6.webp',
    deskripsi:
      'Pupuk kalium bebas klor dan kaya sulfur (K2SO4) yang sangat cocok untuk budidaya bawang merah dan hortikultura.',
    manfaat:
      'Membantu memperbesar umbi bawang merah, membuat warna umbi merah cerah, bobot padat, dan aroma lebih tajam.',
  },
  {
    nama: 'Pupuk KNO3 Merah (Vegetatif Bawang)',
    kategori: 'Pupuk',
    slug: 'pupuk-kno3-merah',
    gambar: '/images/product-6.webp',
    deskripsi:
      'Pupuk kalium nitrat cepat serap untuk fase pertumbuhan awal bawang merah, cabai, dan tanaman sayuran.',
    manfaat:
      'Memacu pertumbuhan daun dan jumlah anakan bawang merah tanpa membuat tanah menjadi asam.',
  },
  {
    nama: 'Pupuk KNO3 Putih (Pembesar Umbi Bawang)',
    kategori: 'Pupuk',
    slug: 'pupuk-kno3-putih',
    gambar: '/images/product-2.webp',
    deskripsi:
      'Pupuk kalium nitrat berkadar kalium tinggi untuk fase generatif dan pengisian umbi bawang merah.',
    manfaat:
      'Memaksimalkan pembesaran umbi, meningkatkan bobot kering panen, serta memperbaiki daya simpan bawang merah.',
  },
  {
    nama: 'Pupuk MKP (Mono Kalium Fosfat)',
    kategori: 'Pupuk',
    slug: 'pupuk-mkp-mono-kalium-fosfat',
    gambar: '/images/product-2.webp',
    deskripsi:
      'Pupuk larut air berkadar fosfat dan kalium tinggi yang dapat diaplikasikan secara kocor maupun semprot daun.',
    manfaat:
      'Merangsang perkembangan akar, memperbanyak siung, serta mempercepat pembesaran umbi bawang merah dan buah.',
  },
  {
    nama: 'Pupuk Kalsium Nitrat + Boron (CNG)',
    kategori: 'Pupuk',
    slug: 'pupuk-kalsium-nitrat-boron',
    gambar: '/images/product-2.webp',
    deskripsi:
      'Pupuk kalsium larut air yang diperkaya unsur boron untuk memperkuat jaringan batang, daun, dan umbi bawang merah.',
    manfaat:
      'Membantu mencegah ujung daun bawang menguning, busuk umbi, serta meningkatkan ketahanan terhadap layu dan moler.',
  },
  {
    nama: 'Pupuk Urea (Nitrogen 46%)',
    kategori: 'Pupuk',
    slug: 'pupuk-urea-nitrogen',
    gambar: '/images/product-2.webp',
    deskripsi:
      'Pupuk tunggal sumber nitrogen tinggi untuk fase pertumbuhan vegetatif padi, jagung, dan sayuran.',
    manfaat:
      'Membantu mempercepat pertumbuhan daun hijau, tunas baru, dan jumlah anakan produktif.',
  },
  {
    nama: 'Pupuk ZA (Amonium Sulfat)',
    kategori: 'Pupuk',
    slug: 'pupuk-za-amonium-sulfat',
    gambar: '/images/product-2.webp',
    deskripsi:
      'Pupuk sumber nitrogen dan belerang (sulfur) yang menjadi andalan petani bawang merah, tebu, padi, dan hortikultura.',
    manfaat:
      'Membantu menghijaukan daun bawang sekaligus meningkatkan aroma, warna umbi, dan ketahanan tanaman.',
  },
  {
    nama: 'Pupuk SP-36 / Fosfat',
    kategori: 'Pupuk',
    slug: 'pupuk-sp-36-fosfat',
    gambar: '/images/product-6.webp',
    deskripsi:
      'Pupuk sumber unsur hara fosfor untuk pemupukan dasar bedengan bawang merah maupun tanaman budidaya lainnya.',
    manfaat:
      'Merangsang perkembangan perakaran yang kuat, memperkokoh batang, serta mendukung pembentukan umbi dan biji.',
  },
  {
    nama: 'Pupuk TSP (Triple Super Phosphate)',
    kategori: 'Pupuk',
    slug: 'pupuk-tsp-fosfat',
    gambar: '/images/product-6.webp',
    deskripsi:
      'Pupuk dasar berkadar fosfat tinggi untuk mempercepat pembentukan akar dan anakan bawang merah sejak awal tanam.',
    manfaat:
      'Membantu tanaman cepat beradaptasi setelah tanam dan mendukung pembentukan siung umbi yang lebih banyak.',
  },
  {
    nama: 'Pupuk NPK Grower & Pembesar Buah',
    kategori: 'Pupuk',
    slug: 'pupuk-npk-grower-buah',
    gambar: '/images/product-6.webp',
    deskripsi:
      'Pupuk majemuk berkadar kalium tinggi untuk fase pembungaan, pembentukan umbi, hingga pematangan hasil panen.',
    manfaat:
      'Mendukung pengisian umbi bawang merah, bulir padi, tongkol jagung, serta pembesaran buah cabai dan tomat.',
  },
  {
    nama: 'Pupuk Khusus Pembesar Umbi Bawang Merah',
    kategori: 'Pupuk',
    slug: 'pupuk-pembesar-umbi-bawang',
    gambar: '/images/product-3.webp',
    deskripsi:
      'Pupuk pelengkap khusus fase generatif bawang merah yang kaya kalium, fosfat, dan unsur mikro esensial.',
    manfaat:
      'Membantu mendorong pembesaran umbi lebih seragam, padat, kulit mengilap, dan tidak mudah menyusut.',
  },
  {
    nama: 'Pupuk Magnesium Sulfat (MgSO4)',
    kategori: 'Pupuk',
    slug: 'pupuk-magnesium-sulfat',
    gambar: '/images/product-2.webp',
    deskripsi:
      'Pupuk sumber magnesium dan sulfur yang mudah larut untuk pemupukan susulan bawang merah dan hortikultura.',
    manfaat:
      'Meningkatkan pembentukan klorofil agar daun bawang lebih hijau pekat, tegak, dan proses pengisian umbi optimal.',
  },
  {
    nama: 'Pupuk Organik Granul',
    kategori: 'Pupuk',
    slug: 'pupuk-organik-granul',
    gambar: '/images/product-2.webp',
    deskripsi: 'Pupuk berbentuk granul untuk mendukung kesuburan tanah dan pertumbuhan tanaman.',
    manfaat: 'Menambah bahan organik ke tanah, menggemburkan bedengan, dan melengkapi pemupukan rutin.',
  },
  {
    nama: 'Pupuk Dolomit (Kapur Pertanian)',
    kategori: 'Pupuk',
    slug: 'pupuk-dolomit-kapur-pertanian',
    gambar: '/images/product-2.webp',
    deskripsi: 'Pembenah tanah kaya kalsium dan magnesium untuk persiapan lahan sebelum tanam.',
    manfaat:
      'Membantu menetralkan keasaman (pH) tanah bedengan bawang merah sehingga penyerapan NPK dan KCl lebih maksimal.',
  },
  {
    nama: 'Pupuk Asam Humat (Pembenah Tanah)',
    kategori: 'Pupuk',
    slug: 'pupuk-asam-humat',
    gambar: '/images/product-6.webp',
    deskripsi:
      'Pembenah tanah berbahan organik pekat untuk meningkatkan kesuburan fisik dan biologi lahan pertanian.',
    manfaat:
      'Menggemburkan tanah liat atau padat pada lahan bawang merah serta membantu akar menyerap pupuk kimia lebih efisien.',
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
    deskripsi:
      'Pupuk cair berbahan organik yang mudah diserap melalui daun maupun kocor pada perakaran.',
    manfaat:
      'Membantu menyuburkan tanah, merangsang pertumbuhan tunas, dan memulihkan tanaman yang stres cuaca.',
  },
  {
    nama: 'ZPT (Zat Pengatur Tumbuh)',
    kategori: 'Nutrisi Tanaman',
    slug: 'zpt-zat-pengatur-tumbuh',
    gambar: '/images/product-8.webp',
    deskripsi:
      'Zat pengatur tumbuh untuk membantu memacu perakaran, anakan bawang merah, pembungaan, dan pembentukan buah.',
    manfaat:
      'Membantu mengurangi kerontokan bunga dan buah serta mendukung pertumbuhan tanaman lebih seragam.',
  },
  {
    nama: 'Pupuk Mikro & Kalsium Boron',
    kategori: 'Nutrisi Tanaman',
    slug: 'pupuk-mikro-kalsium-boron',
    gambar: '/images/product-2.webp',
    deskripsi:
      'Nutrisi kalsium, boron, dan unsur hara mikro pelengkap untuk bawang merah, tanaman buah, dan sayuran.',
    manfaat:
      'Membantu mencegah busuk ujung buah, umbi pecah, daun keriting akibat kekurangan hara, serta memperkuat jaringan tanaman.',
  },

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
    deskripsi:
      'Insektisida sistemik untuk membantu mengendalikan hama wereng, kutu daun, dan thrips pada padi, bawang merah, cabai, serta palawija.',
    manfaat:
      'Diserap oleh jaringan tanaman sehingga membantu melindungi tunas dan daun dari hama penghisap sesuai anjuran kemasan.',
  },
  {
    nama: 'Insektisida Kontak & Lambung Anti Ulat',
    kategori: 'Insektisida',
    slug: 'insektisida-anti-ulat',
    gambar: '/images/product-1.webp',
    deskripsi:
      'Insektisida spektrum luas untuk membantu mengendalikan ulat grayak bawang merah, ulat buah, dan ulat daun.',
    manfaat:
      'Bekerja secara kontak dan racun lambung untuk menekan serangan ulat pemakan daun dan buah sesuai dosis label.',
  },
  {
    nama: 'Insektisida Pengendali Penggerek Batang',
    kategori: 'Insektisida',
    slug: 'insektisida-penggerek-batang',
    gambar: '/images/product-1.webp',
    deskripsi:
      'Pilihan pengendali hama penggerek batang (sundep/beluk) pada budidaya padi dan jagung.',
    manfaat:
      'Membantu menjaga batang dan malai tanaman tetap sehat sejak fase vegetatif hingga pengisian bulir.',
  },
  {
    nama: 'Insektisida Lalat Buah & Kutu Kebul',
    kategori: 'Insektisida',
    slug: 'insektisida-lalat-buah-kutu-kebul',
    gambar: '/images/product-8.webp',
    deskripsi:
      'Membantu mengendalikan serangan lalat buah, kutu kebul, dan serangga vektor virus pada hortikultura.',
    manfaat:
      'Melindungi buah cabai, tomat, dan sayuran agar tidak mudah rontok atau busuk akibat tusukan hama.',
  },
  {
    nama: 'Insektisida Granul Tabur Tanah',
    kategori: 'Insektisida',
    slug: 'insektisida-granul-tabur',
    gambar: '/images/product-6.webp',
    deskripsi:
      'Insektisida berbentuk butiran yang ditaburkan di sekitar perakaran atau pucuk tanaman.',
    manfaat:
      'Praktis diaplikasikan tanpa penyemprotan untuk membantu mengendalikan hama tanah dan penggerek awal tanam.',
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
    deskripsi:
      'Fungisida sistemik untuk membantu mengatasi penyakit blast, bercak daun, dan hawar pelepah pada padi maupun jagung.',
    manfaat:
      'Melindungi jaringan tanaman dari dalam untuk menekan penyebaran jamur terutama saat musim hujan.',
  },
  {
    nama: 'Fungisida Kontak Protektif (Mankozeb)',
    kategori: 'Fungisida',
    slug: 'fungisida-kontak-protektif',
    gambar: '/images/product-6.webp',
    deskripsi:
      'Fungisida kontak berbentuk tepung yang melindungi permukaan daun dan buah dari infeksi jamur.',
    manfaat:
      'Membantu mencegah busuk daun, trotol, embun tepung, dan bercak daun pada bawang merah, cabai, tomat, dan kentang.',
  },
  {
    nama: 'Fungisida Anti Busuk Akar & Layu',
    kategori: 'Fungisida',
    slug: 'fungisida-busuk-akar-layu',
    gambar: '/images/product-1.webp',
    deskripsi:
      'Pilihan fungisida untuk membantu mengendalikan jamur tular tanah penyebab moler bawang merah, busuk akar, dan rebah semai.',
    manfaat:
      'Membantu menjaga perakaran dan pangkal batang tetap sehat saat kelembapan lahan tinggi.',
  },
  {
    nama: 'Fungisida Khusus Patek / Antraknosa',
    kategori: 'Fungisida',
    slug: 'fungisida-antraknosa-patek',
    gambar: '/images/product-6.webp',
    deskripsi:
      'Fungisida untuk membantu mengendalikan penyakit patek (antraknosa) dan bercak ungu (trotol) pada hortikultura.',
    manfaat:
      'Membantu melindungi buah cabai dan daun bawang merah agar hasil panen tetap mulus dan terjaga.',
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
    deskripsi:
      'Herbisida purna tumbuh sistemik untuk membantu mengendalikan alang-alang dan gulma membandel.',
    manfaat:
      'Ditranslokasikan hingga ke jaringan akar gulma sehingga pertumbuhan gulma baru lebih terkendali.',
  },
  {
    nama: 'Herbisida Kontak Cepat',
    kategori: 'Herbisida',
    slug: 'herbisida-kontak-cepat',
    gambar: '/images/product-5.webp',
    deskripsi:
      'Herbisida kontak non-selektif untuk membantu mengeringkan gulma permukaan dengan cepat.',
    manfaat: 'Membantu mempercepat pembersihan lahan sebelum pengolahan tanah atau penanaman.',
  },
  {
    nama: 'Herbisida Selektif Padi',
    kategori: 'Herbisida',
    slug: 'herbisida-selektif-padi',
    gambar: '/images/product-5.webp',
    deskripsi:
      'Herbisida khusus lahan sawah untuk membantu mengendalikan gulma berdaun lebar, teki, dan rumputan.',
    manfaat:
      'Membantu menjaga petakan sawah tetap bersih dari gulma tanpa mengganggu tanaman padi bila dipakai sesuai dosis.',
  },
  {
    nama: 'Herbisida Selektif Jagung',
    kategori: 'Herbisida',
    slug: 'herbisida-selektif-jagung',
    gambar: '/images/product-5.webp',
    deskripsi:
      'Herbisida khusus pertanaman jagung untuk membantu mengatasi gulma di sela barisan tanaman.',
    manfaat:
      'Mengurangi persaingan unsur hara antara gulma dan tanaman jagung pada masa pertumbuhan awal.',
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
    deskripsi:
      'Obat pertanian untuk membantu mengendalikan penyakit akibat bakteri seperti kresek padi dan layu bakteri.',
    manfaat:
      'Membantu menekan infeksi bakteri pada daun, batang, dan perakaran terutama di musim penghujan.',
  },
  {
    nama: 'Akarisida Pengendali Tungau',
    kategori: 'Pestisida',
    slug: 'akarisida-pengendali-tungau',
    gambar: '/images/product-8.webp',
    deskripsi:
      'Pestisida khusus untuk membantu mengendalikan hama tungau penyebab daun keriting dan kusam.',
    manfaat:
      'Membantu memulihkan pertumbuhan pucuk daun cabai, jeruk, dan tanaman sayur dari serangan tungau.',
  },
  {
    nama: 'Moluskisida Pengendali Keong Mas',
    kategori: 'Pestisida',
    slug: 'moluskisida-keong-mas',
    gambar: '/images/product-6.webp',
    deskripsi: 'Obat pengendali hama keong mas dan siput pada lahan sawah maupun kebun.',
    manfaat:
      'Membantu melindungi bibit padi muda dari kerusakan batang akibat serangan keong mas di awal tanam.',
  },
  {
    nama: 'Perekat & Perata Pestisida',
    kategori: 'Pestisida',
    slug: 'perekat-perata-pestisida',
    gambar: '/images/product-3.webp',
    deskripsi:
      'Bahan pembantu semprot (adjuvan) untuk dicampurkan bersama pestisida, fungisida, maupun pupuk daun bawang merah.',
    manfaat:
      'Membantu larutan semprot menempel lebih merata pada daun bawang yang berlilin dan tidak mudah tercuci air hujan.',
  },

  // Benih & Alat Pertanian
  {
    nama: 'Benih Jagung Hibrida',
    kategori: 'Benih',
    slug: 'benih-jagung-hibrida',
    gambar: '/images/product-4.webp',
    deskripsi: 'Benih jagung untuk kebutuhan budidaya petani dan pekebun.',
    manfaat:
      'Menjadi pilihan benih untuk rencana penanaman jagung. Tanyakan varietas yang sesuai dengan kondisi lahan Anda.',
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
  ...item,
  id: i + 1,
}))
