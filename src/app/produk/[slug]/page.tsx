import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import App from '../../../App'
import { products } from '../../../products'
import { store } from '../../../store'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }))
}

async function getProduct(params: Props['params']) {
  const { slug } = await params
  return products.find(item => item.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params)
  return {
    title: product.nama,
    description: product.deskripsi,
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      siteName: store.name,
      title: `${product.nama} | ${store.name}`,
      description: product.deskripsi,
      images: [{ url: product.gambar, width: 308, height: 416, alt: product.nama }],
    },
  }
}

export default async function Page({ params }: Props) {
  return <App initialProduct={await getProduct(params)} />
}
