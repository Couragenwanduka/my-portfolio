'use client'

import { useEffect, useState } from 'react'
import { caseFiles } from './data'
import SectionHead from './section-head'

const CaseFiles = () => {
  const [active, setActive] = useState(0)

  // Links such as #case-ondoo open that case file.
  useEffect(() => {
    const open = () => {
      const slug = window.location.hash.match(/^#case-(.+)$/)?.[1]
      const i = caseFiles.findIndex((f) => f.slug === slug)
      if (i < 0) return
      setActive(i)
      document.getElementById('cases')?.scrollIntoView({ behavior: 'smooth' })
    }
    open()
    window.addEventListener('hashchange', open)
    return () => window.removeEventListener('hashchange', open)
  }, [])
  const c = caseFiles[active]

  return (
    <section id="cases" className="mx-auto max-w-6xl px-5 py-28 md:py-36">
      <SectionHead
        index="01"
        kicker="Case files"
        title={
          <>
            Not a list of skills. <span className="font-serif font-normal text-mute italic">Receipts.</span>
          </>
        }
        aside="Jobs and builds where something real was on the line. What was wrong, what I did, what changed."
      />

      <div className="reveal grid gap-4 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <div role="tablist" aria-label="Case files" className="flex flex-col gap-2 lg:sticky lg:top-24 lg:self-start">
          {caseFiles.map((f, i) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`group spot flex items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                i === active ? 'border-ok/40 bg-raise' : 'border-line bg-panel/40 hover:bg-panel'
              }`}
            >
              <span className={`font-mono text-xs ${i === active ? 'text-ok' : 'text-mute'}`}>{f.id}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{f.client}</span>
                <span className="block text-sm text-mute">{f.tag}</span>
              </span>
              <span
                className={`text-lg transition-all ${i === active ? 'translate-x-0 text-ok opacity-100' : '-translate-x-2 opacity-0'}`}
              >
                →
              </span>
            </button>
          ))}
        </div>

        <article
          key={c.id}
          role="tabpanel"
          className="spot relative overflow-hidden rounded-3xl border border-line bg-panel p-7 md:p-10"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-ok/10 blur-3xl" />
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="rounded-md border border-line px-2 py-1 text-mute">{c.id}</span>
            <span className="rounded-md bg-ok/10 px-2 py-1 text-ok">● resolved</span>
            <span className="text-mute">{c.client}</span>
          </div>

          <h3 className="mt-6 max-w-3xl text-2xl leading-tight font-semibold tracking-tight md:text-[2rem]">{c.title}</h3>

          <div className="mt-8 max-w-3xl">
            <p className="font-mono text-[11px] tracking-widest text-warn uppercase">The problem</p>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-mute">{c.problem}</p>
          </div>

          <div className="mt-9 max-w-3xl">
            <p className="font-mono text-[11px] tracking-widest text-ok uppercase">What I did</p>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {c.actions.map((a, i) => (
                <li key={a} className="flex gap-4 py-4 leading-relaxed text-fg/90">
                  <span className="w-6 shrink-0 pt-0.5 font-mono text-xs text-ok">{String(i + 1).padStart(2, '0')}</span>
                  <span>{a}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-8 max-w-3xl rounded-2xl border border-ok/20 bg-ok/[0.06] p-5">
            <p className="font-mono text-[11px] tracking-widest text-ok uppercase">Outcome</p>
            <p className="mt-2 text-lg font-medium">{c.outcome}</p>
          </div>

          {c.gallery && (
            <div className="mt-8 max-w-3xl">
              <p className="font-mono text-[11px] tracking-widest text-mute uppercase">{c.gallery.title}</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {c.gallery.items.map((g) => (
                  <figure key={g.src} className="overflow-hidden rounded-2xl border border-line bg-raise">
                    {g.src.endsWith('.mp4') ? (
                      <video
                        src={g.src}
                        poster={g.poster}
                        aria-label={g.alt}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="aspect-[3/4] w-full object-cover motion-reduce:hidden"
                      />
                    ) : null}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.poster ?? g.src}
                      alt={g.alt}
                      loading="lazy"
                      className={`aspect-[3/4] w-full object-cover ${g.src.endsWith('.mp4') ? 'hidden motion-reduce:block' : ''}`}
                    />
                    <figcaption className="px-3 py-2.5 text-xs leading-snug text-mute">{g.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {c.stack.map((s) => (
              <span key={s} className="rounded-lg border border-line px-2.5 py-1 font-mono text-xs text-mute">
                {s}
              </span>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}

export default CaseFiles
