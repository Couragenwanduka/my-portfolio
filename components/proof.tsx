import { proof } from './data'

const companies = ['Corona Management Systems', 'ondoo', 'Onevie', 'CHIMIS', 'SeamFlex', 'SeamSuite', 'Mecnix', 'Genesys', 'FIT Group', 'Punch Group', 'EaseHow', 'Zwilt']

const Proof = () => (
  <section id="proof" className="relative border-y border-line bg-panel/40">
    <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-5">
      {proof.map((p, i) => (
        <div
          key={p.label}
          className={`reveal border-line px-5 py-10 ${i % 2 === 0 ? 'border-r' : ''} md:border-r ${i === proof.length - 1 ? 'col-span-2 md:col-span-1 md:border-r-0' : ''} ${i < 4 ? 'border-b md:border-b-0' : ''}`}
          style={{ '--d': `${i * 70}ms` } as React.CSSProperties}
        >
          <p className="flex items-baseline gap-1.5">
            <span className="text-5xl font-semibold tracking-[-0.04em]">{p.value}</span>
            <span className="font-mono text-sm text-ok">{p.unit}</span>
          </p>
          <p className="mt-3 text-sm leading-snug text-mute">{p.label}</p>
        </div>
      ))}
    </div>

    <div className="relative overflow-hidden border-t border-line py-5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="marquee flex w-max gap-12 font-mono text-sm text-mute">
        {[...companies, ...companies].map((c, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap">
            {c}
            <span className="text-ok/50">◆</span>
          </span>
        ))}
      </div>
    </div>
  </section>
)

export default Proof
