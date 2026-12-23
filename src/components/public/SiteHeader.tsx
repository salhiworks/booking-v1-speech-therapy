import { useEffect, useId, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { telHref } from '@/lib/links'
import { SITE } from '@/config'
import { BrandMark } from './BrandMark'

const LINKS = [
  { href: '#services', label: 'Sessions' },
  { href: '#before', label: 'The first visit' },
  { href: '#location', label: 'Hours and location' },
]

export function SiteHeader() {
  const { setup } = useBusiness()
  const { name, phone } = useBusinessIdentity()
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 bg-page">
      <div className="wrap flex min-h-[64px] items-center justify-between gap-3 py-2 lg:min-h-[72px]">
        {/* The full business name, never cut off: it wraps to a second line on the narrowest phones. */}
        <a href="#top" className="flex min-h-[44px] min-w-0 items-center gap-2.5">
          <BrandMark className="h-10 w-10 shrink-0 text-primary lg:h-11 lg:w-11" />
          <span className="text-balance break-words font-display text-[18px] font-medium leading-[1.1] text-ink sm:text-[20px] lg:text-[22px]">
            {name || (setup === 'loading' ? '' : SITE.fallbackName)}
          </span>
        </a>

        <nav aria-label="Main" className="hidden shrink-0 items-center gap-1 whitespace-nowrap lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="inline-flex min-h-[44px] items-center rounded-[12px] px-3.5 text-[16px] font-semibold text-ink underline-offset-[6px] hover:underline hover:decoration-2">
              {l.label}
            </a>
          ))}
          <a href="#book" className="btn-primary ml-3 px-6">
            Book a session
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1 lg:hidden">
          {phone && (
            <a href={telHref(phone)} className="btn-quiet h-11 w-11 px-0 sm:hidden" aria-label={`Call ${phone}`}>
              <Phone size={19} aria-hidden="true" />
            </a>
          )}
          <a href="#book" className="btn-primary hidden whitespace-nowrap px-4 sm:inline-flex">
            Book a session
          </a>
          <button
            type="button"
            className="btn-quiet h-11 w-11 px-0 text-ink"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-line bg-page shadow-lift lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-3">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-[56px] items-center border-b border-line font-display text-[22px] font-medium text-ink"
            >
              {l.label}
            </a>
          ))}
          <a href="#book" onClick={() => setOpen(false)} className="btn-primary mb-2 mt-4 h-[52px] w-full text-[17px]">
            Book a session
          </a>
        </nav>
      </div>
    </header>
  )
}
