'use client'

import { useEffect, useRef, useState } from 'react'
import { earlier, products, repos, type Product } from './data'
import SectionHead from './section-head'

const filters = ['All', 'Own builds', 'CMS', 'SeamFlex'] as const
type Filter = (typeof filters)[number]
const matches = (p: Product, f: Filter) =>
  f === 'All' || (f === 'Own builds' ? !p.org : p.org === f)

const Card = ({ p, big, onWatch }: { p: Product; big?: boolean; onWatch: (p: Product) => void }) => (
  <article
    className={`spot group flex flex-col overflow-hidden rounded-3xl border border-line bg-panel transition hover:border-fg/20 ${
      big ? 'md:col-span-2' : ''
    }`}
  >
    <div
      className={`relative overflow-hidden bg-raise ${big ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}
      style={p.bg ? { background: p.bg } : undefined}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={encodeURI(p.image)}
        alt={`${p.title} screenshot`}
        loading="lazy"
        className={`h-full w-full transition duration-700 group-hover:scale-[1.04] ${p.fit === 'contain' ? 'object-contain' : 'object-cover object-top'}`}
      />
      {p.video && (
        // A silent walkthrough over the still; hidden for people who ask for less motion.
        <video
          src={p.video}
          poster={encodeURI(p.image)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${p.title} walkthrough`}
          className="absolute inset-0 h-full w-full object-cover object-top motion-reduce:hidden"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" />
      {p.demo && (
        <button
          onClick={() => onWatch(p)}
          aria-label={`Watch the ${p.title} demo`}
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-ink/80 text-ok ring-1 ring-ok/40 backdrop-blur transition group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor" aria-hidden>
              <path d="M7 4.5v15l12.5-7.5z" />
            </svg>
          </span>
        </button>
      )}
      <div className="absolute top-4 left-4 flex gap-2 font-mono text-[11px]">
        <span className="rounded-lg bg-ink/80 px-2.5 py-1 text-mute backdrop-blur">
          {p.org ? `${p.org} · ${p.kind}` : p.kind}
        </span>
        {p.status && (
          <span
            className={`flex items-center gap-1.5 rounded-lg bg-ink/80 px-2.5 py-1 backdrop-blur ${
              p.status === 'Live' ? 'text-ok' : 'text-warn'
            }`}
          >
            <span className={`size-1.5 rounded-full ${p.status === 'Live' ? 'bg-ok' : 'bg-warn'}`} />
            {p.status === 'Live' ? 'Live' : 'In staging'}
          </span>
        )}
      </div>
    </div>
    <div className="flex flex-1 flex-col gap-4 p-6">
      <div>
        <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
        <p className="mt-1.5 text-mute">{p.blurb}</p>
      </div>
      <div className="mt-auto flex flex-wrap gap-2">
        {p.demo && (
          <button
            onClick={() => onWatch(p)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-ok/40 px-3 py-1.5 text-sm text-ok transition hover:bg-ok/10"
          >
            Watch demo <span aria-hidden>▶</span>
          </button>
        )}
        {p.caseFile && (
          <a
            href={`#case-${p.caseFile}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-1.5 text-sm transition hover:border-ok/50 hover:text-ok"
          >
            Case file <span aria-hidden>↑</span>
          </a>
        )}
        {p.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-1.5 text-sm transition hover:border-ok/50 hover:text-ok"
          >
            {l.label} <span aria-hidden>↗</span>
          </a>
        ))}
      </div>
    </div>
  </article>
)

// The full walkthrough, with sound and controls. Esc, the close button or a click
// outside the video closes it.
const DemoPlayer = ({ p, onClose }: { p: Product; onClose: () => void }) => {
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    close.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [onClose])
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${p.title} demo`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur"
    >
      <div onClick={(e) => e.stopPropagation()} className="relative flex max-h-full flex-col items-end gap-3">
        <button
          ref={close}
          onClick={onClose}
          className="rounded-xl border border-line px-3 py-1.5 text-sm text-mute transition hover:text-fg"
        >
          Close ✕
        </button>
        <video
          src={p.demo}
          poster={encodeURI(p.image)}
          controls
          autoPlay
          playsInline
          className="max-h-[calc(100vh-6rem)] w-auto max-w-full rounded-2xl border border-line bg-black"
        />
      </div>
    </div>
  )
}

const Work = () => {
  const [f, setF] = useState<Filter>('All')
  const [watching, setWatching] = useState<Product | null>(null)
  const list = products.filter((p) => matches(p, f))

  return (
    <section id="work" className="border-t border-line bg-panel/30 py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          index="04"
          kicker="Shipped"
          title={
            <>
              Real products, <span className="font-serif font-normal text-ok italic">real users.</span>
            </>
          }
          aside={
            <div className="flex flex-wrap gap-2">
              {filters.map((x) => (
                <button
                  key={x}
                  onClick={() => setF(x)}
                  className={`rounded-xl px-3.5 py-2 text-sm transition ${
                    f === x ? 'bg-fg text-ink' : 'border border-line text-mute hover:text-fg'
                  }`}
                >
                  {x}
                </button>
              ))}
            </div>
          }
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Card key={p.title} p={p} big={i === 0} onWatch={setWatching} />
          ))}
        </div>

        <p className="reveal mt-8 font-mono text-xs leading-relaxed text-mute">
          <span className="text-fg">Earlier builds:</span>{' '}
          {earlier.map((e, i) => (
            <span key={e.title}>
              {i > 0 && ' · '}
              {e.title}
              {e.links.map((l) => (
                <span key={l.href}>
                  {' '}
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-ok">
                    {l.label}
                  </a>
                </span>
              ))}
            </span>
          ))}
        </p>

        <div className="reveal mt-16 overflow-hidden rounded-3xl border border-line bg-ink">
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <p className="font-mono text-sm">
              <span className="text-ok">$</span> ls ~/open-source
            </p>
            <a
              href="https://github.com/Couragenwanduka"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-mute hover:text-ok"
            >
              github.com/Couragenwanduka ↗
            </a>
          </div>
          {repos.map((r) => (
            <a
              key={r.name}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-1 border-b border-line px-6 py-4 transition last:border-b-0 hover:bg-panel md:grid-cols-[240px_260px_1fr_24px] md:items-center"
            >
              <span className="font-mono text-sm text-fg group-hover:text-ok">{r.name}</span>
              <span className="font-mono text-xs text-mute">{r.lang}</span>
              <span className="text-sm text-mute">{r.desc}</span>
              <span className="hidden text-mute transition group-hover:translate-x-1 group-hover:text-ok md:block">
                →
              </span>
            </a>
          ))}
        </div>
      </div>
      {watching && <DemoPlayer p={watching} onClose={() => setWatching(null)} />}
    </section>
  )
}

export default Work
