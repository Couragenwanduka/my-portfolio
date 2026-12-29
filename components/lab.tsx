import { labProjects } from './data'
import SectionHead from './section-head'

const LAYERS = ['Mobile', 'Web', 'Admin', 'API', 'Realtime', 'Data', 'Storage', 'Security', 'ML']

const statusStyle = {
  Built: 'text-ok bg-ok/10',
  'In progress': 'text-warn bg-warn/10',
  Learning: 'text-sky-300 bg-sky-300/10',
} as const

const Lab = () => (
  <section id="lab" className="mx-auto max-w-6xl px-5 py-28 md:py-36">
    <SectionHead
      index="05"
      kicker="Lab"
      title={
        <>
          Built on my own time. <span className="font-serif font-normal text-mute italic">No ticket required.</span>
        </>
      }
      aside="Side projects where I own every layer, from the phone in someone's hand down to the bytes on disk, and now the maths of machine learning."
    />

    {/* Coverage map: which layers each project touches */}
    <div className="reveal mb-6 overflow-x-auto rounded-3xl border border-line bg-ink">
      <table className="w-full min-w-[720px] border-collapse font-mono text-xs">
        <thead>
          <tr className="border-b border-line text-mute">
            <th className="px-5 py-4 text-left font-normal">project / layer</th>
            {LAYERS.map((l) => (
              <th key={l} className="px-2 py-4 font-normal">
                {l}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {labProjects.map((p) => (
            <tr key={p.name} className="border-b border-line last:border-b-0 hover:bg-panel">
              <td className="px-5 py-3.5 text-sm text-fg">{p.name.split(',')[0]}</td>
              {LAYERS.map((l) => {
                const on = p.layers.includes(l)
                return (
                  <td key={l} className="px-2 py-3.5 text-center">
                    <span
                      aria-label={on ? `${l}: yes` : `${l}: no`}
                      className={`inline-block size-3 rounded-[3px] ${
                        on ? (l === 'ML' ? 'bg-sky-300' : 'bg-ok') : 'bg-white/[0.06]'
                      }`}
                    />
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="grid gap-4 md:grid-cols-2">
      {labProjects.map((p, i) => (
        <article
          key={p.name}
          className={`reveal spot flex flex-col rounded-3xl border border-line bg-panel p-7 ${i === 0 ? 'md:col-span-2' : ''}`}
          style={{ '--d': `${(i % 2) * 80}ms` } as React.CSSProperties}
        >
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
            <span className={`rounded-md px-2 py-1 ${statusStyle[p.status]}`}>● {p.status}</span>
            {p.note && <span className="rounded-md border border-line px-2 py-1 text-mute">{p.note}</span>}
          </div>
          <h3 className="mt-5 text-2xl font-semibold tracking-tight">{p.name}</h3>
          <p className="mt-1 text-mute">{p.tagline}</p>
          <ul className={`mt-5 grid gap-2.5 ${i === 0 ? 'md:grid-cols-2 md:gap-x-8' : ''}`}>
            {p.points.map((pt) => (
              <li key={pt} className="flex gap-3 leading-relaxed text-fg/90">
                <span className="mt-2.5 size-1 shrink-0 rounded-full bg-ok" />
                {pt}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
            {p.stack.map((s) => (
              <span key={s} className="rounded-lg border border-line px-2.5 py-1 font-mono text-xs text-mute">
                {s}
              </span>
            ))}
            {p.link && (
              <a
                href={p.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-line px-3 py-1.5 text-sm transition hover:border-ok/50 hover:text-ok"
              >
                {p.link.label} <span aria-hidden>↗</span>
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default Lab
