import type { Service } from '@/types/database'

/** Who the visitor is booking for. */
export type Audience = 'child' | 'adult'
/** Who a session is for. */
export type Fit = Audience | 'both'

export const AUDIENCE_LABEL: Record<Audience, string> = { child: 'a child', adult: 'an adult' }
export const FIT_LABEL: Record<Fit, string> = { child: 'For a child', adult: 'For an adult', both: 'For a child or an adult' }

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

/** The sessions that fit, then the rest. Every session is in exactly one of the two lists. */
export function splitByAudience(services: Service[], audience: Audience) {
  const fits = services.filter((s) => fitOf(s) === 'both' || fitOf(s) === audience)
  return { fits, others: services.filter((s) => !fits.includes(s)) }
}

/** A session made for starting with, by its name ("First Conversation", "Free Intro Call"). Null if there is none. */
export function firstStep(services: Service[]): Service | null {
  return services.find((s) => /\b(first|intro|introduction|introductory|initial|discovery)\b/i.test(s.name)) ?? null
}
