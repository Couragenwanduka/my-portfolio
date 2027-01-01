import SectionHead from './section-head'

const photos = [
  { src: '/me/sunset.jpg', alt: 'Courage laughing at sunset, a striped jumper over a red shirt', caption: 'Golden hour. Laptop closed.' },
  { src: '/me/close-up.jpg', alt: 'Close-up of Courage in a cap and a checked collar', caption: 'The face I make reading a stack trace.' },
  { src: '/me/mirror.jpg', alt: 'Mirror selfie of Courage in a checked shirt', caption: 'Checked shirt, checked PR.' },
]

const OffTheClock = () => (
  <section id="me" className="mx-auto max-w-6xl px-5 py-28 md:py-36">
    <SectionHead
      index="06"
      kicker="Off the clock"
      title={
        <>
          The person behind the pull requests.{' '}
          <span className="font-serif font-normal text-mute italic">Hi.</span>
        </>
      }
      aside="I build things people use every day, so I like you knowing who is on the other side of the screen."
    />

    {/* A snap-scrolling row on phones, a staggered row of three from md up */}
    <ul className="reveal -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
      {photos.map((p, i) => (
        <li key={p.src} className={`w-[78%] shrink-0 snap-center md:w-auto ${i === 1 ? 'md:translate-y-10' : ''}`}>
          <figure>
            <div className="overflow-hidden rounded-3xl border border-line bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03] motion-reduce:transition-none motion-reduce:hover:scale-100"
              />
            </div>
            <figcaption className="mt-3 font-mono text-xs text-mute">{p.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </section>
)

export default OffTheClock
