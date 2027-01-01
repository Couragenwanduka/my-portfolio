'use client'

import { useEffect, useState } from 'react'
import { contact } from './data'

const links = [
  { href: '#cases', label: 'Case files' },
  { href: '#uptime', label: 'Track record' },
  { href: '#stack', label: 'Stack' },
  { href: '#work', label: 'Work' },
  { href: '#lab', label: 'Lab' },
  { href: '#me', label: 'About me' },
  { href: '#contact', label: 'Contact' },
]

const Nav = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 transition-all duration-500 ${
          scrolled || open
            ? 'border-line bg-ink/75 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-3" aria-label="Courage Nduka, home">
          <span className="grid size-8 place-items-center rounded-lg bg-fg font-mono text-[13px] font-semibold text-ink">
            CN
          </span>
          <span className="hidden text-sm font-medium tracking-tight sm:block">Courage Nduka</span>
        </a>

        <ul className="hidden items-center gap-7 text-sm text-mute md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-fg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={contact.cv}
            download="Courage_Nduka_CV.pdf"
            className="hidden rounded-xl bg-fg px-4 py-2 text-sm font-medium text-ink transition hover:bg-ok sm:block"
          >
            Download CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-xl border border-line md:hidden"
            aria-expanded={open}
            aria-label="Menu"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-fg transition ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-4 bg-fg transition ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-line bg-ink/90 p-2 backdrop-blur-xl md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-lg hover:bg-raise"
            >
              {l.label}
            </a>
          ))}
          <a
            href={contact.cv}
            download="Courage_Nduka_CV.pdf"
            className="mt-1 block rounded-xl bg-fg px-4 py-3 text-center font-medium text-ink"
          >
            Download CV
          </a>
        </div>
      )}
    </header>
  )
}

export default Nav
