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

/** A big round of paper, cut by hand with scissors: many short straight snips, never a perfect circle. */
export function PaperSun({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  const points = Array.from({ length: 30 }, (_, i) => {
    const a = (i / 30) * Math.PI * 2
    const r = 98 + [1.4, -0.6, 0.8, -1.4, 0.4][i % 5]
    return `${(100 + r * Math.cos(a)).toFixed(1)},${(100 + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden="true" focusable="false">
      <polygon points={points} />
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
