import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Brand, WhatsAppIcon } from './Brand'
import { Button } from './Button'
import ThemeToggle from './ThemeToggle'
import { containerClass, navLinks } from './ui'

type HeaderProps = {
  detail: boolean
  dark: boolean
  onToggleTheme: () => void
  onChat: () => void
}

export default function Header({ detail, dark, onToggleTheme, onChat }: HeaderProps) {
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
          className={`inline-flex min-h-11 items-center rounded-md px-2 text-sm font-semibold hover:text-pine dark:hover:text-[#7cd980] ${
            isCurrent ? 'text-pine dark:text-[#7cd980]' : 'text-muted'
          }`}
        >
          {label}
        </a>
      )
    })
  }

  return (
    <header
      className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur-sm dark:bg-[#0e1811]/95"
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

        <div className="hidden items-center gap-2.5 md:flex">
          <Button onClick={onChat}>
            <WhatsAppIcon /> Hubungi via WhatsApp
          </Button>
          <ThemeToggle dark={dark} onToggle={onToggleTheme} />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle dark={dark} onToggle={onToggleTheme} />
          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="menu-ponsel"
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-xl border border-line text-pine dark:bg-[#17261c] dark:text-[#7cd980]"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <nav
        id="menu-ponsel"
        aria-label="Navigasi ponsel"
        hidden={!open}
        className="border-t border-line bg-white dark:bg-[#121f16] md:hidden"
      >
        <div className={`${containerClass} grid py-3`}>
          {renderLinks()}
          <div className="my-2 flex items-center gap-2.5">
            <Button
              onClick={() => {
                toggleRef.current?.focus()
                setOpen(false)
                onChat()
              }}
            >
              <WhatsAppIcon /> Hubungi via WhatsApp
            </Button>
            <ThemeToggle dark={dark} onToggle={onToggleTheme} />
          </div>
        </div>
      </nav>
    </header>
  )
}
