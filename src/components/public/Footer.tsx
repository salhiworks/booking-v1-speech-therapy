import { Link } from 'react-router-dom'
import { useBusinessIdentity } from '@/hooks/useBusiness'
import { useWeek } from '@/hooks/useWeek'
import { mapsHref, telHref } from '@/lib/links'
import { SITE } from '@/config'
import { AddressLines } from './AddressLines'
import { PaperBoat, PaperWater } from './PaperScene'

/** The last page: the same water, and the boat further out. Contact, hours and the owner’s sign-in. */
export function Footer() {
  const { groups } = useWeek()
  const { name, phone, email, address } = useBusinessIdentity()
  const link = 'inline-flex min-h-[44px] items-center underline-offset-4 hover:underline'
  return (
    <footer className="on-sea relative bg-primary text-on-primary">
      <div className="pointer-events-none absolute inset-x-0 bottom-full h-[17rem] overflow-hidden" aria-hidden="true">
        <PaperWater className="-bottom-px fill-sky-fold" height={92} step={260} swell={24} shift={90} />
        <div className="wrap relative h-full">
          <PaperBoat className="absolute bottom-[-6px] right-8 w-[190px] sm:right-[12%] sm:w-[250px]" />
        </div>
        <PaperWater className="-bottom-px fill-primary" height={34} step={230} swell={26} />
      </div>
      <div className="wrap pb-8 pt-10 lg:pt-14">
        <p className="max-w-[14em] text-balance break-words font-display text-[40px] font-medium leading-[1.02] sm:text-[60px] lg:text-[76px]">{name || SITE.fallbackName}</p>
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-6 text-[17px] sm:grid-cols-2 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,5fr)]">
          {address && (
            <a href={mapsHref(address)} target="_blank" rel="noreferrer" className={`${link} !items-start break-words pt-2`}>
              <span>
                <AddressLines address={address} />
                <span className="sr-only"> (opens Google Maps in a new tab)</span>
              </span>
            </a>
          )}
          {(phone || email) && (
            <div className="flex flex-col items-start">
              {phone && (
                <a href={telHref(phone)} className={`tnum ${link}`}>
                  {phone}
                </a>
              )}
              {email && (
                <a href={`mailto:${email}`} className={`${link} break-all`}>
                  {email}
                </a>
              )}
            </div>
          )}
          {groups.length > 0 && (
            <ul className="space-y-2 pt-2 sm:max-lg:col-span-2">
              {groups.map((g) => (
                <li key={g.label} className="flex flex-wrap justify-between gap-x-6">
                  <span>{g.label}</span>
                  <span className="tnum">{g.hours}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 border-t border-on-primary/30 pt-4 text-[15px]">
          <p>
            © {new Date().getFullYear()} {name || SITE.fallbackName}
          </p>
          <Link to="/admin" className={link}>
            Owner sign-in
          </Link>
        </div>
      </div>
    </footer>
  )
}
