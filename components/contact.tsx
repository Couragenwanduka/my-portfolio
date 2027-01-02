'use client'

import { toast } from 'sonner'
import { availability, contact } from './data'

const Contact = () => {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      toast.success('Email copied')
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden px-5 pt-32 pb-10">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[520px] w-[1000px] -translate-x-1/2 translate-y-1/2 rounded-full bg-ok/15 blur-[160px]" />

      <div className="relative mx-auto max-w-6xl">
        <p className="reveal mb-6 font-mono text-xs tracking-widest text-mute uppercase">
          <span className="text-ok">07</span> / Contact
        </p>
        <h2 className="reveal text-[clamp(3rem,10vw,8.5rem)] leading-[0.88] font-semibold tracking-[-0.05em]">
          Let&apos;s build
          <br />
          something that
          <br />
          <span className="font-serif font-normal text-ok italic">lasts.</span>
        </h2>

        <div className="reveal mt-14 grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <button
            onClick={copy}
            className="spot group flex items-center justify-between gap-4 rounded-3xl border border-line bg-panel p-7 text-left transition hover:border-ok/40"
          >
            <span>
              <span className="block font-mono text-xs text-mute">email · click to copy</span>
              <span className="mt-2 block text-xl font-medium break-all sm:text-3xl">{contact.email}</span>
            </span>
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ok text-xl text-ink transition group-hover:rotate-45">
              ↗
            </span>
          </button>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'LinkedIn', href: contact.linkedin },
              { label: 'GitHub', href: contact.github },
              { label: 'X', href: contact.x },
              { label: 'Call', href: `tel:+234${contact.phone.slice(1)}` },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="spot flex items-center justify-between rounded-2xl border border-line bg-panel/70 px-5 py-4 transition hover:border-fg/25"
              >
                {l.label} <span className="text-mute">↗</span>
              </a>
            ))}
          </div>
        </div>

        <div className="reveal mt-4 flex flex-col gap-4 rounded-3xl border border-line bg-panel/70 p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-sm">
            <span className="pulse size-2 shrink-0 rounded-full bg-ok" />
            {availability}
          </p>
          <div className="flex flex-wrap gap-2">
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent('Hello Courage')}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-ok px-4 py-2 text-sm font-medium text-ink transition hover:opacity-90"
            >
              Email me <span aria-hidden>↗</span>
            </a>
            <a
              href={contact.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-line px-4 py-2 text-sm transition hover:border-ok/50 hover:text-ok"
            >
              CV (PDF) <span aria-hidden>↓</span>
            </a>
          </div>
        </div>

        <footer className="mt-28 flex flex-col justify-between gap-3 border-t border-line pt-6 font-mono text-xs text-mute sm:flex-row">
          <span>© {new Date().getFullYear()} Courage Nduka · Abuja, Nigeria</span>
          <span className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-ok" /> Open to remote roles and contracts
          </span>
        </footer>
      </div>
    </section>
  )
}

export default Contact
