import type { Product } from '../products'

export const navLinks = [
  ['Home', 'home'],
  ['Produk', 'produk'],
  ['Tentang Kami', 'tentang'],
  ['Kontak', 'kontak'],
] as const

export const containerClass = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12'
export const kickerClass =
  'text-sm font-bold tracking-[.17em] uppercase text-pine dark:text-[#7cd980]'
export const headingClass =
  'text-[clamp(2rem,4vw,3rem)] leading-[1.12] font-extrabold tracking-[-.045em] text-ink'
export const inputClass =
  'min-h-12 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-[#546455] dark:bg-[#17261c] dark:placeholder:text-[#8ba190]'

export function detailUrl(product: Product) {
  return `/produk/${product.slug}/`
}
