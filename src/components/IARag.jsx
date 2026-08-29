import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useI18n } from '../i18n/I18nProvider.jsx'
import Reveal from './Reveal.jsx'

function Pipeline() {
  const { t } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' })
  const steps = t.ia.pipeline.steps

  return (
    <div
      ref={ref}
      className="ide-window relative overflow-hidden"
    >
      <div className="ide-header">
        <span className="ide-dot bg-[#ff5f57]" />
        <span className="ide-dot bg-[#febc2e]" />
        <span className="ide-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          {t.ia.pipeline.title.toLowerCase()}.sh
        </span>
      </div>

      <div className="relative bg-gradient-to-b from-ink-900 to-ink-950 px-6 py-10 sm:px-10 sm:py-14">
        <svg
          className="absolute inset-0 h-full w-full opacity-30"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <pattern id="grid-pipe" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(57,255,136,0.06)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pipe)" />
        </svg>

        <div className="relative grid grid-cols-3 items-center gap-3 sm:grid-cols-6 sm:gap-4">
          {steps.map((step, i) => (
            <div key={step} className="relative flex flex-col items-center gap-3">
              <motion.div
                initial={{ scale: 0.4, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.4 + i * 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative grid h-14 w-14 place-items-center rounded-full border border-accent-400/30 bg-ink-900 sm:h-20 sm:w-20"
              >
                <motion.div
                  initial={false}
                  animate={inView ? { opacity: [0.5, 1, 0.7] } : {}}
                  transition={{
                    duration: 1.5,
                    delay: 0.7 + i * 0.3,
                    repeat: Infinity,
                    repeatType: 'loop',
                    repeatDelay: steps.length * 0.3,
                  }}
                  className="absolute inset-0 rounded-full bg-accent-400/10 blur-md"
                />
                <span className="font-mono text-xs font-bold text-accent-400 sm:text-sm">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.4,
                  delay: 0.6 + i * 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-center"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                  stage {i + 1}
                </p>
                <p className="font-mono text-[12px] font-medium text-white sm:text-sm">
                  {step}
                </p>
              </motion.div>

              {i < steps.length - 1 && (
                <div className="pointer-events-none absolute left-[calc(50%+1.75rem)] top-[1.4rem] hidden h-px w-[calc(100%-2.75rem)] bg-gradient-to-r from-accent-400/50 to-transparent sm:left-[calc(50%+2.5rem)] sm:top-[2.05rem] sm:block sm:w-[calc(100%-4rem)]">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{
                      duration: 0.3,
                      delay: 0.5 + i * 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ transformOrigin: 'left center' }}
                    className="h-full w-full bg-gradient-to-r from-accent-400/80 to-accent-400/10"
                  />
                  <motion.span
                    initial={{ left: '0%', opacity: 0 }}
                    animate={inView ? { left: '100%', opacity: [0, 1, 0] } : {}}
                    transition={{
                      duration: 0.5,
                      delay: 0.8 + i * 0.3,
                      repeat: Infinity,
                      repeatDelay: steps.length * 0.3,
                    }}
                    className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent-400 shadow-glow-soft"
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        </div>
    </div>
  )
}

function IABlock({ block, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="ide-window group transition-transform duration-500 hover:-translate-y-0.5"
    >
      <div className="ide-header">
        <span className="ide-dot bg-[#ff5f57]" />
        <span className="ide-dot bg-[#febc2e]" />
        <span className="ide-dot bg-[#28c840]" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          case-{String(index + 1).padStart(2, '0')}.md
        </span>
        {block.tags?.includes('placeholder') && (
          <span className="ml-auto inline-flex items-center gap-1 rounded-md border border-accent-400/30 bg-accent-400/[0.08] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-300">
            placeholder
          </span>
        )}
      </div>
      <div className="bg-ink-900 p-5">
        <h3 className="font-mono text-[14px] font-semibold text-white">
          {block.title}
        </h3>
        <p className="mt-3 text-[14px] leading-relaxed text-white/65">
          {block.body}
        </p>
        {block.tags && (
          <div className="mt-4 flex flex-wrap gap-2">
            {block.tags.filter((t) => t !== 'placeholder').map((tag) => (
              <span key={tag} className="pill">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  )
}

export default function IARag() {
  const { t } = useI18n()

  return (
    <section id="ia" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 flex items-baseline gap-6">
          <span className="section-number">03 / {t.nav.ia}</span>
          <span className="section-rule" />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <Reveal as="h2" className="display-2 text-balance">
              {t.ia.heading}
              <br />
              <span className="text-accent-400">{t.ia.headingAccent}</span>
            </Reveal>
            <Reveal delay={1} className="lead text-white/72">
              {t.ia.lead}
            </Reveal>

            <Reveal delay={2} className="mt-4 rounded-lg border border-accent-400/20 bg-accent-400/[0.04] p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent-300">
                ▸ {t.ia.focusLabel}
              </p>
              <p className="mt-2 font-mono text-[12px] leading-relaxed text-white/80">
                {t.ia.focus.slice(0, 4).join(' · ')}
                <br />
                {t.ia.focus.slice(4).join(' · ')}
              </p>
            </Reveal>
          </div>

          <Reveal delay={2}>
            <Pipeline />
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {t.ia.blocks.map((block, i) => (
            <IABlock key={i} block={block} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}