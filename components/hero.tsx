'use client'

import { useEffect, useState } from 'react'
import NetworkCanvas from './network-canvas'
import { availability, caseFiles, contact } from './data'

const lines = [
  'interface → api → database',
  'multi-tenant saas, rbac, real-time',
  'production rescue: found the backdoor',
  'led 20 devs, +40% engagement',
]

const Typer = () => {
  const [i, setI] = useState(0)
  const [text, setText] = useState(lines[0])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let n = 0
    let deleting = false
    let line = 0
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      const full = lines[line]
      if (!deleting) {
        n++
        setText(full.slice(0, n))
        if (n === full.length) {
          deleting = true
          timer = setTimeout(tick, 2200)
          return
        }
      } else {
        n--
        setText(full.slice(0, n))
        if (n === 0) {
          deleting = false
          line = (line + 1) % lines.length
          setI(line)
        }
      }
      timer = setTimeout(tick, deleting ? 22 : 48)
    }
    timer = setTimeout(tick, 2600)
    setText('')
    return () => clearTimeout(timer)
  }, [])

  return (
    <p className="font-mono text-[13px] text-mute sm:text-sm" aria-label={lines.join(', ')}>
      <span className="text-ok">~/courage</span> <span className="text-mute/60">[{i + 1}/4]</span> ${' '}
      <span className="text-fg">{text}</span>
      <span className="caret ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[2px] bg-ok" />
    </p>
  )
}

const Hero = () => (
  <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16">
    <div className="absolute inset-0 opacity-90 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]">
      <NetworkCanvas />
    </div>
    <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-ok/10 blur-[140px]" />

    <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.25fr_0.75fr]">
      <div>
        <div className="reveal mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-panel/70 py-1.5 pr-4 pl-2 text-xs text-mute backdrop-blur">
          <span className="flex items-center gap-2 rounded-full bg-ok/10 px-2.5 py-1 font-mono text-ok">
            <span className="pulse size-1.5 rounded-full bg-ok" />
            OPERATIONAL
          </span>
          Abuja, Nigeria · WAT (UTC+1), working hours overlap CET
        </div>

        <h1
          className="reveal text-[clamp(3rem,9vw,7.4rem)] leading-[0.9] font-semibold tracking-[-0.045em]"
          style={{ '--d': '80ms' } as React.CSSProperties}
        >
          Software that
          <br />
          <span className="font-serif font-normal tracking-[-0.02em] text-ok italic">stays up</span>{' '}
          <span className="text-mute/70">when</span>
          <br />
          it matters.
        </h1>

        <p
          className="reveal mt-8 max-w-xl text-lg leading-relaxed text-mute sm:text-xl"
          style={{ '--d': '160ms' } as React.CSSProperties}
        >
          I&apos;m <span className="text-fg">Courage Nduka</span>, a full stack engineer. I build products from
          the screen to the database, and I get called in when production breaks.
        </p>

        <p
          className="reveal mt-4 flex items-center gap-2 text-sm text-fg/90"
          style={{ '--d': '190ms' } as React.CSSProperties}
        >
          <span className="pulse size-2 shrink-0 rounded-full bg-ok" />
          {availability}
        </p>

        <div className="reveal mt-6" style={{ '--d': '220ms' } as React.CSSProperties}>
          <Typer />
        </div>

        <div className="reveal mt-10 flex flex-wrap gap-3" style={{ '--d': '280ms' } as React.CSSProperties}>
          <a
            href="#cases"
            className="group inline-flex items-center gap-2 rounded-2xl bg-ok px-6 py-4 font-medium text-ink transition hover:shadow-[0_0_40px_rgba(61,255,168,0.45)]"
          >
            See the proof
            <span className="transition-transform group-hover:translate-y-0.5">↓</span>
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-2xl border border-line bg-panel/60 px-6 py-4 font-medium backdrop-blur transition hover:border-fg/30"
          >
            Start a project
          </a>
        </div>
      </div>

      <div className="reveal relative mx-auto w-full max-w-sm" style={{ '--d': '200ms' } as React.CSSProperties}>
        <div className="spot overflow-hidden rounded-[28px] border border-line bg-panel/80 backdrop-blur">
          <div className="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-[11px] text-mute">
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-white/10" />
              <span className="size-2.5 rounded-full bg-white/10" />
              <span className="size-2.5 rounded-full bg-white/10" />
            </span>
            courage.nduka
          </div>
          <div className="relative aspect-[4/4.2] bg-gradient-to-b from-raise to-panel">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/portrait.svg"
              alt="Courage Nduka"
              className="absolute inset-x-0 bottom-0 mx-auto h-[96%] w-auto object-contain object-bottom"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-panel to-transparent" />
          </div>
          <dl className="grid grid-cols-2 gap-px border-t border-line bg-line font-mono text-[11px]">
            {[
              ['role', 'Full Stack Engineer'],
              ['since', 'Dec 2023, no gaps'],
              ['now', 'CMS · SeamFlex'],
              ['ships', 'web · mobile · api'],
            ].map(([k, v]) => (
              <div key={k} className="bg-panel px-4 py-3">
                <dt className="text-mute">{k}</dt>
                <dd className="mt-0.5 text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <a
          href="#case-punch"
          className="absolute top-16 -left-10 hidden rounded-2xl border border-line bg-ink/90 px-4 py-3 font-mono text-[11px] shadow-2xl backdrop-blur transition hover:border-ok/40 sm:block"
        >
          <span className="text-mute">incident {caseFiles.find((f) => f.slug === 'punch')?.id}</span>
          <span className="ml-3 rounded bg-ok/15 px-1.5 py-0.5 text-ok">resolved</span>
        </a>
      </div>
    </div>

    <a
      href="#proof"
      className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 font-mono text-[11px] tracking-widest text-mute uppercase md:block"
    >
      scroll
    </a>
  </section>
)

export default Hero
