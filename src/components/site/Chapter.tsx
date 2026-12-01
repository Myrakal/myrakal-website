type Props = { n: string; id: string; label: string; bridge: string; soon?: boolean; children?: React.ReactNode }

export function Chapter({ n, id, label, bridge, soon, children }: Props) {
  return (
    <section id={id} aria-label={label} className="mx-auto max-w-[1080px] scroll-mt-24 px-6 pt-2 pb-10">
      <div aria-hidden="true" className="flex h-[140px] gap-5">
        <div className="relative ml-[13px] w-0.5 flex-none bg-line">
          <div className="myr-fill absolute inset-0 bg-claret" />
          <div className="myr-flow absolute top-0 -left-[3px] size-2 rounded-full bg-claret" />
        </div>
        <p className="myr-bridge self-center font-plex text-xs text-stone">{bridge} ↓</p>
      </div>
      <div className="mb-3.5 flex items-center gap-3 font-plex text-xs text-claret">
        <span className="myr-node flex size-7 flex-none items-center justify-center rounded-full border-[1.5px] border-claret bg-claret text-[11px] text-white">{n}</span>
        <span className="h-px w-8 bg-claret" />
        <span className="tracking-[.06em] uppercase">{label}</span>
        {soon && <span className="rounded-full bg-claret px-2 py-0.5 text-[10px] tracking-[.08em] text-white">COMING SOON</span>}
      </div>
      {children}
    </section>
  )
}
