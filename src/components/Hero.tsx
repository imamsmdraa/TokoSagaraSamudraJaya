import { ArrowRight, Leaf, MessagesSquare, PackageCheck, ShieldCheck } from 'lucide-react'
import { store } from '../store'
import { Photo } from './Brand'
import { Button } from './Button'
import { containerClass } from './ui'

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Produk Berkualitas',
    text: 'Pilihan untuk kebutuhan budidaya Anda.',
  },
  {
    icon: PackageCheck,
    title: 'Pilihan Lengkap',
    text: 'Dari benih hingga perlengkapan tani.',
  },
  {
    icon: MessagesSquare,
    title: 'Pemesanan Mudah',
    text: 'Langsung terhubung lewat WhatsApp.',
  },
]

const decorativeRings = [220, 199, 178, 157, 136, 115, 94, 73]

export default function Hero() {
  return (
    <>
      <section
        id="home"
        aria-labelledby="judul-utama"
        className="relative isolate overflow-hidden bg-[#f3f6ed] dark:bg-[#122017]"
      >
        <svg
          className="pointer-events-none absolute -bottom-28 -left-44 -z-10 size-[550px] text-[#dce8d1] dark:text-[#1e3425]"
          viewBox="0 0 480 480"
          fill="none"
          aria-hidden="true"
        >
          {decorativeRings.map(radius => (
            <circle key={radius} cx="238" cy="246" r={radius} stroke="currentColor" strokeWidth="1" />
          ))}
        </svg>

        <div
          className={`${containerClass} grid items-center gap-9 py-11 md:grid-cols-[.9fr_1.1fr] md:gap-8 md:py-14 lg:gap-14 lg:py-[62px]`}
        >
          <div className="motion-safe:animate-appear">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d7e5cf] bg-[#e8f0e1] px-3 py-1.5 text-xs font-bold tracking-[.12em] text-pine uppercase dark:border-[#2a4532] dark:bg-[#192d20] dark:text-[#86e08a]">
              <Leaf size={14} aria-hidden="true" /> Mitra Tani Indonesia
            </div>
            <h1
              id="judul-utama"
              className="text-[clamp(2.95rem,6vw,5rem)] leading-[.99] font-extrabold tracking-[-.069em] text-ink"
            >
              Sagara
              <br /> <span className="text-pine dark:text-[#6fd375]">Samudra Jaya</span>
            </h1>
            <p className="mt-6 max-w-[430px] text-base leading-relaxed text-muted lg:text-[18px]">
              {store.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild className="min-h-12 px-5">
                <a href="#produk">
                  Lihat Produk <ArrowRight size={17} aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" className="min-h-12 px-5">
                <a href="#kontak">Hubungi Kami</a>
              </Button>
            </div>
          </div>

          <figure className="relative isolate overflow-hidden rounded-[24px] bg-[#dbe6d5] shadow-[0_16px_34px_-22px_#23442b78] dark:bg-[#1a2b20] dark:shadow-[0_18px_36px_-20px_#000000cc]">
            <Photo
              src="/images/farm.webp"
              alt="Petani bertopi caping merawat tanaman di lahan hijau dengan pegunungan di kejauhan"
              hero
              className="aspect-[1.38] w-full object-cover sm:aspect-[1.54] lg:aspect-[1.52]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#102310] to-transparent" />
            <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-2 text-sm font-semibold text-white sm:inset-x-5 sm:bottom-5">
              <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-white p-1">
                <img
                  src="/images/logo.png"
                  alt=""
                  aria-hidden="true"
                  width={32}
                  height={32}
                  className="size-full object-contain"
                />
              </span>
              {store.slogan}
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="border-b border-line bg-white dark:bg-[#0e1811]">
        <ul className={`${containerClass} grid gap-6 py-6 sm:grid-cols-3 sm:gap-4 lg:py-7`}>
          {benefits.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className={`flex items-center gap-3 lg:gap-4 ${
                index ? 'sm:border-l sm:border-line sm:pl-3 lg:pl-8' : ''
              }`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eaf3e5] text-pine lg:size-12 dark:bg-[#192d20] dark:text-[#7cd980]">
                <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-ink lg:text-base">{title}</p>
                <p className="mt-0.5 text-sm leading-snug text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
