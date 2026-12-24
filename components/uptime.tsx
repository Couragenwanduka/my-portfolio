import { roles } from './data'
import SectionHead from './section-head'

const START: [number, number] = [2023, 12]
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const toIndex = ([y, m]: [number, number]) => (y - START[0]) * 12 + (m - START[1])
const label = ([y, m]: [number, number]) => `${MONTHS[m - 1]} ${y}`

const Uptime = () => {
  const now = new Date()
  const nowYM: [number, number] = [now.getFullYear(), now.getMonth() + 1]
  const total = toIndex(nowYM) + 1
  const months = Array.from({ length: total }, (_, i) => {
    const m = ((START[1] - 1 + i) % 12) + 1
    const y = START[0] + Math.floor((START[1] - 1 + i) / 12)
    return [y, m] as [number, number]
  })
  const active = (i: number) =>
    roles.some((r) => i >= toIndex(r.start) && i <= toIndex(r.end ?? nowYM))

  return (
    <section id="uptime" className="relative border-y border-line bg-panel/30 py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          index="02"
          kicker="Track record"
          title={
            <>
              {total} months.{' '}
              <span className="font-serif font-normal text-ok italic">Zero downtime.</span>
            </>
          }
          aside="My career as a status page. Every bar is a month I was shipping for someone. There are no gaps to explain."
        />

        <div className="reveal overflow-hidden rounded-3xl border border-line bg-ink">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5">
            <div className="flex items-center gap-3">
              <span className="pulse size-2 rounded-full bg-ok" />
              <span className="font-medium">All systems operational</span>
            </div>
            <span className="font-mono text-xs text-mute">
              {label(START)} → today · {months.filter((_, i) => active(i)).length}/{total} months active
            </span>
          </div>

          <div className="divide-y divide-line">
            {roles.map((r) => {
              const s = toIndex(r.start)
              const e = toIndex(r.end ?? nowYM)
              return (
                <div key={r.role + r.company} className="spot grid gap-4 px-6 py-6 md:grid-cols-[260px_1fr]">
                  <div>
                    <p className="flex items-center gap-2 font-medium">
                      {r.company}
                      {!r.end && (
                        <span className="rounded bg-ok/10 px-1.5 py-0.5 font-mono text-[10px] text-ok">LIVE</span>
                      )}
                    </p>
                    <p className="text-sm text-mute">{r.role}</p>
                    <p className="mt-1 font-mono text-[11px] text-mute/70">
                      {label(r.start)} – {r.end ? label(r.end) : 'present'}
                    </p>
                  </div>
                  <div className="flex flex-col justify-center gap-3">
                    <div className="flex h-8 gap-[3px]">
                      {months.map((ym, i) => {
                        const on = i >= s && i <= e
                        return (
                          <span
                            key={i}
                            title={`${label(ym)}${on ? ` · ${r.company}` : ''}`}
                            className={`flex-1 rounded-[3px] transition-transform hover:scale-y-125 ${
                              on ? 'bg-ok' : 'bg-white/[0.06]'
                            }`}
                            style={on ? { opacity: 0.55 + 0.45 * ((i - s + 1) / (e - s + 1)) } : undefined}
                          />
                        )
                      })}
                    </div>
                    <ul className="grid gap-1 text-sm text-mute md:grid-cols-2 md:gap-x-6">
                      {r.points.map((p) => (
                        <li key={p}>— {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex justify-between border-t border-line px-6 py-3 font-mono text-[11px] text-mute md:ml-[284px]">
            <span>{label(START)}</span>
            <span className="hidden sm:inline">{label(months[Math.floor(total / 2)])}</span>
            <span>Today</span>
          </div>
        </div>

        <p className="reveal mt-6 font-mono text-xs text-mute">
          Plus contracts: FIT Group (Nigeria) · EaseHow (Russia) · Punch Group (India). B.Sc. Computer Science,
          University of the People, expected 2027.
        </p>
      </div>
    </section>
  )
}

export default Uptime
