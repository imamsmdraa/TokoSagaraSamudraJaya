import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Button } from './Button'
import { inputClass } from './ui'

type WhatsappNoticeDialogProps = {
  draft: string
  onClose: () => void
}

export default function WhatsappNoticeDialog({ draft, onClose }: WhatsappNoticeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="notice-title"
      onClose={onClose}
      onCancel={onClose}
      className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-line bg-white p-6 text-ink shadow-xl backdrop:bg-[#142615a6] dark:bg-[#142219] dark:backdrop:bg-[#000000b3]"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="notice-title" className="text-xl font-extrabold">
          WhatsApp belum tersedia
        </h2>
        <button
          onClick={onClose}
          aria-label="Tutup pemberitahuan"
          className="grid size-11 shrink-0 place-items-center rounded-xl text-pine hover:bg-[#eaf3e5] dark:text-[#7cd980] dark:hover:bg-[#1f3426]"
        >
          <X size={20} />
        </button>
      </div>

      <p className="mt-2 text-sm leading-relaxed text-muted">
        Nomor WhatsApp toko belum dicantumkan. Pesan ini belum dikirim.
      </p>

      <label className="mt-4 grid gap-2 text-sm font-semibold">
        Draf pesan
        <textarea readOnly value={draft} rows={5} className={`${inputClass} resize-y`} />
      </label>

      <Button className="mt-4" onClick={onClose}>
        Tutup
      </Button>
    </dialog>
  )
}
