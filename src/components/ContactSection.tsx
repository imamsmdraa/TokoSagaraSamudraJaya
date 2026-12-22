import { Clock3, MapPin, MessagesSquare } from 'lucide-react'
import type { FormEvent } from 'react'
import { greeting, store } from '../store'
import { WhatsAppIcon } from './Brand'
import { Button } from './Button'
import { containerClass, headingClass, inputClass, kickerClass } from './ui'

type ContactSectionProps = {
  onMessage: (value: string) => void
}

export default function ContactSection({ onMessage }: ContactSectionProps) {
  const mapQuery = store.mapQuery || store.address
  const contactItems = [
    {
      icon: MapPin,
      title: 'Alamat toko',
      text: store.address || 'Alamat belum dicantumkan.',
    },
    {
      icon: MessagesSquare,
      title: 'WhatsApp',
      text: store.whatsapp ? `+${store.whatsapp.replace(/\D/g, '')}` : 'Nomor belum dicantumkan.',
    },
    {
      icon: Clock3,
      title: 'Jam operasional',
      text: store.hours || 'Setiap Hari: 06.00 - 22.00',
    },
  ]

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const nama = String(values.get('nama') ?? '').trim()
    const pesan = String(values.get('pesan') ?? '').trim()
    onMessage(`${greeting}\n\nNama: ${nama}\n\nPesan: ${pesan}\n\nTerima kasih.`)
  }

  return (
    <section
      id="kontak"
      className="border-t border-line bg-[#f5f8f2] py-14 lg:py-20 dark:bg-[#122017]"
    >
      <div className={containerClass}>
        <p className={kickerClass}>Kontak & Lokasi</p>
        <h2 className={`${headingClass} mt-3`}>Hubungi Kami</h2>
        <p className="mt-3 text-base text-muted">
          Tanyakan ketersediaan produk atau sampaikan kebutuhan tani Anda.
        </p>

        <div className="mt-7 grid items-start gap-5 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-line bg-white dark:bg-[#142219]">
            <dl className="grid gap-4 p-6">
              {contactItems.map(({ icon: ContactIcon, title, text }) => (
                <div key={title} className="grid grid-cols-[auto_1fr] gap-x-3">
                  <ContactIcon
                    className="row-span-2 mt-0.5 text-pine dark:text-[#7cd980]"
                    size={19}
                    aria-hidden="true"
                  />
                  <dt className="text-sm font-bold">{title}</dt>
                  <dd className="text-sm text-muted">{text}</dd>
                </div>
              ))}
            </dl>

            {mapQuery ? (
              <iframe
                src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                title={`Peta lokasi ${store.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full border-0"
              />
            ) : (
              <div className="grid min-h-36 place-content-center justify-items-center gap-2 border-t border-line bg-[#eaf3e5] p-4 text-center text-sm font-semibold text-pine dark:bg-[#192d20] dark:text-[#7cd980]">
                <MapPin aria-hidden="true" />
                Peta tampil setelah lokasi toko ditambahkan.
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid gap-4 rounded-2xl border border-line bg-white p-6 dark:bg-[#142219]"
          >
            <h3 className="text-xl font-extrabold">Kirim Pesan</h3>
            <label className="grid gap-2 text-sm font-semibold">
              Nama
              <input
                name="nama"
                autoComplete="name"
                required
                maxLength={100}
                placeholder="Nama Anda"
                className={inputClass}
              />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Pesan
              <textarea
                name="pesan"
                required
                maxLength={1500}
                rows={4}
                placeholder="Apa yang ingin Anda tanyakan?"
                className={`${inputClass} resize-y`}
              />
            </label>
            <Button type="submit" className="justify-self-start">
              <WhatsAppIcon /> Lanjut ke WhatsApp
            </Button>
            <p className="text-sm text-muted">
              Pesan tidak disimpan di situs ini. Kirim pesan Anda melalui WhatsApp.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
