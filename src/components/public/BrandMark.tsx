/** The mark: a folded paper triangle on a short wave. The wave takes the text colour. Decorative: the name beside it is the label. */
export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path className="fill-sunflower" d="M20 3 20 28 5.5 28Z" />
      <path className="fill-tomato" d="M20 3 34.5 28 20 28Z" />
      <path d="M3 34.5c3.4 0 5.1-2.6 8.5-2.6s5.1 2.6 8.5 2.6 5.1-2.6 8.5-2.6 5.1 2.6 8.5 2.6" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
