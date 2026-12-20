export const store = {
  name: 'Sagara Samudra Jaya',
  slogan: 'Solusi Lengkap Kebutuhan Pertanian Anda.',
  description: 'Menyediakan berbagai kebutuhan pertanian berkualitas untuk petani Indonesia.',
  whatsapp: '6282144103533', // Format internasional tanpa tanda +.
  address: 'Brangkolo - Sumbawa - Nusa Tenggara Barat.',
  hours: 'Setiap Hari: 06.00 - 22.00',
  mapQuery: '', // Isi dengan koordinat/query khusus jika alamat peta perlu disesuaikan.
  siteUrl: '', // Isi dengan URL publik lengkap untuk tautan gambar Open Graph.
}

export function whatsappUrl(message: string) {
  const number = store.whatsapp.replace(/\D/g, '')
  return /^[1-9]\d{7,14}$/.test(number)
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : null
}

export const greeting = `Halo Admin ${store.name}.`

export const generalMessage = `${greeting}\n\nSaya ingin mengetahui lebih lanjut tentang produk pertanian yang tersedia.\n\nTerima kasih.`

export function productMessage(name: string) {
  return `${greeting}\n\nSaya tertarik dengan produk:\n\nNama Produk: ${name}\n\nMohon informasi mengenai harga dan ketersediaannya.\n\nTerima kasih.`
}
