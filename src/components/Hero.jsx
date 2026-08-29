import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Github, Linkedin } from 'lucide-react'
import { PROFILE } from '../lib/profile.js'
import { useI18n } from '../i18n/I18nProvider.jsx'

function useTypingEffect(phrases, { typeMs = 55, holdMs = 1800, eraseMs = 30 } = {}) {
  const [text, setText] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [phase, setPhase] = useState('type')

  useEffect(() => {
    if (!phrases || phrases.length === 0) return
    const current = phrases[phraseIdx]
    let timeout

    if (phase === 'type') {
      if (text.length < current.length) {
        timeout = setTimeout(
          () => setText(current.slice(0, text.length + 1)),
          typeMs,
        )
      } else {
        timeout = setTimeout(() => setPhase('erase'), holdMs)
      }
    } else if (phase === 'erase') {
      if (text.length > 0) {
        timeout = setTimeout(
          () => setText(current.slice(0, text.length - 1)),
          eraseMs,
        )
      } else {
        setPhraseIdx((i) => (i + 1) % phrases.length)
        setPhase('type')
      }
    }
    return () => clearTimeout(timeout)
  }, [text, phase, phraseIdx, phrases, typeMs, holdMs, eraseMs])

  return text
}

export default function Hero() {
  const { t } = useI18n()
  const typed = useTypingEffect(t.hero.phrases)

  return (
    <section
      id="topo"
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pt-32 pb-20"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex items-center gap-3"
        >
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-pulse-dot rounded-full bg-accent-400/70" />
            <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-accent-400" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/60">
            {t.status}
          </span>
        </motion.div>

        <h1 className="display-1 text-balance">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {PROFILE.name.split(' ')[0]}
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {PROFILE.name.split(' ').slice(1).join(' ')}
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-baseline sm:gap-10"
        >
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-2xl rounded-lg border border-white/[0.06] bg-ink-900/60 p-5 backdrop-blur-[2px]"
        >
          <p className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
            <span className="text-accent-400/80">{t.hero.promptPrefix}</span>
          </p>
          <p className="font-mono text-base text-white/85 sm:text-lg">
            <span className="text-accent-400">{typed}</span>
            <span className="ml-0.5 inline-block h-[1em] w-[0.55ch] translate-y-[0.12em] bg-accent-400 align-middle animate-caret-blink" />
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-wrap items-center gap-3"
        >
          <a href="#projetos" className="btn-primary">
            {t.hero.ctaPrimary}
            <ArrowRight size={14} strokeWidth={2.25} />
          </a>
          <a href="#contato" className="btn-ghost">
            {t.hero.ctaSecondary}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[12px] text-white/55"
        >
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 transition-colors hover:text-accent-300"
          >
            <Linkedin size={12} />
            LinkedIn
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 transition-colors hover:text-accent-300"
          >
            <Github size={12} />
            GitHub
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-accent-300"
          >
            <Mail size={12} />
            {PROFILE.email}
          </a>
        </motion.div>
      </div>
    </section>
  )
}