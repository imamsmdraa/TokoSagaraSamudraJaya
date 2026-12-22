import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import { store } from '../store'

export function WhatsAppIcon({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 11.7a8.5 8.5 0 0 1-12.65 7.4L3 20.5l1.43-4.75A8.5 8.5 0 1 1 20.5 11.7Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M9.2 7.7c.3-.1.5 0 .68.34l.8 1.76c.12.29-.1.57-.52 1.03-.1.12-.09.3.03.49.62 1 1.46 1.8 2.61 2.33.22.1.38.05.52-.11l.63-.77c.14-.18.31-.23.53-.12l1.77.84c.27.13.23.41.18.63-.19.91-.94 1.39-1.8 1.39-1.09 0-2.62-.61-3.92-1.73-1.36-1.16-2.44-2.7-2.64-3.87-.16-.85.09-1.71.62-2.06.17-.12.31-.15.51-.15Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="/#home" className="inline-flex min-h-11 items-center gap-3 rounded-lg">
      <span
        className={`grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl p-1 ${
          light ? 'bg-white' : 'border border-line bg-white'
        }`}
      >
        <img
          src="/images/logo.png"
          alt=""
          aria-hidden="true"
          width={40}
          height={40}
          className="size-full object-contain"
        />
      </span>
      <span>
        <span
          className={`block text-sm leading-tight font-extrabold sm:text-base ${
            light ? 'text-white' : 'text-ink'
          }`}
        >
          {store.name}
        </span>
        <span
          className={`mt-0.5 block text-xs font-semibold ${
            light ? 'text-[#d8e8d4]' : 'text-muted'
          }`}
        >
          Toko Pertanian
        </span>
      </span>
    </a>
  )
}

export function Photo({
  src,
  alt,
  className = '',
  hero = false,
}: {
  src: string
  alt: string
  className?: string
  hero?: boolean
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`grid place-content-center justify-items-center gap-2 bg-[#e8f0e4] text-center text-sm text-pine dark:bg-[#17261c] dark:text-[#7cd980] ${className}`}
      >
        <ImageOff aria-hidden="true" />
        Gambar tidak tersedia
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      width={hero ? 1440 : 308}
      height={hero ? 960 : 416}
      loading={hero ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : 'auto'}
      decoding={hero ? 'auto' : 'async'}
      onError={() => setFailed(true)}
    />
  )
}

export default Brand
