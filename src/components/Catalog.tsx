import {
  ArrowUpRight,
  Bug,
  Droplets,
  FlaskConical,
  Grid2X2,
  Leaf,
  Search,
  ShieldCheck,
  Sprout,
  Wheat,
} from 'lucide-react'
import { useState } from 'react'
import { products } from '../products'
import { productMessage } from '../store'
import { Photo, WhatsAppIcon } from './Brand'
import { Button } from './Button'
import { containerClass, detailUrl, headingClass, inputClass, kickerClass } from './ui'

const categoryFilters = [
  ['Semua Produk', Grid2X2],
  ['Pestisida', ShieldCheck],
  ['Pupuk', Sprout],
  ['Benih', Wheat],
  ['Herbisida', Leaf],
  ['Fungisida', FlaskConical],
  ['Insektisida', Bug],
  ['Alat Pertanian', Droplets],
  ['Nutrisi Tanaman', Sprout],
] as const

type CatalogProps = {
  onMessage: (value: string) => void
}

export default function Catalog({ onMessage }: CatalogProps) {
  const [category, setCategory] = useState<string>('Semua Produk')
  const [query, setQuery] = useState('')

  const normalizedQuery = query.trim().toLocaleLowerCase('id')
  const visibleProducts = products.filter(product => {
    const matchesCategory = category === 'Semua Produk' || product.kategori === category
    if (!matchesCategory) return false
    if (!normalizedQuery) return true

    return [product.nama, product.kategori, product.deskripsi, product.manfaat].some(field =>
      field.toLocaleLowerCase('id').includes(normalizedQuery),
    )
  })

  function resetFilters() {
    setCategory('Semua Produk')
    setQuery('')
  }

  return (
    <section id="produk" aria-labelledby="katalog-heading" className={`${containerClass} py-13 lg:py-16`}>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className={kickerClass}>Katalog Produk</p>
          <h2 id="katalog-heading" className={`${headingClass} mt-2`}>
            Jelajahi Produk Kami
          </h2>
          <p className="mt-3 max-w-xl text-base text-muted">
            Temukan kebutuhan pertanian yang tepat untuk lahan dan tanaman Anda.
          </p>
        </div>

        <label className="relative block w-full sm:w-[315px]">
          <span className="sr-only">Cari nama produk</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-pine dark:text-[#7cd980]"
            size={19}
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Cari nama produk..."
            value={query}
            onChange={event => setQuery(event.target.value)}
            className={`${inputClass} bg-[#f9faf7] pl-12 dark:bg-[#17261c]`}
          />
        </label>
      </div>

      <div role="group" aria-label="Filter kategori produk" className="mt-7 flex flex-wrap gap-2.5">
        {categoryFilters.map(([label, Icon]) => {
          const isSelected = category === label

          return (
            <button
              type="button"
              key={label}
              aria-pressed={isSelected}
              onClick={() => setCategory(label)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition-colors ${
                isSelected
                  ? 'border-pine bg-pine text-white dark:border-[#36963d] dark:bg-[#2e8534]'
                  : 'border-line bg-white text-[#354a38] hover:border-pine hover:bg-[#f0f6ed] dark:bg-[#152319] dark:text-[#cfe0d2] dark:hover:border-[#5bbd62] dark:hover:bg-[#1d3123]'
              }`}
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </button>
          )
        })}
      </div>

      <div className="mt-6 flex items-center justify-between gap-2 border-t border-line pt-3">
        <p role="status" className="text-sm text-muted">
          Menampilkan <strong className="text-ink">{visibleProducts.length} produk</strong>
        </p>
        {(category !== 'Semua Produk' || query) && (
          <Button variant="ghost" onClick={resetFilters}>
            Reset filter
          </Button>
        )}
      </div>

      {visibleProducts.length > 0 ? (
        <div className="mt-3 grid grid-cols-1 gap-5 min-[475px]:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map(product => (
            <article
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-[18px] border border-line bg-white shadow-[0_3px_12px_#23332609] transition-shadow hover:shadow-[0_10px_25px_#23332617] dark:bg-[#142219] dark:shadow-[0_4px_14px_#00000040] dark:hover:shadow-[0_10px_26px_#00000066]"
            >
              <a
                href={detailUrl(product)}
                aria-label={`Lihat detail ${product.nama}`}
                className="relative block overflow-hidden bg-[#f3f5e9] focus-visible:outline-offset-[-4px] dark:bg-[#e8efe0]"
              >
                <Photo
                  src={product.gambar}
                  alt={`Ilustrasi kemasan ${product.nama}`}
                  className="aspect-[1.35] w-full object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full bg-white text-pine shadow-xs dark:bg-[#142219] dark:text-[#7cd980]">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </span>
              </a>

              <div className="flex flex-1 flex-col p-4">
                <span className="mb-2.5 self-start rounded-full bg-[#eaf3e5] px-2.5 py-1 text-xs font-bold text-pine dark:bg-[#1d3424] dark:text-[#86e08a]">
                  {product.kategori}
                </span>
                <h3 className="text-lg leading-tight font-extrabold tracking-tight">
                  <a
                    className="hover:text-pine hover:underline dark:hover:text-[#7cd980]"
                    href={detailUrl(product)}
                  >
                    {product.nama}
                  </a>
                </h3>
                <p className="mt-2 mb-4 flex-1 text-sm leading-relaxed text-muted">
                  {product.deskripsi}
                </p>
                <Button variant="soft" onClick={() => onMessage(productMessage(product.nama))}>
                  <WhatsAppIcon size={18} /> Pesan via WhatsApp
                </Button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-4 grid justify-items-center gap-3 rounded-2xl border border-dashed border-line bg-[#f8faf6] px-5 py-10 text-center dark:bg-[#142219]">
          <Search className="text-pine dark:text-[#7cd980]" aria-hidden="true" />
          <h3 className="text-xl font-bold">Produk tidak ditemukan</h3>
          <p className="text-sm text-muted">
            Coba kata kunci lain atau pilih kategori yang berbeda.
          </p>
          <Button onClick={resetFilters}>Lihat Semua Produk</Button>
        </div>
      )}
    </section>
  )
}
