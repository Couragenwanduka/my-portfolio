'use client'

import { useState } from 'react'
import { caseFiles } from './data'
import SectionHead from './section-head'

const CaseFiles = () => {
  const [active, setActive] = useState(0)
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

      <div className="reveal grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div role="tablist" aria-label="Case files" className="flex flex-col gap-2">
          {caseFiles.map((f, i) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={`group spot flex items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                i === active ? 'border-ok/40 bg-raise' : 'border-line bg-panel/40 hover:bg-panel'
              }`}
            >
              <span className={`font-mono text-xs ${i === active ? 'text-ok' : 'text-mute'}`}>{f.id}</span>
              <span className="flex-1">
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

          <h3 className="mt-6 text-2xl leading-tight font-semibold tracking-tight md:text-[2rem]">{c.title}</h3>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] tracking-widest text-warn uppercase">The problem</p>
              <p className="mt-3 leading-relaxed text-mute">{c.problem}</p>
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-widest text-ok uppercase">What I did</p>
              <ul className="mt-3 space-y-2.5">
                {c.actions.map((a) => (
                  <li key={a} className="flex gap-3 leading-relaxed text-fg/90">
                    <span className="mt-2.5 size-1 shrink-0 rounded-full bg-ok" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-ok/20 bg-ok/[0.06] p-5">
            <p className="font-mono text-[11px] tracking-widest text-ok uppercase">Outcome</p>
            <p className="mt-2 text-lg font-medium">{c.outcome}</p>
          </div>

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
