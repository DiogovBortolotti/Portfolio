import { useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import {
  Code2, Server, Layout, Database, Cloud, Sparkles,
} from 'lucide-react'
import { STACK } from '../lib/profile.js'
import { useI18n } from '../i18n/I18nProvider.jsx'
import Reveal from './Reveal.jsx'

const ICONS = { Code2, Server, Layout, Database, Cloud, Sparkles }

function StackItem({ item, index, inView }) {
  const [hover, setHover] = useState(false)
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      className="group relative cursor-default"
    >
      <span className="inline-flex items-center gap-2 rounded-md border border-white/[0.08] bg-ink-900/50 px-3 py-2 font-mono text-[12px] text-white/75 transition-all duration-200 group-hover:border-accent-400/40 group-hover:bg-accent-400/[0.06] group-hover:text-white">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-400/50 transition-all group-hover:bg-accent-400 group-hover:shadow-glow-soft" />
        {item}
      </span>

      <motion.span
        initial={false}
        animate={{
          opacity: hover ? 1 : 0,
          y: hover ? 0 : -4,
        }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-accent-400/30 bg-ink-950 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-300 shadow-glow-soft"
      >
        {item}
        <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-accent-400/30" />
      </motion.span>
    </motion.div>
  )
}

function StackGroup({ group, index, lang }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const Icon = ICONS[group.iconKey] ?? Code2
  const label =
    {
      languages: lang === 'pt' ? 'Linguagens' : 'Languages',
      backend: 'Backend',
      frontend: 'Frontend',
      data: lang === 'pt' ? 'Banco de Dados' : 'Databases',
      cloud: lang === 'pt' ? 'Cloud & DevOps' : 'Cloud & DevOps',
      ai: lang === 'pt' ? 'IA & Automação' : 'AI & Automation',
    }[group.id] || group.id

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative rounded-xl border border-white/[0.06] bg-ink-900/40 p-6 transition-colors duration-300 hover:border-accent-400/20"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-md border border-accent-400/20 bg-accent-400/[0.06] text-accent-400">
          <Icon size={16} strokeWidth={2} />
        </span>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
            0{index + 1}
          </p>
          <h3 className="text-base font-semibold text-white">{label}</h3>
        </div>
        <span className="ml-auto font-mono text-[10px] text-white/30">
          {group.items.length} items
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {group.items.map((item, i) => (
          <StackItem key={item} item={item} index={i} inView={inView} />
        ))}
      </div>
    </motion.div>
  )
}

export default function Stack() {
  const { t, lang } = useI18n()

  return (
    <section id="stack" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 flex items-baseline gap-6">
          <span className="section-number">02 / {t.nav.stack}</span>
          <span className="section-rule" />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <Reveal as="h2" className="display-2 text-balance">
              {t.stack.heading}
              <br />
              <span className="text-accent-400">{t.stack.headingAccent}</span>
            </Reveal>
            <Reveal delay={1} className="lead text-white/72">
              {t.stack.lead}
            </Reveal>

            <Reveal delay={2} className="mt-2 hidden lg:block">
              <svg
                viewBox="0 0 240 240"
                className="h-32 w-32 text-accent-400/40"
                aria-hidden
              >
                <g stroke="currentColor" strokeWidth="0.8" fill="none">
                  <circle cx="120" cy="120" r="90" />
                  <circle cx="120" cy="120" r="60" strokeDasharray="3 5" />
                  <circle cx="120" cy="120" r="30" strokeDasharray="3 5" />
                  <line x1="30" y1="120" x2="210" y2="120" />
                  <line x1="120" y1="30" x2="120" y2="210" />
                  <line x1="55" y1="55" x2="185" y2="185" />
                  <line x1="185" y1="55" x2="55" y2="185" />
                </g>
                <g fill="currentColor">
                  <circle cx="120" cy="120" r="4" />
                  <circle cx="30" cy="120" r="3" />
                  <circle cx="210" cy="120" r="3" />
                  <circle cx="120" cy="30" r="3" />
                  <circle cx="120" cy="210" r="3" />
                  <circle cx="55" cy="55" r="3" />
                  <circle cx="185" cy="185" r="3" />
                  <circle cx="185" cy="55" r="3" />
                  <circle cx="55" cy="185" r="3" />
                </g>
              </svg>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {STACK.map((group, idx) => (
              <StackGroup key={group.id} group={group} index={idx} lang={lang} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}