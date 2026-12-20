import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { store } from '../store'
import '../index.css'

const title = `${store.name} | Toko Pertanian`

export const metadata: Metadata = {
  ...(store.siteUrl ? { metadataBase: new URL(store.siteUrl) } : {}),
  title: {
    default: title,
    template: `%s | ${store.name}`,
  },
  description: store.description,
  icons: {
    icon: '/images/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: store.name,
    title,
    description: store.description,
    images: [
      {
        url: '/images/farm.webp',
        width: 1440,
        height: 960,
        alt: 'Petani merawat tanaman',
      },
    ],
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
