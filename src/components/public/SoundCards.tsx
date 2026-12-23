import { AUDIENCE_LABEL, type Audience } from '@/lib/audience'

/** A word with its sound marked: the letters between [ and ] are underlined. */
interface Sound {
  sound: string
  child: string
  adult: string
  card: string
  paper: string
  /** The cut-paper shape on a 200 × 200 card, and how it moves when the words change. */
  shape: string
  turn: string
}

/** Change a sound or its two example words here. Mark the sound in the word with [ ]. */
const SOUNDS: Sound[] = [
  { sound: 's', child: '[s]un', adult: '[s]entence', card: 'bg-sunflower', paper: 'fill-paper', turn: 'rotate(74deg) scale(1.04)', shape: 'M180.1 75.5Q181.5 91.3 172.9 105.3Q164.3 119.2 150.9 129.9Q137.6 140.6 119.8 144.8Q102 149.1 84.3 145Q66.6 140.9 51.8 131.8Q37 122.7 29.2 108.5Q21.3 94.3 19.9 78.5Q18.5 62.7 27.1 48.7Q35.7 34.8 49.1 24.1Q62.4 13.4 80.2 9.2Q98 4.9 115.7 9Q133.4 13.1 148.2 22.2Q163 31.3 170.8 45.5Q178.7 59.7 180.1 75.5Z' },
  { sound: 'r', child: '[r]ain', adult: '[r]ecipe', card: 'bg-tomato', paper: 'fill-sunflower', turn: 'scaleX(-1)', shape: 'M-40 240V104C6 52 58 34 104 40S196 80 240 150V240Z' },
  { sound: 'th', child: '[th]umb', adult: '[Th]ursday', card: 'bg-sky', paper: 'fill-paper', turn: 'scaleY(-1) translateY(26%)', shape: 'M10 32 190 14 184 132 20 146Z' },
  { sound: 'k', child: '[k]ite', adult: '[k]itchen', card: 'bg-sunflower', paper: 'fill-tomato', turn: 'rotate(90deg) translate(-9%, 0)', shape: 'M104 -14 188 70 100 156 12 68Z' },
  { sound: 'l', child: '[l]eaf', adult: '[l]ibrary', card: 'bg-tomato', paper: 'fill-sky', turn: 'rotate(90deg) translate(-10%, 0)', shape: 'M58 -10 146 -10 140 210 50 210Z' },
]

function Marked({ word }: { word: string }) {
  const m = word.match(/^(.*?)\[(.+?)\](.*)$/)
  if (!m) return <>{word}</>
  return (
    <>
      {m[1]}
      <u>{m[2]}</u>
      {m[3]}
    </>
  )
}

/** "A child" or "An adult": a real pair of radio buttons, drawn as two paper tabs. */
export function AudienceChoice({ audience, onChange }: { audience: Audience; onChange: (a: Audience) => void }) {
  return (
    <fieldset className="shrink-0">
      <legend className="sr-only">Who is the session for?</legend>
      <div className="grid grid-cols-2 gap-3">
        {(['child', 'adult'] as const).map((a) => (
          <label key={a} className="relative block cursor-pointer">
            <input type="radio" name="audience" value={a} checked={audience === a} onChange={() => onChange(a)} className="peer sr-only" />
            <span className="flex min-h-[60px] items-center justify-center whitespace-nowrap rounded-[16px] border-2 border-primary bg-paper px-5 font-display text-[22px] font-medium text-link transition-colors duration-150 hover:bg-primary-tint peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-focus sm:min-w-[11rem] sm:text-[26px] lg:min-h-[68px]">
              {AUDIENCE_LABEL[a].charAt(0).toUpperCase() + AUDIENCE_LABEL[a].slice(1)}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

/** The signature: five sounds on cut paper. The sound stays; the word under it is a child’s or an adult’s. */
export function SoundCards({ audience }: { audience: Audience }) {
  return (
    <ul className="grid grid-cols-6 gap-3 sm:gap-4 md:grid-cols-5 lg:gap-5" aria-label={`Five sounds, each in a word for ${AUDIENCE_LABEL[audience]}`}>
      {SOUNDS.map((s, i) => {
        const word = s[audience]
        return (
          <li key={s.sound} className={`${i < 3 ? 'col-span-2' : 'col-span-3'} md:col-span-1`}>
            <div className={`sound-card ${s.card} ${i < 3 ? '' : 'max-md:aspect-[3/2]'}`}>
              <svg viewBox="0 0 200 200" preserveAspectRatio="none" className={`sound-paper ${s.paper}`} style={{ transform: audience === 'adult' ? s.turn : undefined }} aria-hidden="true" focusable="false">
                <path d={s.shape} />
              </svg>
              <span className={`sound-letter ${s.sound.length > 1 ? 'is-pair' : ''} ${i < 3 ? '' : 'max-md:!text-[46cqw]'}`}>{s.sound}</span>
              <span className="sr-only"> as in </span>
              <span className={`sound-word ${i < 3 ? '' : 'max-md:pb-[4%]'}`}>
                <Marked word={word} />
              </span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
