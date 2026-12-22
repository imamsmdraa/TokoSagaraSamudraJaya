import { ChevronDown } from 'lucide-react'
import { containerClass, headingClass, kickerClass } from './ui'

const faqs = [
  [
    'Bagaimana cara memesan produk?',
    'Buka produk yang Anda inginkan, lalu pilih “Pesan via WhatsApp”. Pesan dengan nama produk akan disiapkan untuk dikirim ke admin.',
  ],
  [
    'Bagaimana cara mengetahui ketersediaan produk?',
    'Tanyakan stok dan pilihan kemasan langsung kepada admin sebelum memesan. Katalog ini tidak menampilkan stok secara langsung.',
  ],
  [
    'Apakah saya bisa bertanya sebelum membeli?',
    'Bisa. Jelaskan jenis tanaman dan kebutuhan Anda melalui WhatsApp agar admin dapat membantu memilih produk yang sesuai.',
  ],
] as const

export default function FaqSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className={`${containerClass} grid items-start gap-10 py-14 md:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:py-20`}
    >
      <div>
        <p className={kickerClass}>Bantuan</p>
        <h2 id="faq-heading" className={`${headingClass} mt-3`}>
          Pertanyaan Umum
        </h2>
        <p className="mt-3 max-w-sm text-base text-muted">
          Informasi untuk membantu Anda berbelanja lewat katalog kami.
        </p>
        <aside className="mt-6 rounded-2xl bg-[#f1f5ed] p-5 dark:border dark:border-line dark:bg-[#142219]">
          <h3 className="text-base font-bold">Testimoni Pelanggan</h3>
          <p className="mt-1 text-sm text-muted">Belum ada testimoni yang dipublikasikan.</p>
        </aside>
      </div>

      <div className="grid gap-3">
        {faqs.map(([title, description]) => (
          <details
            key={title}
            className="group rounded-2xl border border-line bg-white dark:bg-[#142219]"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
              {title}
              <ChevronDown
                size={19}
                className="shrink-0 text-pine group-open:rotate-180 dark:text-[#7cd980]"
                aria-hidden="true"
              />
            </summary>
            <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{description}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
