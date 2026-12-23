import type { Service } from '@/types/database'

/** Who the visitor is booking for. */
export type Audience = 'child' | 'adult'
/** Who a session is for. */
export type Fit = Audience | 'both'

export const AUDIENCE_LABEL: Record<Audience, string> = { child: 'a child', adult: 'an adult' }
const FIT_LABEL: Record<Fit, string> = { child: 'For a child', adult: 'For an adult', both: 'For a child or an adult' }

const CHILD = /\b(child|children|kids?|toddlers?|teens?|teenagers?|parents?)\b/i
const ADULT = /\badults?\b/i

/**
 * Read from the session’s name, so the owner only has to name it in the dashboard: "Child Session" is for a
 * child, "Adult Session" for an adult, and a name with neither word (or both) is for either.
 */
export function fitOf(service: Pick<Service, 'name'>): Fit {
  const child = CHILD.test(service.name)
  const adult = ADULT.test(service.name)
  if (child === adult) return 'both'
  return child ? 'child' : 'adult'
}

/** Who a session is for, in words. A session named for parents says so. */
export function fitLabel(service: Pick<Service, 'name'>): string {
  const fit = fitOf(service)
  return fit === 'child' && /\bparents?\b/i.test(service.name) ? 'For a parent or guardian' : FIT_LABEL[fit]
}

/**
 * The sessions that fit (the ones for everyone first), then the rest. Every session is in exactly one of the
 * two lists, and the owner’s order is kept inside each group.
 */
export function splitByAudience(services: Service[], audience: Audience) {
  const fits = [...services.filter((s) => fitOf(s) === 'both'), ...services.filter((s) => fitOf(s) === audience)]
  return { fits, others: services.filter((s) => !fits.includes(s)) }
}

/** A session made for starting with, by its name ("First Conversation", "Free Intro Call"). Null if there is none. */
export function firstStep(services: Service[]): Service | null {
  return services.find((s) => /\b(first|intro|introduction|introductory|initial|discovery)\b/i.test(s.name)) ?? null
}
