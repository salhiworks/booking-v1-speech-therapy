import type { Fit } from '@/lib/audience'

/** Who a session is for, as a small cut-paper shape. Always beside the same thing in words. */
export function FitShape({ fit, className = 'h-5 w-5' }: { fit: Fit; className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false">
      {fit === 'both' && <path className="fill-sunflower" d="M27.1 12.9Q27.4 16.7 25.4 19.9Q23.3 23.1 20.2 25.1Q17.1 27.2 13.2 27.1Q9.4 27 6.5 24.5Q3.6 22 2 18.6Q0.4 15.2 1.4 11.6Q2.5 7.9 4.9 5.1Q7.3 2.2 11.1 1.2Q14.8 0.2 18.3 1.8Q21.7 3.4 24.2 6.2Q26.7 9 27.1 12.9Z" />}
      {fit === 'child' && <path className="fill-tomato" d="M14.6 1.4 27 25.2 1.2 26.4Z" />}
      {fit === 'adult' && <path className="fill-sky" d="M2.6 2 26 3.4 25 26.2 1.6 25Z" />}
    </svg>
  )
}
