import { layers } from './data'
import SectionHead from './section-head'

const Stack = () => (
  <section id="stack" className="mx-auto max-w-6xl px-5 py-28 md:py-36">
    <SectionHead
      index="03"
      kicker="Stack"
      title={
        <>
          One engineer. <span className="font-serif font-normal text-mute italic">Every layer.</span>
        </>
      }
      aside="Hand me a feature and I can take it through all four layers. Fewer handoffs, fewer places for it to break."
    />

    <div className="relative">
      {/* request travelling down the stack */}
      <div className="absolute top-0 bottom-0 left-[27px] hidden w-px bg-line md:block">
        <span className="packet absolute -left-[3px] size-[7px] rounded-full bg-ok shadow-[0_0_14px_4px_rgba(61,255,168,0.6)]" />
      </div>

      <div className="flex flex-col gap-3">
        {layers.map((l, i) => (
          <div
            key={l.name}
            className="reveal spot grid items-center gap-5 rounded-3xl border border-line bg-panel/60 p-6 md:grid-cols-[56px_220px_1fr] md:p-7"
            style={{ '--d': `${i * 90}ms` } as React.CSSProperties}
          >
            <span className="relative z-10 grid size-14 place-items-center rounded-2xl border border-line bg-ink font-mono text-sm text-ok md:-ml-[28px] md:size-[56px] md:translate-x-[28px]">
              L{i + 1}
            </span>
            <div>
              <p className="text-xl font-semibold tracking-tight">{l.name}</p>
              <p className="text-sm text-mute">{l.note}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {l.items.map((it) => (
                <span
                  key={it}
                  className="rounded-xl border border-line bg-ink/60 px-3 py-1.5 text-sm transition hover:border-ok/40 hover:text-ok"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Stack
