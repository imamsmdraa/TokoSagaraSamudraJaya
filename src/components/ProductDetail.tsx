import { ArrowLeft } from 'lucide-react'
import type { Product } from '../products'
import { Photo, WhatsAppIcon } from './Brand'
import { Button } from './Button'
import { containerClass, headingClass, kickerClass } from './ui'

type ProductDetailProps = {
  product: Product
  onChat: () => void
}

export default function ProductDetail({ product, onChat }: ProductDetailProps) {
  return (
    <main className={`${containerClass} py-9 lg:py-14`}>
      <Button asChild variant="ghost" className="-ml-4 mb-5">
        <a href="/#produk">
          <ArrowLeft size={18} aria-hidden="true" /> Kembali ke katalog
        </a>
      </Button>

      <article className="grid gap-8 md:grid-cols-[.95fr_1.05fr] lg:gap-14">
        <div className="overflow-hidden rounded-[24px] border border-line bg-[#f3f5e9] dark:bg-[#e8efe0]">
          <Photo
            key={product.id}
            src={product.gambar}
            alt={`Ilustrasi kemasan ${product.nama}`}
            className="aspect-[1.12] w-full object-contain"
          />
        </div>

        <div className="self-center">
          <p className={kickerClass}>{product.kategori}</p>
          <h1 className={`${headingClass} mt-3`}>{product.nama}</h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {product.deskripsi} Hubungi admin untuk mengetahui pilihan produk dan kemasan yang
            tersedia.
          </p>
          <h2 className="mt-6 text-lg font-extrabold">Manfaat</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted">{product.manfaat}</p>
          <p className="mt-4 text-sm text-muted">
            Foto berupa ilustrasi. Ikuti petunjuk pemakaian pada kemasan produk yang Anda terima.
          </p>
          <Button onClick={onChat} className="mt-6 min-h-12">
            <WhatsAppIcon /> Pesan via WhatsApp
          </Button>
        </div>
      </article>
    </main>
  )
}
