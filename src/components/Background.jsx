import { useMouseParallax } from '../hooks/useMouseParallax'

export default function Background() {
  const [ref, offset] = useMouseParallax(14)

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      <div
        className="absolute inset-0 bg-blueprint-soft bg-blueprint-md opacity-[0.65]"
        style={{
          transform: `translate(${offset.x * 0.6}px, ${offset.y * 0.6}px)`,
          maskImage:
            'radial-gradient(ellipse 70% 60% at 50% 30%, black 30%, transparent 90%)',
        }}
      />
      <div
        className="absolute inset-0 bg-blueprint bg-blueprint-lg opacity-[0.35]"
        style={{
          transform: `translate(${offset.x * 1.2}px, ${offset.y * 1.2}px)`,
        }}
      />

      <div
        className="absolute -top-40 right-[-15%] h-[600px] w-[600px] rounded-full bg-accent-400/[0.06] blur-[120px]"
        style={{
          transform: `translate(${offset.x * -1.4}px, ${offset.y * -1.4}px)`,
        }}
      />
      <div
        className="absolute bottom-[-25%] left-[-12%] h-[560px] w-[560px] rounded-full bg-accent-400/[0.04] blur-[140px]"
        style={{
          transform: `translate(${offset.x * -1.2}px, ${offset.y * -1.2}px)`,
        }}
      />

      <svg
        className="absolute inset-0 h-full w-full opacity-[0.18]"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="line-fade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#39FF88" stopOpacity="0" />
            <stop offset="50%" stopColor="#39FF88" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#39FF88" stopOpacity="0" />
          </linearGradient>
          <pattern id="dots" x="0" y="0" width="56" height="56" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#39FF88" fillOpacity="0.6" />
          </pattern>
        </defs>
        <line x1="0" y1="20%" x2="100%" y2="18%" stroke="url(#line-fade)" strokeWidth="0.5" />
        <line x1="0" y1="55%" x2="100%" y2="58%" stroke="url(#line-fade)" strokeWidth="0.5" />
        <line x1="0" y1="80%" x2="100%" y2="79%" stroke="url(#line-fade)" strokeWidth="0.5" />
      </svg>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-950/95" />
    </div>
  )
}