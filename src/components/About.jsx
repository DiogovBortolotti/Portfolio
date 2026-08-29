import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { PROFILE, STATS, EXPERIENCE, EDUCATION } from '../lib/profile.js'
import { useI18n } from '../i18n/I18nProvider.jsx'
import Reveal from './Reveal.jsx'

function Avatar() {
  return (
    <div className="ide-window aspect-[4/5] w-full max-w-[320px] mx-auto sm:mx-0">
      <div className="ide-header">
        <span className="ide-dot bg-[#ff5f57]" />
        <span className="ide-dot bg-[#febc2e]" />
        <span className="ide-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          ~/diogo
        </span>
      </div>
      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-ink-850 to-ink-900 p-6">
        <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
          <defs>
            <radialGradient id="avatar-glow" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#39FF88" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#39FF88" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#39FF88" stopOpacity="0" />
            </radialGradient>
            <pattern id="avatar-dots" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="0.6" fill="rgba(255,255,255,0.06)" />
            </pattern>
          </defs>
          <rect width="200" height="200" fill="url(#avatar-dots)" />
          <circle cx="100" cy="80" r="100" fill="url(#avatar-glow)" />
          <g stroke="rgba(57,255,136,0.45)" strokeWidth="0.8" fill="none">
            <circle cx="100" cy="100" r="68" />
            <circle cx="100" cy="100" r="48" strokeDasharray="2 4" />
            <circle cx="100" cy="100" r="28" strokeDasharray="2 4" />
          </g>
          <text
            x="100"
            y="118"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontSize="58"
            fontWeight="700"
            fill="#39FF88"
          >
            db
          </text>
          <g fill="#39FF88">
            <circle cx="100" cy="32" r="2.5" />
            <circle cx="168" cy="100" r="2.5" />
            <circle cx="100" cy="168" r="2.5" />
            <circle cx="32" cy="100" r="2.5" />
          </g>
        </svg>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          <span>{PROFILE.city}</span>
          <span className="text-accent-400/70">● online</span>
        </div>
      </div>
    </div>
  )
}

function StatCard({ value, label, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-lg border border-white/[0.06] bg-ink-900/50 p-5 transition-colors duration-300 hover:border-accent-400/30"
    >
      <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent-400/[0.06] blur-2xl" />
      <p className="font-mono text-3xl font-bold leading-none text-white">
        {value}
      </p>
      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
        {label}
      </p>
    </motion.div>
  )
}

function ExperienceRow({ entry, index, lang, currentLabel }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })
  const isCurrent = entry.period.end === 'present'

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid grid-cols-[80px_1fr] gap-4 border-b border-white/[0.06] py-5 last:border-b-0 sm:grid-cols-[120px_1fr] sm:gap-6"
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
        {entry.period[lang === 'pt' ? 'ptLabel' : 'enLabel']}
      </span>

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-base font-semibold text-white">
            {entry.role[lang]}
          </span>
          {isCurrent && (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-accent-400/30 bg-accent-400/[0.08] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-300">
              <span className="h-1 w-1 animate-pulse-dot rounded-full bg-accent-400" />
              {currentLabel}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 font-mono text-[12px] text-white/65">
          {entry.company && (
            <span className="text-accent-300/85">{entry.company}</span>
          )}
          <span className="text-white/35">·</span>
          <span>{entry.location[lang]}</span>
        </div>

        {entry.skills && entry.skills.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1.5">
            {entry.skills.map((s) => (
              <span key={s} className="pill">
                {s}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.li>
  )
}

function EducationRow({ entry, index, lang }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' })
  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-[80px_1fr] gap-4 border-b border-white/[0.06] py-5 last:border-b-0 sm:grid-cols-[120px_1fr] sm:gap-6"
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
        {entry.period[lang === 'pt' ? 'ptLabel' : 'enLabel']}
      </span>
      <div className="flex flex-col gap-1">
        <span className="text-base font-semibold text-white">
          {entry.degree[lang]}
        </span>
        <span className="font-mono text-[12px] text-accent-300/85">
          {entry.institution}
        </span>
      </div>
    </motion.li>
  )
}

export default function About() {
  const { t, lang } = useI18n()
  const stats = STATS[lang]

  return (
    <section id="sobre" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-16 flex items-baseline gap-6">
          <span className="section-number">01 / {t.nav.sobre}</span>
          <span className="section-rule" />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-16">
          <Reveal>
            <Avatar />
          </Reveal>

          <div className="flex flex-col gap-8">
            <Reveal as="h2" className="display-2 text-balance">
              {t.about.heading}
              <br />
              <span className="text-accent-400">{t.about.headingAccent}</span>
            </Reveal>

            <Reveal delay={1} className="lead text-white/75">
              {PROFILE.bio[lang]}
            </Reveal>

            <Reveal delay={2} className="mt-2">
              <p className="mono-label mb-4">{t.about.statsLabel}</p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map((s, i) => (
                  <StatCard key={s.id} {...s} index={i} />
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="mono-label mb-5 flex items-baseline gap-4">
              <span>{t.about.experienceLabel}</span>
              <span className="section-rule" />
            </p>
            <ul>
              {EXPERIENCE.map((e, i) => (
                <ExperienceRow
                  key={e.id}
                  entry={e}
                  index={i}
                  lang={lang}
                  currentLabel={t.about.currentBadge}
                />
              ))}
            </ul>
          </Reveal>

          <Reveal delay={1}>
            <p className="mono-label mb-5 flex items-baseline gap-4">
              <span>{t.about.educationLabel}</span>
              <span className="section-rule" />
            </p>
            <ul>
              {EDUCATION.map((e, i) => (
                <EducationRow key={e.id} entry={e} index={i} lang={lang} />
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}