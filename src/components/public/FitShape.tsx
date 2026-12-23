import type { Fit } from '@/lib/audience'

/** Who a session is for, as a small cut-paper shape. Always beside the same thing in words. */
export function FitShape({ fit, className = 'h-5 w-5' }: { fit: Fit; className?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={`shrink-0 ${className}`} aria-hidden="true" focusable="false">
      {fit === 'both' && <path className="fill-sunflower" d="M14.4 1.2 20.8 3.3 25.9 8.6 26.8 15 24.2 21.6 18.6 26 12 26.8 5.6 24 1.6 18.4 1.3 11.8 4.4 5.6 9.4 2Z" />}
      {fit === 'child' && <path className="fill-tomato" d="M14.6 1.4 27 25.2 1.2 26.4Z" />}
      {fit === 'adult' && <path className="fill-sky" d="M2.6 2 26 3.4 25 26.2 1.6 25Z" />}
    </svg>
  )
}
