import { useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { fetchRepos, computeLanguageStats } from '../lib/github.js'
import { GITHUB_WIDGETS } from '../lib/github.js'
import { PROFILE } from '../lib/profile.js'
import { useI18n } from '../i18n/I18nProvider.jsx'
import Reveal from './Reveal.jsx'

function WidgetCard({ title, src, alt }) {
  return (
    <div className="ide-window overflow-hidden">
      <div className="ide-header">
        <span className="ide-dot bg-[#ff5f57]" />
        <span className="ide-dot bg-[#febc2e]" />
        <span className="ide-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          {title.toLowerCase()}.svg
        </span>
      </div>
      <div className="bg-ink-900 p-4">
        <img src={src} alt={alt} loading="lazy" className="h-auto w-full" />
      </div>
    </div>
  )
}

function StatCard({ title, value, label }) {
  return (
    <div className="ide-window h-full overflow-hidden">
      <div className="ide-header">
        <span className="ide-dot bg-[#ff5f57]" />
        <span className="ide-dot bg-[#febc2e]" />
        <span className="ide-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          {title.toLowerCase()}
        </span>
      </div>
      <div className="flex h-full min-h-[260px] items-center justify-center bg-ink-900 p-5">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="font-mono text-7xl font-bold leading-none text-white">
            {value}
          </p>
          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-white/55">
            {label}
          </p>
        </div>
      </div>
    </div>
  )
}

const SLICE_COLORS = [
  '#39FF88',
  '#22d3ee',
  '#a3e635',
  '#10b981',
  '#6ee7b7',
  '#84cc16',
]

function LanguagePie({ languages, total, inView }) {
  const [hovered, setHovered] = useState(null)
  const radius = 64
  const stroke = 22
  const cx = 90
  const cy = 90
  const c = 2 * Math.PI * radius
  let offset = 0

  const hoveredSlice = hovered !== null ? languages[hovered] : null
  const hoveredColor = hovered !== null ? SLICE_COLORS[hovered % SLICE_COLORS.length] : null

  return (
    <svg viewBox="0 0 180 180" className="h-full w-full">
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.06)"
        strokeWidth={stroke}
        pointerEvents="none"
      />
      {languages.map((slice, i) => {
        const len = (slice.pct / 100) * c
        const arr = `${len} ${c - len}`
        const off = -offset
        offset += len
        const isHovered = hovered === i
        const isDimmed = hovered !== null && hovered !== i
        return (
          <motion.circle
            key={slice.name}
            cx={cx}
            cy={cy}
            r={radius}
            fill="none"
            stroke={SLICE_COLORS[i % SLICE_COLORS.length]}
            strokeWidth={isHovered ? stroke + 3 : stroke}
            strokeDasharray={arr}
            strokeDashoffset={off}
            transform={`rotate(-90 ${cx} ${cy})`}
            initial={{ opacity: 0, strokeDasharray: `0 ${c}` }}
            animate={inView ? { opacity: 1, strokeDasharray: arr } : {}}
            transition={{ duration: 0.8, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{
              filter: isHovered
                ? `drop-shadow(0 0 14px ${SLICE_COLORS[i % SLICE_COLORS.length]})`
                : 'drop-shadow(0 0 6px rgba(57,255,136,0.25))',
              opacity: isDimmed ? 0.35 : 1,
              cursor: 'pointer',
              transition: 'stroke-width 150ms ease, filter 200ms ease, opacity 200ms ease',
            }}
            onHoverStart={() => setHovered(i)}
            onHoverEnd={() => setHovered(null)}
          />
        )
      })}

      {hoveredSlice ? (
        <g pointerEvents="none">
          <rect
            x={cx - 8}
            y={cy - 16}
            width="16"
            height="3"
            rx="1.5"
            fill={hoveredColor}
          />
          <text
            x={cx}
            y={cy - 6}
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            fontWeight="600"
            fill="#ffffff"
          >
            {hoveredSlice.name.length > 10 ? hoveredSlice.name.slice(0, 10) + '…' : hoveredSlice.name}
          </text>
          <text
            x={cx}
            y={cy + 14}
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="16"
            fontWeight="700"
            fill={hoveredColor}
          >
            {hoveredSlice.pct}%
          </text>
        </g>
      ) : (
        <g pointerEvents="none">
          <text
            x={cx}
            y={cy - 2}
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="32"
            fontWeight="700"
            fill="#ffffff"
          >
            {total}
          </text>
          <text
            x={cx}
            y={cy + 18}
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="9"
            letterSpacing="0.18em"
            fill="rgba(255,255,255,0.55)"
          >
            MEUS PROJETOS
          </text>
        </g>
      )}
    </svg>
  )
}

function LanguageLegend({ languages, inView }) {
  return (
    <motion.ul
      initial={{ opacity: 0, y: -4 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.3 }}
      className="space-y-1.5 border-t border-white/[0.06] pt-3 font-mono text-[12px]"
    >
      {languages.map((lang, i) => (
        <motion.li
          key={lang.name}
          initial={{ opacity: 0, x: -4 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.3, delay: 0.2 + i * 0.04 }}
          className="flex items-center gap-3"
        >
          <span
            className="h-2 w-2 shrink-0 rounded-sm"
            style={{ background: SLICE_COLORS[i % SLICE_COLORS.length] }}
          />
          <span className="w-24 truncate text-white/85">{lang.name}</span>
          <span className="ml-auto font-mono text-accent-300">
            {lang.pct}% <span className="text-white/30">· {lang.count}</span>
          </span>
        </motion.li>
      ))}
    </motion.ul>
  )
}

function LanguageChart({ languages, totalRepos, isFallback }) {
  const { t } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  return (
    <div ref={ref} className="ide-window overflow-hidden">
      <div className="ide-header">
        <span className="ide-dot bg-[#ff5f57]" />
        <span className="ide-dot bg-[#febc2e]" />
        <span className="ide-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          {t.ia.languagesFile}
        </span>
        <span className="ml-auto font-mono text-[10px] text-white/35">
          {isFallback ? `meus-projetos` : `${totalRepos} ${t.ia.languagesUnit} · ${t.ia.languagesStatusLive}`}
        </span>
      </div>
      <div className="bg-ink-900 p-5">
        {languages.length === 0 ? (
          <p className="font-mono text-[12px] text-white/45">
            sem dados · API offline
          </p>
        ) : (
          <div className="flex items-center justify-center py-4">
            <div className="aspect-square w-full max-w-[220px]">
              <LanguagePie languages={languages} total={totalRepos} inView={inView} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function GitHubStats() {
  const { t } = useI18n()
  const [data, setData] = useState({ languages: [], totalRepos: 0, status: 'loading', isFallback: false })

  useEffect(() => {
    let alive = true
    fetchRepos().then(({ raw, fallback }) => {
      if (!alive) return
      const languages = computeLanguageStats(raw)
      const totalRepos = raw.length > 0 ? raw.length : (fallback ? 3 : 0)
      setData({
        languages,
        totalRepos,
        status: raw.length > 0 ? 'live' : (fallback ? 'fallback' : 'offline'),
        isFallback: !!fallback,
      })
    })
    return () => {
      alive = false
    }
  }, [])

  return (
    <section id="stats" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 flex items-baseline gap-6">
          <span className="section-number">04 / {t.nav.stats}</span>
          <span className="section-rule" />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <Reveal as="h2" className="display-2 text-balance">
              {t.stats.heading}
              <br />
              <span className="text-accent-300">{t.stats.headingAccent}</span>
            </Reveal>
            <Reveal delay={1} className="lead text-white/72">
              {t.stats.lead}
            </Reveal>
            <Reveal delay={2}>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="btn-text mt-2"
              >
                → github.com/DiogovBortolotti
              </a>
            </Reveal>
            <Reveal delay={3} className="mt-2 hidden lg:flex items-center gap-2 font-mono text-[11px] text-white/45">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  data.status === 'live' ? 'bg-accent-400' : 'bg-white/40'
                }`}
              />
              {data.status === 'live'
                ? `api.github.com · ${data.totalRepos} ${t.ia.languagesUnit}`
                : data.status === 'fallback'
                  ? `Metricas`
                  : 'api offline'}
            </Reveal>
          </div>

          <div className="flex flex-col gap-4">
            <Reveal delay={1}>
              <WidgetCard
                title={t.stats.streak}
                src={GITHUB_WIDGETS.streak}
                alt="GitHub streak stats"
              />
            </Reveal>
            <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2">
              <Reveal delay={2}>
                <LanguageChart
                  languages={data.languages}
                  totalRepos={data.totalRepos}
                  isFallback={data.isFallback}
                />
              </Reveal>
              <Reveal delay={3}>
                <StatCard
                  title={t.ia.freelanceStat.title}
                  value={t.ia.freelanceStat.value}
                  label={t.ia.freelanceStat.label}
                />
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}