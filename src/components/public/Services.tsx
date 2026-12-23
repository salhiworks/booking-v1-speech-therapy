import { Phone } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { formatFee } from '@/lib/serviceFacts'
import { telHref } from '@/lib/links'
import { AUDIENCE_LABEL, fitLabel, fitOf, splitByAudience, type Audience, type Fit } from '@/lib/audience'
import { ServiceName } from '@/components/ServiceName'
import type { Service } from '@/types/database'
import { AudienceChoice, SoundCards } from './SoundCards'
import { FitShape } from './FitShape'

/** The colored edge says who the session is for; the words beside the name say it too. */
const EDGE: Record<Fit, string> = { both: 'bg-sunflower', child: 'bg-tomato', adult: 'bg-sky' }
/** The edge is cut by hand, so no two neighbours are cut quite alike. */
const CUTS = ['polygon(0 0, 100% 0, 91% 100%, 0 100%)', 'polygon(0 0, 92% 0, 100% 100%, 0 100%)', 'polygon(0 0, 97% 0, 90% 100%, 0 100%)']

/**
 * The sound cards, then the sessions that fit the choice above them. Everything shown comes from the
 * services table: it works with one session, with twelve, and with the names the owner writes.
 */
export function Services({ audience, onAudience }: { audience: Audience; onAudience: (a: Audience) => void }) {
  const { setup, services } = useBusiness()
  const { phone } = useBusinessIdentity()
  const { fits, others } = splitByAudience(services, audience)
  const other: Audience = audience === 'child' ? 'adult' : 'child'

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-[72px]">
      <div className="wrap py-16 sm:py-20 lg:py-28">
        <div className="flex flex-col gap-x-10 gap-y-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="services-title" tabIndex={-1} className="text-balance text-[clamp(38px,11vw,44px)] outline-none sm:text-[60px] lg:text-[64px]">
              Who is the session for?
            </h2>
            <p className="mt-3 text-balance text-[17px] text-ink-muted sm:text-[18px]">
              The sounds are the same at any age. The words and the sessions change.
            </p>
          </div>
          <AudienceChoice audience={audience} onChange={onAudience} />
        </div>

        <div className="mt-8 lg:mt-10">
          <SoundCards audience={audience} />
        </div>

        {setup === 'loading' ? (
          <div className="mt-16 space-y-3" aria-busy="true">
            <span className="sr-only" role="status">
              Loading the services…
            </span>
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="skeleton h-32 !rounded-[20px]" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="mt-14">
            <p>{setup !== 'ready' ? 'The list of sessions will appear here soon.' : 'No sessions are open for online booking right now.'}</p>
            {phone && (
              <a href={telHref(phone)} className="btn-secondary mt-4">
                <Phone size={16} aria-hidden="true" /> Call {phone} to book
              </a>
            )}
          </div>
        ) : (
          <>
            {fits.length > 0 && <Sessions title={`Sessions for ${AUDIENCE_LABEL[audience]}`} list={fits} />}
            {others.length > 0 && <Sessions title={fits.length ? `For ${AUDIENCE_LABEL[other]}` : `Sessions for ${AUDIENCE_LABEL[other]}`} list={others} quiet={fits.length > 0} />}
          </>
        )}
      </div>
    </section>
  )
}

function Sessions({ title, list, quiet = false }: { title: string; list: Service[]; quiet?: boolean }) {
  const { requestBooking } = useBookingIntent()
  return (
    <div className={quiet ? 'mt-10 lg:mt-12' : 'mt-14 lg:mt-20'}>
      <h3 className={quiet ? 'text-[24px] sm:text-[28px]' : 'text-[32px] sm:text-[44px]'}>{title}</h3>
      <ul className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
        {list.map((s, i) => {
          const fit = fitOf(s)
          return (
            <li key={s.id} className="grid grid-cols-[4.75rem_minmax(0,1fr)] overflow-hidden rounded-[20px] border border-line bg-paper sm:grid-cols-[8.5rem_minmax(0,1fr)] lg:grid-cols-[10rem_minmax(0,1fr)]">
              <p className={`tnum flex flex-col justify-center pl-4 font-display font-medium leading-none sm:pl-6 lg:pl-8 ${EDGE[fit]}`} style={{ clipPath: CUTS[i % CUTS.length] }}>
                <span className={`sm:text-[56px] ${s.duration_minutes > 99 ? 'text-[28px]' : 'text-[34px]'}`}>{s.duration_minutes}</span>
                <span className="mt-1 text-[16px] sm:text-[20px]">min</span>
              </p>
              <div className="grid grid-cols-1 gap-x-8 gap-y-4 p-5 pl-4 sm:p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center lg:px-8 lg:py-7">
                <div className="min-w-0">
                  <h4 className="break-words text-[23px] max-sm:[&_*]:!whitespace-normal sm:text-[28px]">
                    <ServiceName name={s.name} />
                  </h4>
                  {s.description && <p className="mt-2 max-w-[40rem] text-pretty text-[16px] leading-[1.5] text-ink-muted sm:text-[17px]">{s.description}</p>}
                  <p className="mt-3 flex items-center gap-2 text-[15px] font-semibold">
                    <FitShape fit={fit} className="h-[18px] w-[18px]" />
                    {fitLabel(s)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-4 md:flex-nowrap md:justify-end md:gap-x-5">
                  <p className="tnum whitespace-nowrap font-display text-[24px] font-medium leading-none sm:text-[30px] md:text-right">{formatFee(s.price) ?? <span className="text-[16px] sm:text-[17px]">Price on request</span>}</p>
                  <button type="button" onClick={() => requestBooking({ serviceId: s.id })} className="btn-primary h-12 min-w-[6rem] px-6 max-[374px]:w-full lg:h-[52px] lg:min-w-[7rem]" aria-label={`Book ${s.name}`}>
                    Book
                  </button>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
