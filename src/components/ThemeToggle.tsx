import { Moon, Sun } from 'lucide-react'

type ThemeToggleProps = {
  dark: boolean
  onToggle: () => void
  className?: string
}

export default function ThemeToggle({ dark, onToggle, className = '' }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
      aria-pressed={dark}
      title={dark ? 'Mode Terang' : 'Mode Gelap'}
      className={`grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-white text-pine transition-colors hover:bg-[#edf5e9] dark:bg-[#17261c] dark:text-[#f6d365] dark:hover:bg-[#1f3426] ${className}`}
    >
      {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
    </button>
  )
}
