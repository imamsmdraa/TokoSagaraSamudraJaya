import { ArrowRight, Check } from 'lucide-react'
import { categories } from '../products'
import { Photo } from './Brand'
import { Button } from './Button'
import { containerClass, headingClass, kickerClass } from './ui'

export default function About() {
  return (
    <section id="tentang" className="bg-[#f1f5ed] py-14 lg:py-20 dark:bg-[#122017]">
      <div className={`${containerClass} grid items-center gap-9 md:grid-cols-[.95fr_1.05fr] lg:gap-16`}>
        <figure className="relative overflow-hidden rounded-[24px] bg-[#dce9d6] dark:bg-[#1a2b20]">
          <Photo
            src="/images/farm.webp"
            alt="Barisan tanaman hijau di lahan pertanian"
            className="aspect-[1.55] w-full object-cover object-left md:aspect-[1.3]"
          />
        </figure>

        <div>
          <p className={kickerClass}>Tentang Kami</p>
          <h2 className={`${headingClass} mt-3`}>Mitra untuk kebutuhan pertanian Anda</h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Sagara Samudra Jaya adalah toko pertanian yang menyediakan kebutuhan dari awal tanam
            hingga perawatan, mulai dari benih, pupuk, dan pestisida hingga alat pertanian.
          </p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {categories.map(label => (
              <li key={label} className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Check
                  size={17}
                  className="shrink-0 text-pine dark:text-[#7cd980]"
                  aria-hidden="true"
                />
                {label}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-6">
            <a href="#produk">
              Telusuri katalog <ArrowRight size={16} aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
