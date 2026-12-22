import { store } from '../store'
import { Brand, WhatsAppIcon } from './Brand'
import { containerClass, navLinks } from './ui'

type FooterProps = {
  onChat: () => void
}

export default function Footer({ onChat }: FooterProps) {
  return (
    <footer className="bg-[#183522] text-white dark:border-t dark:border-line dark:bg-[#09110c]">
      <div className={`${containerClass} grid gap-7 py-9 sm:grid-cols-[1.35fr_.8fr_1fr]`}>
        <div>
          <Brand light />
          <p className="mt-3 max-w-xs text-sm text-[#d8e8d4]">{store.slogan}</p>
        </div>

        <div>
          <h2 className="text-sm font-bold">Jelajahi</h2>
          <div className="mt-1 flex flex-wrap gap-x-4">
            {navLinks.slice(1).map(([label, id]) => (
              <a
                key={id}
                href={`/#${id}`}
                className="inline-flex min-h-11 items-center text-sm text-[#d8e8d4] hover:underline"
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-sm font-bold">Hubungi Toko</h2>
          <p className="mt-2 text-sm text-[#d8e8d4]">
            {store.address || 'Alamat belum dicantumkan.'}
          </p>
          <button
            type="button"
            onClick={onChat}
            className="inline-flex min-h-11 items-center gap-2 rounded text-sm text-[#d8e8d4] hover:underline"
          >
            <WhatsAppIcon size={17} />
            {store.whatsapp ? `+${store.whatsapp.replace(/\D/g, '')}` : 'WhatsApp'}
          </button>
        </div>
      </div>

      <div className="border-t border-[#46634c]">
        <p className={`${containerClass} py-5 text-sm text-[#d8e8d4]`}>
          &copy; {new Date().getFullYear()} {store.name}.
        </p>
      </div>
    </footer>
  )
}
