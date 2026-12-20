import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Brand, WhatsAppIcon } from './Brand'
import { Button } from './Button'
import { containerClass, navLinks } from './ui'

type HeaderProps = {
  detail: boolean
  onChat: () => void
}

export default function Header({ detail, onChat }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const syncHash = () => setActive(window.location.hash.slice(1) || 'home')
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  function renderLinks() {
    return navLinks.map(([label, id]) => {
      const isCurrent = detail ? id === 'produk' : active === id

      return (
        <a
          key={id}
          href={`${detail ? '/' : ''}#${id}`}
          aria-current={isCurrent ? 'location' : undefined}
          onClick={() => setOpen(false)}
          className={`inline-flex min-h-11 items-center rounded-md px-2 text-sm font-semibold hover:text-pine ${
            isCurrent ? 'text-pine' : 'text-muted'
          }`}
        >
          {label}
        </a>
      )
    })
  }

  return (
    <header
      className="sticky top-0 z-30 border-b border-line bg-white"
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          toggleRef.current?.focus()
        }
      }}
    >
      <div className={`${containerClass} flex min-h-[76px] items-center justify-between gap-4`}>
        <Brand />
        <nav aria-label="Navigasi utama" className="hidden items-center gap-5 md:flex lg:gap-8">
          {renderLinks()}
        </nav>
        <Button onClick={onChat} className="hidden md:inline-flex">
          <WhatsAppIcon /> Hubungi via WhatsApp
        </Button>
        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          aria-controls="menu-ponsel"
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center rounded-xl border border-line text-pine md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <nav
        id="menu-ponsel"
        aria-label="Navigasi ponsel"
        hidden={!open}
        className="border-t border-line bg-white md:hidden"
      >
        <div className={`${containerClass} grid py-3`}>
          {renderLinks()}
          <Button
            onClick={() => {
              toggleRef.current?.focus()
              setOpen(false)
              onChat()
            }}
            className="my-2 justify-self-start"
          >
            <WhatsAppIcon /> Hubungi via WhatsApp
          </Button>
        </div>
      </nav>
    </header>
  )
}
