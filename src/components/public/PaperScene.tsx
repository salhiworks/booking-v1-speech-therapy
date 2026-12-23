/** The cut-paper pieces of the picture: the boat, the low sun and the water. All decorative, all flat. */

/** A paper boat from four flat shapes: two sides of the sail, two sides of the hull. */
export function PaperBoat({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 440" className={className} aria-hidden="true" focusable="false">
      <path className="fill-paper" d="M302 14 304 352 128 352Z" />
      <path className="fill-sunflower" d="M302 14 478 352 304 352Z" />
      <path className="fill-tomato" d="M16 204 304 320 304 440 122 440Z" />
      <path className="fill-tomato-fold" d="M586 196 304 320 304 440 486 440Z" />
    </svg>
  )
}

/** A big round of paper, cut by hand: never a perfect circle. */
export function PaperSun({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <path d="M197.8 111.4Q196.3 129.8 186.3 145.1Q176.4 160.5 163.4 173.2Q150.5 185.8 133.4 192.8Q116.3 199.7 98.1 197.7Q79.8 195.7 62.9 189.4Q45.9 183.1 33.6 169.9Q21.3 156.7 11.9 141Q2.5 125.4 2.8 107.1Q3.2 88.8 7.6 71.2Q11.9 53.6 22.8 38.7Q33.7 23.8 50.2 15.9Q66.8 8 84.5 4.4Q102.3 0.8 119.7 5.6Q137.1 10.4 153.3 18.7Q169.6 27.1 178.9 42.8Q188.2 58.6 193.8 75.8Q199.4 93.1 197.8 111.4Z" />
    </svg>
  )
}

const WIDTH = 4200

/** One strip of paper water with a hand-cut top edge. It is wider than any screen and sits centred. */
export function PaperWater({ className = '', height, step = 220, swell = 26, shift = 0 }: { className?: string; height: number; step?: number; swell?: number; shift?: number }) {
  const rise = [1, 0.78, 0.94, 0.7, 0.88]
  let d = `M${-shift} ${swell}`
  for (let x = -shift, i = 0; x < WIDTH; x += step, i++) {
    const top = swell - swell * rise[i % rise.length]
    d += ` C${x + step * 0.22} ${swell} ${x + step * 0.28} ${top} ${x + step * 0.5} ${top} S${x + step * 0.78} ${swell} ${x + step} ${swell}`
  }
  d += ` V${height} H${-shift} Z`
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${height}`}
      width={WIDTH}
      height={height}
      className={`pointer-events-none absolute left-1/2 max-w-none -translate-x-1/2 ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  )
}
