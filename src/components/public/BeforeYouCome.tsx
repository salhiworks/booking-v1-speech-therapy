import { images } from '@/data/images'

/** The first visit, page by page. Plain, honest and easy for the owner to edit here. */
const PAGES = [
  { title: 'Say hello', body: 'The therapist meets you first. A child can choose a toy or a book before anything else happens.' },
  { title: 'Listen, play or talk', body: 'With a child, that is mostly play, with a parent or guardian nearby. With an adult, it is a conversation.' },
  { title: 'Hear what the therapist noticed', body: 'In plain words, with time to ask questions.' },
  { title: 'Agree on a first small goal', body: 'One thing to work on next. Or you may hear that no sessions are needed.' },
]

const NOTES = [
  { title: 'Booking for a child', body: 'A parent or guardian fills in the form with their own contact details. We only need the child’s first name and age.' },
  { title: 'Booking for yourself', body: 'Tell us the easiest way to reach you. If phone calls are hard, say so in the notes.' },
]

export function BeforeYouCome() {
  return (
    <section id="before" aria-labelledby="before-title" className="scroll-mt-[72px] bg-sunflower">
      <div className="wrap py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 items-end gap-x-10 md:grid-cols-2">
          <div className="md:pb-20 lg:pb-28">
            <h2 id="before-title" className="text-[44px] leading-[1] sm:text-[64px] lg:text-[96px]">
              The first visit
            </h2>
            <p className="mt-4 max-w-[26rem] text-[17px] sm:text-[20px] sm:leading-[1.5]">Four short pages, so nobody has to guess what happens.</p>
          </div>
          {/* The photo is tucked behind the book. */}
          <img
            src={images.letters.src}
            srcSet={images.letters.srcSet}
            sizes="(min-width: 1216px) 556px, (min-width: 768px) 46vw, 92vw"
            alt={images.letters.alt}
            width={1200}
            height={1200}
            loading="lazy"
            decoding="async"
            className="-mb-6 mt-8 aspect-[4/3] w-full rounded-[20px] object-cover md:-mb-10 md:mt-0 md:aspect-[5/4]"
          />
        </div>

        <ol className="sheet relative grid grid-cols-1 rounded-[20px] bg-paper sm:grid-cols-2 lg:grid-cols-4">
          {PAGES.map((p, i) => (
            <li
              key={p.title}
              className={`relative flex flex-col p-6 sm:min-h-[17rem] sm:p-8 sm:pb-6 lg:min-h-[21rem] ${i > 0 ? 'border-t border-line sm:border-t-0' : ''} ${i > 1 ? 'sm:border-t lg:border-t-0' : ''} ${i % 2 ? 'sm:border-l' : ''} ${i === 2 ? 'lg:border-l' : ''} sm:border-line`}
            >
              <h3 className="text-balance text-[26px] sm:text-[28px]">{p.title}</h3>
              <p className="mt-3 text-pretty text-[17px] leading-[1.55] text-ink-muted max-sm:pr-9">{p.body}</p>
              {/* The page number, in the outer corner as in a printed book. */}
              <p className={`font-display text-[22px] font-medium leading-none max-sm:absolute max-sm:bottom-6 max-sm:right-6 sm:mt-auto sm:pt-5 ${i % 2 ? 'sm:text-right' : ''}`} aria-hidden="true">
                {i + 1}
              </p>
              {/* The fold in the middle of the book, between pages 2 and 3. */}
              {(i === 1 || i === 2) && <span className={`absolute inset-y-0 hidden w-5 bg-ink/[0.045] lg:block ${i === 1 ? 'right-0' : 'left-0'}`} aria-hidden="true" />}
            </li>
          ))}
        </ol>

        <dl className="mt-12 grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-2 lg:mt-16">
          {NOTES.map((n) => (
            <div key={n.title}>
              <dt className="font-display text-[22px] font-medium leading-tight sm:text-[24px]">{n.title}</dt>
              <dd className="mt-2 max-w-[32rem]">{n.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
