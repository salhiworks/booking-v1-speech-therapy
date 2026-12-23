import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { AddressLines } from './AddressLines'
import { mapsHref, telHref } from '@/lib/links'
import { formatDateKey } from '@/lib/time'

/** Hours on a white page, the address on a tomato one with a folded corner. All from the dashboard. */
export function Location() {
  const { loading, known, days, closures } = useWeek()
  const { address, phone, email } = useBusinessIdentity()
  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-[72px]">
      <div className="wrap py-16 sm:py-20 lg:py-28">
        <h2 id="location-title" className="text-[44px] sm:text-[60px] lg:text-[72px]">
          Hours and location
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2 lg:mt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)] lg:gap-x-20">
          <div>
            {loading ? (
              <div className="space-y-2" aria-hidden="true">
                {Array.from({ length: 7 }, (_, i) => (
                  <div key={i} className="skeleton h-12" />
                ))}
              </div>
            ) : !known ? (
              <p className="text-ink-muted">Opening hours will be published soon.</p>
            ) : (
              <table className="w-full border-separate border-spacing-0 text-left text-[17px] lg:text-[18px]">
                <caption className="sr-only">Opening hours, Monday to Sunday, in the business’s local time</caption>
                <tbody>
                  {days.map((d) => (
                    <tr key={d.dow} className={d.isToday ? '[&>*]:bg-sunflower [&>*]:font-bold' : '[&>*]:border-b [&>*]:border-line'}>
                      <th scope="row" className={`rounded-l-[14px] py-3.5 font-normal ${d.isToday ? 'px-4' : 'rounded-l-none pl-4'}`}>
                        {d.name}
                        {d.isToday && <span className="font-bold">, today</span>}
                      </th>
                      <td className={`tnum whitespace-nowrap py-3.5 pr-4 text-right ${d.isToday ? 'rounded-r-[14px]' : ''} ${d.open ? '' : 'text-ink-muted'}`}>{d.open ? `${d.opens} – ${d.closes}` : 'Closed'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {!loading && closures.length > 0 && (
              <div className="mt-7 pl-4">
                <h3 className="text-[20px]">Also closed</h3>
                <ul className="mt-1">
                  {closures.map((b) => (
                    <li key={b.id} className="flex flex-wrap justify-between gap-x-4 py-1.5 pr-4">
                      <span className="tnum">{formatDateKey(b.blocked_date, 'short')}</span>
                      {b.reason && <span className="text-ink-muted">{b.reason}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {!loading && (address || phone || email) && (
            <div className="relative flex min-h-[20rem] flex-col justify-end rounded-[20px] [clip-path:polygon(0_0,calc(100%-6rem)_0,100%_6rem,100%_100%,0_100%)] lg:[clip-path:polygon(0_0,calc(100%-8rem)_0,100%_8rem,100%_100%,0_100%)] bg-tomato p-6 pt-28 sm:p-8 sm:pt-28 lg:p-10 lg:pt-32">
              {/* The folded corner */}
              <svg viewBox="0 0 100 100" className="absolute right-0 top-0 h-24 w-24 lg:h-32 lg:w-32" aria-hidden="true" focusable="false">
                <path className="fill-tomato-fold" d="M0 0 100 100H18Q6 100 5 88Z" />
              </svg>
              {address && (
                <>
                  <p className="text-balance break-words font-display text-[clamp(22px,6.9vw,30px)] font-medium leading-[1.15] sm:text-[34px] md:text-[25px] lg:text-[36px]"><AddressLines address={address} /></p>
                  <a href={mapsHref(address)} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-[44px] items-center self-start font-bold text-ink underline decoration-2 underline-offset-4 hover:no-underline">
                    Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </a>
                </>
              )}
              {(phone || email) && (
                <div className="mt-5 flex flex-col items-start gap-x-8 border-t border-ink/40 pt-3 text-[17px] font-semibold lg:flex-row lg:flex-wrap">
                  {phone && (
                    <a href={telHref(phone)} className="tnum inline-flex min-h-[44px] items-center underline-offset-4 hover:underline" aria-label={`Call ${phone}`}>
                      {phone}
                    </a>
                  )}
                  {email && (
                    <a href={`mailto:${email}`} className="inline-flex min-h-[44px] items-center underline-offset-4 [overflow-wrap:anywhere] max-[359px]:text-[15px] hover:underline">
                      {email}
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
