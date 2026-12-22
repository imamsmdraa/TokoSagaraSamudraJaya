'use client'

import { ArrowUp } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import About from './components/About'
import { WhatsAppIcon } from './components/Brand'
import { Button } from './components/Button'
import Catalog from './components/Catalog'
import ContactSection from './components/ContactSection'
import FaqSection from './components/FaqSection'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import ProductDetail from './components/ProductDetail'
import WhatsappNoticeDialog from './components/WhatsappNoticeDialog'
import { containerClass, detailUrl, headingClass } from './components/ui'
import { products, type Product } from './products'
import { generalMessage, productMessage, store, whatsappUrl } from './store'

type AppProps = {
  initialProduct?: Product
  resolveBrowserPath?: boolean
}

export default function App({ initialProduct, resolveBrowserPath = false }: AppProps) {
  const [previewProduct, setPreviewProduct] = useState<Product>()
  const [unknownPath, setUnknownPath] = useState(false)
  const [draft, setDraft] = useState('')
  const [showTop, setShowTop] = useState(false)
  const [dark, setDark] = useState(false)
  const focusOriginRef = useRef<HTMLElement | null>(null)

  const product = initialProduct ?? previewProduct

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = savedTheme
      ? savedTheme === 'dark'
      : document.documentElement.classList.contains('dark') ||
        window.matchMedia('(prefers-color-scheme: dark)').matches

    setDark(prefersDark)
    document.documentElement.classList.toggle('dark', prefersDark)

    if (resolveBrowserPath && window.location.pathname.startsWith('/produk/')) {
      const normalizedPath = window.location.pathname.replace(/\/$/, '')
      const matchedProduct = products.find(
        candidate => normalizedPath === detailUrl(candidate).replace(/\/$/, ''),
      )
      setPreviewProduct(matchedProduct)
      setUnknownPath(!matchedProduct)
      if (matchedProduct) {
        document.title = `${matchedProduct.nama} | ${store.name}`
      }
    }

    const syncScroll = () => setShowTop(window.scrollY > 440)
    syncScroll()
    window.addEventListener('scroll', syncScroll, { passive: true })
    return () => window.removeEventListener('scroll', syncScroll)
  }, [resolveBrowserPath])

  function toggleTheme() {
    setDark(previous => {
      const next = !previous
      document.documentElement.classList.toggle('dark', next)
      try {
        localStorage.setItem('theme', next ? 'dark' : 'light')
      } catch {
        // Abaikan jika penyimpanan lokal dibatasi browser.
      }
      return next
    })
  }

  function openWhatsApp(value = generalMessage) {
    const url = whatsappUrl(value)
    if (url) {
      window.location.assign(url)
      return
    }

    focusOriginRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    setDraft(value)
  }

  function closeNotice() {
    setDraft('')
    focusOriginRef.current?.focus()
  }

  let content: ReactNode
  if (product) {
    content = (
      <ProductDetail
        product={product}
        onChat={() => openWhatsApp(productMessage(product.nama))}
      />
    )
  } else if (unknownPath) {
    content = (
      <main className={`${containerClass} py-20`}>
        <h1 className={headingClass}>Produk tidak ditemukan</h1>
        <Button asChild className="mt-5">
          <a href="/#produk">Kembali ke katalog</a>
        </Button>
      </main>
    )
  } else {
    content = (
      <main>
        <Hero />
        <Catalog onMessage={openWhatsApp} />
        <About />
        <FaqSection />
        <ContactSection onMessage={openWhatsApp} />
      </main>
    )
  }

  return (
    <>
      <Header
        detail={Boolean(product) || unknownPath}
        dark={dark}
        onToggleTheme={toggleTheme}
        onChat={() => openWhatsApp()}
      />
      {content}
      <Footer onChat={() => openWhatsApp()} />

      <div className="fixed right-4 bottom-4 z-20 grid justify-items-end gap-2.5 sm:right-6 sm:bottom-6">
        {showTop && (
          <button
            type="button"
            aria-label="Kembali ke atas"
            onClick={() => window.scrollTo({ top: 0 })}
            className="grid size-11 place-items-center rounded-full border border-line bg-white text-pine shadow-sm hover:bg-[#ecf4e8] dark:bg-[#17261c] dark:text-[#7cd980] dark:hover:bg-[#1f3426]"
          >
            <ArrowUp size={19} aria-hidden="true" />
          </button>
        )}
        <button
          type="button"
          aria-label="Hubungi via WhatsApp"
          onClick={() => openWhatsApp()}
          className="grid size-14 place-items-center rounded-full bg-pine text-white shadow-[0_6px_20px_#1e562c55] transition-colors hover:bg-[#24692e]"
        >
          <WhatsAppIcon size={27} />
        </button>
      </div>

      {draft && <WhatsappNoticeDialog draft={draft} onClose={closeNotice} />}
    </>
  )
}
