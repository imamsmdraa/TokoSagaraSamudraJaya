import { Slot } from '@radix-ui/react-slot'
import type { ComponentProps } from 'react'

const variants = {
  primary: 'bg-pine text-white hover:bg-[#24692e] dark:bg-[#2e8534] dark:hover:bg-[#389a3e]',
  outline:
    'border border-[#bfcebc] bg-white/55 text-ink hover:bg-white dark:border-[#34513d] dark:bg-[#17261c]/75 dark:hover:bg-[#1e3124]',
  soft: 'bg-[#edf5e9] text-pine hover:bg-[#e0eedb] dark:bg-[#1c3323] dark:text-[#86e08a] dark:hover:bg-[#24402c]',
  ghost: 'text-pine hover:bg-[#edf5e9] dark:text-[#86e08a] dark:hover:bg-[#1c3323]',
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
