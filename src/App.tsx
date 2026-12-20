'use client'

import { ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Bug, Check, ChevronDown, Clock3, Droplets, FlaskConical, Grid2X2, ImageOff, Leaf, MapPin, Menu, MessagesSquare, PackageCheck, Search, ShieldCheck, Sprout, Wheat, X } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Button } from './components/Button'
import { categories, products, type Product } from './products'
import { greeting, productMessage, store, whatsappUrl } from './store'

const nav = [['Home', 'home'], ['Produk', 'produk'], ['Tentang Kami', 'tentang'], ['Kontak', 'kontak']] as const
const benefits = [
  { icon: ShieldCheck, title: 'Produk Berkualitas', text: 'Pilihan untuk kebutuhan budidaya Anda.' },
  { icon: PackageCheck, title: 'Pilihan Lengkap', text: 'Dari benih hingga perlengkapan tani.' },
  { icon: MessagesSquare, title: 'Pemesanan Mudah', text: 'Langsung terhubung lewat WhatsApp.' },
]
const filters = [
  ['Semua Produk', Grid2X2], ['Pestisida', ShieldCheck], ['Pupuk', Sprout], ['Benih', Wheat],
  ['Herbisida', Leaf], ['Fungisida', FlaskConical], ['Insektisida', Bug], ['Alat Pertanian', Droplets], ['Nutrisi Tanaman', Sprout],
] as const
const faqs = [
  ['Bagaimana cara memesan produk?', 'Buka produk yang Anda inginkan, lalu pilih “Pesan via WhatsApp”. Pesan dengan nama produk akan disiapkan untuk dikirim ke admin.'],
  ['Bagaimana cara mengetahui ketersediaan produk?', 'Tanyakan stok dan pilihan kemasan langsung kepada admin sebelum memesan. Katalog ini tidak menampilkan stok secara langsung.'],
  ['Apakah saya bisa bertanya sebelum membeli?', 'Bisa. Jelaskan jenis tanaman dan kebutuhan Anda melalui WhatsApp agar admin dapat membantu memilih produk yang sesuai.'],
]

const container = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
const kicker = 'text-sm font-bold tracking-[.17em] uppercase text-pine'
const heading = 'text-[clamp(2rem,4vw,3rem)] leading-[1.12] font-extrabold tracking-[-.045em] text-ink'
const input = 'min-h-12 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-[#546455]'
const detailUrl = (product: Product) => `/produk/${product.slug}/`
const generalMessage = `${greeting}\n\nSaya ingin mengetahui lebih lanjut tentang produk pertanian yang tersedia.\n\nTerima kasih.`

function WhatsApp({ size = 19 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M20.5 11.7a8.5 8.5 0 0 1-12.65 7.4L3 20.5l1.43-4.75A8.5 8.5 0 1 1 20.5 11.7Z" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" />
    <path d="M9.2 7.7c.3-.1.5 0 .68.34l.8 1.76c.12.29-.1.57-.52 1.03-.1.12-.09.3.03.49.62 1 1.46 1.8 2.61 2.33.22.1.38.05.52-.11l.63-.77c.14-.18.31-.23.53-.12l1.77.84c.27.13.23.41.18.63-.19.91-.94 1.39-1.8 1.39-1.09 0-2.62-.61-3.92-1.73-1.36-1.16-2.44-2.7-2.64-3.87-.16-.85.09-1.71.62-2.06.17-.12.31-.15.51-.15Z" fill="currentColor" />
  </svg>
}

function Brand({ light = false }: { light?: boolean }) {
  return <a href="/#home" className="inline-flex min-h-11 items-center gap-3 rounded-lg">
    <span className={`grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl p-1 ${light ? 'bg-white' : 'border border-line bg-white'}`}><img src="/images/logo.png" alt="" aria-hidden="true" width={40} height={40} className="size-full object-contain" /></span>
    <span><span className={`block text-sm leading-tight font-extrabold sm:text-base ${light ? 'text-white' : 'text-ink'}`}>{store.name}</span>
      <span className={`mt-0.5 block text-xs font-semibold ${light ? 'text-[#d8e8d4]' : 'text-muted'}`}>Toko Pertanian</span></span>
  </a>
}

function Photo({ src, alt, className = '', hero = false }: { src: string; alt: string; className?: string; hero?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className={`grid place-content-center justify-items-center gap-2 bg-[#e8f0e4] text-center text-sm text-pine ${className}`}><ImageOff aria-hidden="true" />Gambar tidak tersedia</div>
    : <img src={src} alt={alt} className={className} width={hero ? 1440 : 308} height={hero ? 960 : 416} loading={hero ? 'eager' : 'lazy'} fetchPriority={hero ? 'high' : 'auto'} decoding={hero ? 'auto' : 'async'} onError={() => setFailed(true)} />
}

function Header({ detail, onChat }: { detail: boolean; onChat: () => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sync = () => setActive(window.location.hash.slice(1) || 'home')
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  function links() {
    return nav.map(([label, id]) => <a key={id} href={`${detail ? '/' : ''}#${id}`} aria-current={(detail ? id === 'produk' : active === id) ? 'location' : undefined}
      onClick={() => setOpen(false)} className={`inline-flex min-h-11 items-center rounded-md px-2 text-sm font-semibold hover:text-pine ${((detail && id === 'produk') || (!detail && active === id)) ? 'text-pine' : 'text-muted'}`}>{label}</a>)
  }
  return <header className="sticky top-0 z-30 border-b border-line bg-white" onKeyDown={event => { if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() } }}>
    <div className={`${container} flex min-h-[76px] items-center justify-between gap-4`}>
      <Brand />
      <nav aria-label="Navigasi utama" className="hidden items-center gap-5 md:flex lg:gap-8">{links()}</nav>
      <Button onClick={onChat} className="hidden md:inline-flex"><WhatsApp /> Hubungi via WhatsApp</Button>
      <button ref={toggle} type="button" aria-label={open ? 'Tutup menu' : 'Buka menu'} aria-expanded={open} aria-controls="menu-ponsel" onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-xl border border-line text-pine md:hidden">{open ? <X /> : <Menu />}</button>
    </div>
    <nav id="menu-ponsel" aria-label="Navigasi ponsel" hidden={!open} className="border-t border-line bg-white md:hidden">
      <div className={`${container} grid py-3`}>{links()}<Button onClick={() => { toggle.current?.focus(); setOpen(false); onChat() }} className="my-2 justify-self-start"><WhatsApp /> Hubungi via WhatsApp</Button></div>
    </nav>
  </header>
}

function Hero() {
  return <>
    <section id="home" aria-labelledby="judul-utama" className="relative isolate overflow-hidden bg-[#f3f6ed]">
      <svg className="pointer-events-none absolute -bottom-28 -left-44 -z-10 size-[550px] text-[#dce8d1]" viewBox="0 0 480 480" fill="none" aria-hidden="true">
        {[220, 199, 178, 157, 136, 115, 94, 73].map(r => <circle key={r} cx="238" cy="246" r={r} stroke="currentColor" strokeWidth="1" />)}
      </svg>
      <div className={`${container} grid items-center gap-9 py-11 md:grid-cols-[.9fr_1.1fr] md:gap-8 md:py-14 lg:gap-14 lg:py-[62px]`}>
        <div className="motion-safe:animate-appear">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d7e5cf] bg-[#e8f0e1] px-3 py-1.5 text-xs font-bold tracking-[.12em] text-pine uppercase"><Leaf size={14} aria-hidden="true" /> Mitra Tani Indonesia</div>
          <h1 id="judul-utama" className="text-[clamp(2.95rem,6vw,5rem)] leading-[.99] font-extrabold tracking-[-.069em] text-ink">Sagara<br /> <span className="text-pine">Samudra Jaya</span></h1>
          <p className="mt-6 max-w-[430px] text-base leading-relaxed text-muted lg:text-[18px]">Menyediakan berbagai kebutuhan pertanian berkualitas untuk petani Indonesia.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild className="min-h-12 px-5"><a href="#produk">Lihat Produk <ArrowRight size={17} aria-hidden="true" /></a></Button>
            <Button asChild variant="outline" className="min-h-12 px-5"><a href="#kontak">Hubungi Kami</a></Button>
          </div>
        </div>
        <figure className="relative isolate overflow-hidden rounded-[24px] bg-[#dbe6d5] shadow-[0_16px_34px_-22px_#23442b78]">
          <Photo src="/images/farm.webp" alt="Petani bertopi caping merawat tanaman di lahan hijau dengan pegunungan di kejauhan" hero className="aspect-[1.38] w-full object-cover sm:aspect-[1.54] lg:aspect-[1.52]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#102310] to-transparent" />
          <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-2 text-sm font-semibold text-white sm:inset-x-5 sm:bottom-5"><span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-1"><img src="/images/logo.png" alt="" aria-hidden="true" width={32} height={32} className="size-full object-contain" /></span>{store.slogan}</figcaption>
        </figure>
      </div>
    </section>
    <div className="border-b border-line bg-white">
      <ul className={`${container} grid gap-6 py-6 sm:grid-cols-3 sm:gap-4 lg:py-7`}>
        {benefits.map(({ icon: Icon, title, text }, i) => <li key={title} className={`flex items-center gap-3 lg:gap-4 ${i ? 'sm:border-l sm:border-line sm:pl-3 lg:pl-8' : ''}`}>
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eaf3e5] text-pine lg:size-12"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
          <div><p className="text-sm font-extrabold text-ink lg:text-base">{title}</p><p className="mt-0.5 text-sm leading-snug text-muted">{text}</p></div>
        </li>)}
      </ul>
    </div>
  </>
}

function Catalog({ message }: { message: (value: string) => void }) {
  const [category, setCategory] = useState<string>('Semua Produk')
  const [query, setQuery] = useState('')
  const visible = products.filter(product => (category === 'Semua Produk' || product.kategori === category) && product.nama.toLocaleLowerCase('id').includes(query.trim().toLocaleLowerCase('id')))
  function reset() { setCategory('Semua Produk'); setQuery('') }
  return <section id="produk" aria-labelledby="katalog-heading" className={`${container} py-13 lg:py-16`}>
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div><p className={kicker}>Katalog Produk</p><h2 id="katalog-heading" className={`${heading} mt-2`}>Jelajahi Produk Kami</h2>
        <p className="mt-3 max-w-xl text-base text-muted">Temukan kebutuhan pertanian yang tepat untuk lahan dan tanaman Anda.</p></div>
      <label className="relative block w-full sm:w-[315px]"><span className="sr-only">Cari nama produk</span><Search className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-pine" size={19} aria-hidden="true" />
        <input type="search" placeholder="Cari nama produk..." value={query} onChange={event => setQuery(event.target.value)} className={`${input} bg-[#f9faf7] pl-12`} /></label>
    </div>
    <div role="group" aria-label="Filter kategori produk" className="mt-7 flex flex-wrap gap-2.5">
      {filters.map(([label, Icon]) => <button type="button" key={label} aria-pressed={category === label} onClick={() => setCategory(label)}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition-colors ${category === label ? 'border-pine bg-pine text-white' : 'border-line bg-white text-[#354a38] hover:border-pine hover:bg-[#f0f6ed]'}`}><Icon size={16} aria-hidden="true" />{label}</button>)}
    </div>
    <div className="mt-6 flex items-center justify-between gap-2 border-t border-line pt-3">
      <p role="status" className="text-sm text-muted">Menampilkan <strong className="text-ink">{visible.length} produk</strong></p>
      {(category !== 'Semua Produk' || query) && <Button variant="ghost" onClick={reset}>Reset filter</Button>}
    </div>
    {visible.length ? <div className="mt-3 grid grid-cols-1 gap-5 min-[475px]:grid-cols-2 lg:grid-cols-4">{visible.map(product => <article key={product.id} className="group flex flex-col overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_3px_12px_#23332609] transition-shadow hover:shadow-[0_10px_25px_#23332617]">
      <a href={detailUrl(product)} aria-label={`Lihat detail ${product.nama}`} className="relative block overflow-hidden bg-[#f3f5e9] focus-visible:outline-offset-[-4px]">
        <Photo src={product.gambar} alt={`Ilustrasi kemasan ${product.nama}`} className="aspect-[1.35] w-full object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
        <span className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full bg-white text-pine"><ArrowUpRight size={16} aria-hidden="true" /></span>
      </a>
      <div className="flex flex-1 flex-col p-4"><span className="mb-2.5 self-start rounded-full bg-[#eaf3e5] px-2.5 py-1 text-xs font-bold text-pine">{product.kategori}</span>
        <h3 className="text-lg leading-tight font-extrabold tracking-tight"><a className="hover:text-pine hover:underline" href={detailUrl(product)}>{product.nama}</a></h3>
        <p className="mt-2 mb-4 flex-1 text-sm leading-relaxed text-muted">{product.deskripsi}</p>
        <Button variant="soft" onClick={() => message(productMessage(product.nama))}><WhatsApp size={18} /> Pesan via WhatsApp</Button>
      </div>
    </article>)}</div> : <div className="mt-4 grid justify-items-center gap-3 rounded-2xl border border-dashed border-line bg-[#f8faf6] px-5 py-10 text-center"><Search className="text-pine" aria-hidden="true" /><h3 className="text-xl font-bold">Produk tidak ditemukan</h3><p className="text-sm text-muted">Coba kata kunci lain atau pilih kategori yang berbeda.</p><Button onClick={reset}>Lihat Semua Produk</Button></div>}
  </section>
}

function About() {
  return <section id="tentang" className="bg-[#f1f5ed] py-14 lg:py-20">
    <div className={`${container} grid items-center gap-9 md:grid-cols-[.95fr_1.05fr] lg:gap-16`}>
      <figure className="relative overflow-hidden rounded-[24px] bg-[#dce9d6]">
        <Photo src="/images/farm.webp" alt="Barisan tanaman hijau di lahan pertanian" className="aspect-[1.55] w-full object-cover object-left md:aspect-[1.3]" />
      </figure>
      <div><p className={kicker}>Tentang Kami</p><h2 className={`${heading} mt-3`}>Mitra untuk kebutuhan pertanian Anda</h2>
        <p className="mt-4 text-base leading-relaxed text-muted">Sagara Samudra Jaya adalah toko pertanian yang menyediakan kebutuhan dari awal tanam hingga perawatan, mulai dari benih, pupuk, dan pestisida hingga alat pertanian.</p>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">{categories.map(label => <li key={label} className="flex items-center gap-2 text-sm font-semibold text-ink"><Check size={17} className="shrink-0 text-pine" aria-hidden="true" />{label}</li>)}</ul>
        <Button asChild className="mt-6"><a href="#produk">Telusuri katalog <ArrowRight size={16} aria-hidden="true" /></a></Button>
      </div>
    </div>
  </section>
}

function Questions() {
  return <section aria-labelledby="faq-heading" className={`${container} grid items-start gap-10 py-14 md:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:py-20`}>
    <div><p className={kicker}>Bantuan</p><h2 id="faq-heading" className={`${heading} mt-3`}>Pertanyaan Umum</h2><p className="mt-3 max-w-sm text-base text-muted">Informasi untuk membantu Anda berbelanja lewat katalog kami.</p>
      <aside className="mt-6 rounded-2xl bg-[#f1f5ed] p-5"><h3 className="text-base font-bold">Testimoni Pelanggan</h3><p className="mt-1 text-sm text-muted">Belum ada testimoni yang dipublikasikan.</p></aside></div>
    <div className="grid gap-3">{faqs.map(([title, description]) => <details key={title} className="group rounded-2xl border border-line bg-white">
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3 text-sm font-bold [&::-webkit-details-marker]:hidden">{title}<ChevronDown size={19} className="shrink-0 text-pine group-open:rotate-180" aria-hidden="true" /></summary><p className="px-5 pb-5 text-sm leading-relaxed text-muted">{description}</p>
    </details>)}</div>
  </section>
}

function Contact({ message }: { message: (value: string) => void }) {
  const map = store.mapQuery || store.address
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    message(`${greeting}\n\nNama: ${String(values.get('nama')).trim()}\n\nPesan: ${String(values.get('pesan')).trim()}\n\nTerima kasih.`)
  }
  return <section id="kontak" className="border-t border-line bg-[#f5f8f2] py-14 lg:py-20">
    <div className={container}><p className={kicker}>Kontak & Lokasi</p><h2 className={`${heading} mt-3`}>Hubungi Kami</h2><p className="mt-3 text-base text-muted">Tanyakan ketersediaan produk atau sampaikan kebutuhan tani Anda.</p>
      <div className="mt-7 grid items-start gap-5 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-line bg-white">
          <dl className="grid gap-4 p-6">
            {[[MapPin, 'Alamat toko', store.address || 'Alamat belum dicantumkan.'], [MessagesSquare, 'WhatsApp', store.whatsapp ? `+${store.whatsapp.replace(/\D/g, '')}` : 'Nomor belum dicantumkan.'], [Clock3, 'Jam operasional', store.hours || 'Setiap Hari: 06.00 - 22.00']].map(([Icon, title, text]) => {
              const ContactIcon = Icon as typeof MapPin
              return <div key={String(title)} className="grid grid-cols-[auto_1fr] gap-x-3"><ContactIcon className="row-span-2 mt-0.5 text-pine" size={19} aria-hidden="true" /><dt className="text-sm font-bold">{String(title)}</dt><dd className="text-sm text-muted">{String(text)}</dd></div>
            })}
          </dl>
          {map ? <iframe src={`https://maps.google.com/maps?q=${encodeURIComponent(map)}&output=embed`} title={`Peta lokasi ${store.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-56 w-full border-0" />
            : <div className="grid min-h-36 place-content-center justify-items-center gap-2 border-t border-line bg-[#eaf3e5] p-4 text-center text-sm font-semibold text-pine"><MapPin aria-hidden="true" />Peta tampil setelah lokasi toko ditambahkan.</div>}
        </div>
        <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-line bg-white p-6">
          <h3 className="text-xl font-extrabold">Kirim Pesan</h3>
          <label className="grid gap-2 text-sm font-semibold">Nama<input name="nama" autoComplete="name" required maxLength={100} placeholder="Nama Anda" className={input} /></label>
          <label className="grid gap-2 text-sm font-semibold">Pesan<textarea name="pesan" required maxLength={1500} rows={4} placeholder="Apa yang ingin Anda tanyakan?" className={`${input} resize-y`} /></label>
          <Button type="submit" className="justify-self-start"><WhatsApp /> Lanjut ke WhatsApp</Button>
          <p className="text-sm text-muted">Pesan tidak disimpan di situs ini. Kirim pesan Anda melalui WhatsApp.</p>
        </form>
      </div>
    </div>
  </section>
}

function ProductDetail({ product, onChat }: { product: Product; onChat: () => void }) {
  return <main className={`${container} py-9 lg:py-14`}>
    <Button asChild variant="ghost" className="-ml-4 mb-5"><a href="/#produk"><ArrowLeft size={18} aria-hidden="true" /> Kembali ke katalog</a></Button>
    <article className="grid gap-8 md:grid-cols-[.95fr_1.05fr] lg:gap-14">
      <div className="overflow-hidden rounded-[24px] border border-line bg-[#f3f5e9]"><Photo key={product.id} src={product.gambar} alt={`Ilustrasi kemasan ${product.nama}`} className="aspect-[1.12] w-full object-contain" /></div>
      <div className="self-center">
        <p className={kicker}>{product.kategori}</p><h1 className={`${heading} mt-3`}>{product.nama}</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">{product.deskripsi} Hubungi admin untuk mengetahui pilihan produk dan kemasan yang tersedia.</p>
        <h2 className="mt-6 text-lg font-extrabold">Manfaat</h2><p className="mt-1 text-sm leading-relaxed text-muted">{product.manfaat}</p>
        <p className="mt-4 text-sm text-muted">Foto berupa ilustrasi. Ikuti petunjuk pemakaian pada kemasan produk yang Anda terima.</p>
        <Button onClick={onChat} className="mt-6 min-h-12"><WhatsApp /> Pesan via WhatsApp</Button>
      </div>
    </article>
  </main>
}

function Footer({ onChat }: { onChat: () => void }) {
  return <footer className="bg-[#183522] text-white">
    <div className={`${container} grid gap-7 py-9 sm:grid-cols-[1.35fr_.8fr_1fr]`}>
      <div><Brand light /><p className="mt-3 max-w-xs text-sm text-[#d8e8d4]">{store.slogan}</p></div>
      <div><h2 className="text-sm font-bold">Jelajahi</h2><div className="mt-1 flex flex-wrap gap-x-4">{nav.slice(1).map(([label, id]) => <a key={id} href={`/#${id}`} className="inline-flex min-h-11 items-center text-sm text-[#d8e8d4] hover:underline">{label}</a>)}</div></div>
      <div><h2 className="text-sm font-bold">Hubungi Toko</h2><p className="mt-2 text-sm text-[#d8e8d4]">{store.address || 'Brangkolo - Sumbawa - Nusa Tenggara Baratf.'}</p><button type="button" onClick={onChat} className="inline-flex min-h-11 items-center gap-2 rounded text-sm text-[#d8e8d4] hover:underline"><WhatsApp size={17} />{store.whatsapp ? `+${store.whatsapp.replace(/\D/g, '')}` : 'WhatsApp'}</button></div>
    </div>
    <div className="border-t border-[#46634c]"><p className={`${container} py-5 text-sm text-[#d8e8d4]`}>&copy; {new Date().getFullYear()} {store.name}.</p></div>
  </footer>
}

function Notice({ draft, close }: { draft: string; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (!ref.current?.open) ref.current?.showModal() }, [])
  return <dialog ref={ref} aria-labelledby="notice-title" onClose={close} onCancel={close} className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-white p-6 text-ink shadow-xl backdrop:bg-[#142615a6]">
    <div className="flex items-center justify-between gap-4"><h2 id="notice-title" className="text-xl font-extrabold">WhatsApp belum tersedia</h2><button onClick={close} aria-label="Tutup pemberitahuan" className="grid size-11 shrink-0 place-items-center rounded-xl text-pine hover:bg-[#eaf3e5]"><X size={20} /></button></div>
    <p className="mt-2 text-sm leading-relaxed text-muted">Nomor WhatsApp toko belum dicantumkan. Pesan ini belum dikirim.</p>
    <label className="mt-4 grid gap-2 text-sm font-semibold">Draf pesan<textarea readOnly value={draft} rows={5} className={`${input} resize-y`} /></label>
    <Button className="mt-4" onClick={close}>Tutup</Button>
  </dialog>
}

export default function App({ initialProduct, resolveBrowserPath = false }: { initialProduct?: Product; resolveBrowserPath?: boolean }) {
  const [previewProduct, setPreviewProduct] = useState<Product>()
  const [unknownPath, setUnknownPath] = useState(false)
  const [draft, setDraft] = useState('')
  const [showTop, setShowTop] = useState(false)
  const origin = useRef<HTMLElement | null>(null)
  const product = initialProduct ?? previewProduct
  useEffect(() => {
    if (resolveBrowserPath && window.location.pathname.startsWith('/produk/')) {
      const item = products.find(candidate => window.location.pathname.replace(/\/$/, '') === detailUrl(candidate).replace(/\/$/, ''))
      setPreviewProduct(item)
      setUnknownPath(!item)
      if (item) document.title = `${item.nama} | ${store.name}`
    }
    const sync = () => setShowTop(window.scrollY > 440)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => window.removeEventListener('scroll', sync)
  }, [resolveBrowserPath])
  function message(value = generalMessage) {
    const url = whatsappUrl(value)
    if (url) window.location.assign(url)
    else {
      origin.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      setDraft(value)
    }
  }
  function close() {
    setDraft('')
    origin.current?.focus()
  }
  let content: ReactNode
  if (product) content = <ProductDetail product={product} onChat={() => message(productMessage(product.nama))} />
  else if (unknownPath) content = <main className={`${container} py-20`}><h1 className={heading}>Produk tidak ditemukan</h1><Button asChild className="mt-5"><a href="/#produk">Kembali ke katalog</a></Button></main>
  else content = <main><Hero /><Catalog message={message} /><About /><Questions /><Contact message={message} /></main>
  return <>
    <Header detail={Boolean(product) || unknownPath} onChat={() => message()} />
    {content}
    <Footer onChat={() => message()} />
    <div className="fixed right-4 bottom-4 z-20 grid justify-items-end gap-2.5 sm:right-6 sm:bottom-6">
      {showTop && <button type="button" aria-label="Kembali ke atas" onClick={() => window.scrollTo({ top: 0 })} className="grid size-11 place-items-center rounded-full border border-line bg-white text-pine shadow-sm hover:bg-[#ecf4e8]"><ArrowUp size={19} aria-hidden="true" /></button>}
      <button type="button" aria-label="Hubungi via WhatsApp" onClick={() => message()} className="grid size-14 place-items-center rounded-full bg-pine text-white shadow-[0_6px_20px_#1e562c55] transition-colors hover:bg-[#24692e]"><WhatsApp size={27} /></button>
    </div>
    {draft && <Notice draft={draft} close={close} />}
  </>
}
