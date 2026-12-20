import { Slot } from '@radix-ui/react-slot'
import type { ComponentProps } from 'react'

const variants = {
  primary: 'bg-pine text-white hover:bg-[#24692e]',
  outline: 'border border-[#bfcebc] bg-white/55 text-ink hover:bg-white',
  soft: 'bg-[#edf5e9] text-pine hover:bg-[#e0eedb]',
  ghost: 'text-pine hover:bg-[#edf5e9]',
}

type ButtonProps = ComponentProps<'button'> & {
  asChild?: boolean
  variant?: keyof typeof variants
}

export function Button({
  asChild,
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : 'button'

  return (
    <Component
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}

export default Button
