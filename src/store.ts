export const store = {
  name: 'Sagara Samudra Jaya',
  slogan: 'Solusi Lengkap Kebutuhan Pertanian Anda.',
  description: 'Menyediakan berbagai kebutuhan pertanian berkualitas untuk petani Indonesia.',
  whatsapp: '6282144103533', // Format internasional tanpa tanda +.
  address: '',
  hours: '',
  mapQuery: '', // Isi dengan alamat atau koordinat yang sudah diverifikasi.
  siteUrl: '', // Isi dengan URL publik lengkap untuk tautan gambar Open Graph.
}

export function whatsappUrl(message: string) {
  const number = store.whatsapp.replace(/\D/g, '')
  return /^[1-9]\d{7,14}$/.test(number) ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null
}

export const greeting = `Halo Admin ${store.name}.`

export function productMessage(name: string) {
  return `${greeting}\n\nSaya tertarik dengan produk:\n\nNama Produk: ${name}\n\nMohon informasi mengenai harga dan ketersediaannya.\n\nTerima kasih.`
}
