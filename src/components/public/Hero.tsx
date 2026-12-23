import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { firstStep, type Audience } from '@/lib/audience'
import { todayStatus } from '@/lib/openStatus'
import { mapsHref } from '@/lib/links'
import { scrollThenFocus } from '@/lib/scrollFocus'
import { formatFee } from '@/lib/serviceFacts'
import { PaperBoat, PaperSun, PaperWater } from './PaperScene'

/** A double-page spread: the words on the left page, a paper boat on the right one, one strip of water across both. */
export function Hero({ onAudience }: { onAudience: (a: Audience) => void }) {
  const { hours, blocked, timeZone, services } = useBusiness()
  const { address } = useBusinessIdentity()
  const status = todayStatus(hours, blocked, timeZone)
  const first = firstStep(services)
  const fee = first ? formatFee(first.price) : null

  const show = (a: Audience) => (e: React.MouseEvent) => {
    onAudience(a)
    const section = document.getElementById('services')
    if (!section) return
    e.preventDefault()
    scrollThenFocus(section, document.getElementById('services-title'))
  }

  return (
    <section id="top" aria-labelledby="hero-title" className="spread relative flex scroll-mt-24 flex-col overflow-hidden">
      {/* The right-hand page */}
      <div className="absolute inset-y-0 left-1/2 right-0 hidden bg-sky lg:block" aria-hidden="true" />

      <div className="wrap relative z-10 grid grid-cols-1 flex-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center pb-10 pt-9 sm:pb-14 sm:pt-14 lg:pb-[13rem] lg:pr-6 lg:pt-6">
          <h1 id="hero-title" className="text-[clamp(38px,12.6vw,88px)] leading-[1] tracking-[-0.01em] lg:text-[clamp(54px,5.5vw,80px)]">
            <span className="block">Speech therapy </span>
            <span className="block">for children </span>
            <span className="block">and for adults</span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-pretty text-[17px] leading-[1.5] text-ink-muted sm:text-[20px]">
            {first ? (
              <>
                Book a session online. Not sure which one? Start with {first.name}: {first.duration_minutes}&nbsp;min
                {fee ? `, ${Number(first.price) === 0 ? 'no\u00a0charge' : fee}` : ''}.
              </>
            ) : (
              'See each session with its length and price, then ask for a time online.'
            )}
          </p>
          <div className="mt-7 flex flex-col gap-x-6 gap-y-3 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
            <a
              href="#book"
              onClick={(e) => {
                const book = document.getElementById('book')
                if (!book) return
                e.preventDefault()
                scrollThenFocus(book, document.getElementById('book-title'))
              }}
              className="btn-primary h-14 whitespace-nowrap px-8 text-[18px]"
            >
              Book a session
            </a>
            <p className="text-[16px] text-ink-muted">
              Sessions{' '}
              <a href="#services" onClick={show('child')} className="link inline-flex min-h-[44px] items-center">
                for a child
              </a>{' '}
              or{' '}
              <a href="#services" onClick={show('adult')} className="link inline-flex min-h-[44px] items-center">
                for an adult
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* The picture */}
      <div className="relative h-[300px] bg-sky sm:h-[440px] lg:absolute lg:inset-y-0 lg:left-1/2 lg:right-0 lg:h-auto lg:bg-transparent" aria-hidden="true">
        <PaperSun className="absolute bottom-[64px] left-1/2 w-[262px] -translate-x-[66%] fill-sunflower sm:bottom-[80px] sm:w-[400px] lg:bottom-[60px] lg:left-[47%] lg:w-[min(80%,66svh,600px)] lg:-translate-x-1/2" />
        <PaperWater className="bottom-[-30px] fill-sky-fold lg:bottom-[24px]" height={160} step={260} swell={24} shift={90} />
        <PaperBoat className="absolute bottom-[34px] left-1/2 w-[270px] -translate-x-[42%] sm:bottom-[38px] sm:w-[430px] lg:bottom-[62px] lg:left-[55%] lg:w-[min(72%,60svh,560px)] lg:-translate-x-1/2" />
      </div>

      {/* One strip of water across both pages: today’s hours on the left one, the address on the right one. */}
      <div className="on-sea relative z-10 -mt-[62px] text-on-primary lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0">
        <PaperWater className="top-0 fill-primary" height={40} step={230} swell={26} />
        <div className="absolute inset-x-0 bottom-0 top-[38px] bg-primary" aria-hidden="true" />
        <div className="wrap relative flex min-h-[132px] flex-col justify-end gap-x-10 pb-5 pt-14 text-[16px] sm:flex-row sm:flex-wrap sm:items-end sm:justify-start lg:grid lg:grid-cols-2 lg:gap-0">
          <p className="flex min-h-[44px] items-center font-bold"><span className="text-balance">{status}</span></p>
          {address && (
            <a
              href={mapsHref(address)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center self-start text-balance underline decoration-on-primary/60 sm:self-auto underline-offset-4 hover:decoration-on-primary lg:ml-14 lg:justify-self-start"
            >
              {address}
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          )}
        </div>
      </div>

      <div className="fold z-20 hidden lg:block" aria-hidden="true" />
    </section>
  )
}
