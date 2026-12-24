type Props = { index: string; kicker: string; title: React.ReactNode; aside?: React.ReactNode }

const SectionHead = ({ index, kicker, title, aside }: Props) => (
  <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
    <div className="reveal">
      <p className="mb-5 font-mono text-xs tracking-widest text-mute uppercase">
        <span className="text-ok">{index}</span> / {kicker}
      </p>
      <h2 className="max-w-3xl text-[clamp(2.2rem,5vw,4rem)] leading-[0.98] font-semibold tracking-[-0.04em]">
        {title}
      </h2>
    </div>
    {aside && <div className="reveal max-w-sm text-mute">{aside}</div>}
  </div>
)

export default SectionHead
