import { MARQUEE_TAGS } from '../lib/profile.js'

export default function Marquee({ tags = MARQUEE_TAGS, reverse = false, speed = 30 }) {
  const doubled = [...tags, ...tags]
  const animation = reverse ? 'animate-marquee-reverse' : 'animate-marquee'
  return (
    <div className="relative w-full overflow-hidden border-y border-white/[0.06] bg-ink-900/40 py-4">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent"
        aria-hidden
      />
      <div
        className={`flex w-max gap-3 ${animation}`}
        style={{ animationDuration: `${speed}s !important` }}
      >
        {doubled.map((tag, i) => (
          <span
            key={`${tag}-${i}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.06em] text-white/70"
          >
            <span className="text-accent-400/70">◆</span>
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}