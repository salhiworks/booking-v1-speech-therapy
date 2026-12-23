/** The cut-paper pieces of the picture: the boat, the low sun and the water. All decorative, all flat. */

/** A paper boat from four flat shapes: two sides of the sail, two sides of the hull. */
export function PaperBoat({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 440" className={className} aria-hidden="true" focusable="false">
      <path className="fill-paper" d="M302 14 304 352 128 352Z" />
      <path className="fill-primary-tint" d="M302 14 478 352 304 352Z" />
      <path className="fill-tomato" d="M16 204 304 320 304 440 122 440Z" />
      <path className="fill-tomato-fold" d="M586 196 304 320 304 440 486 440Z" />
    </svg>
  )
}

/** A big round of paper, cut by hand: never a perfect circle. */
export function PaperSun({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <path d="M196.9 95.6Q198.4 114.9 191.3 132.8Q184.2 150.8 171.7 165.6Q159.3 180.4 141.5 188.1Q123.7 195.8 104.4 197.2Q85.1 198.6 67.2 191.3Q49.3 184 34.7 171.4Q20.2 158.9 11.8 141.4Q3.4 123.9 3.1 104.6Q2.8 85.3 8.6 66.9Q14.5 48.4 27.9 34.5Q41.4 20.6 58.7 11.9Q76 3.2 95.4 3.1Q114.7 3 132.9 9Q151.2 15.1 165.7 28Q180.1 40.9 187.8 58.7Q195.4 76.4 196.9 95.6Z" />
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
