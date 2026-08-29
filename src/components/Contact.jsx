import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Linkedin, Github, Mail, Instagram, Send } from 'lucide-react'
import { PROFILE } from '../lib/profile.js'
import { useI18n } from '../i18n/I18nProvider.jsx'
import Reveal from './Reveal.jsx'

const ICONS = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  email: Mail,
}

function ChannelRow({ channel, lang, idx }) {
  const Icon = ICONS[channel.id]
  return (
    <motion.a
      href={channel.href}
      target={channel.href.startsWith('http') ? '_blank' : undefined}
      rel={channel.href.startsWith('http') ? 'noreferrer noopener' : undefined}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col gap-2 border-b border-white/[0.06] py-5 transition-colors duration-300 hover:bg-white/[0.015] sm:flex-row sm:items-baseline sm:gap-8"
    >
      <div className="flex shrink-0 items-center gap-3 sm:w-[160px]">
        <span className="font-mono text-[11px] text-white/45 transition-colors group-hover:text-accent-400">
          0{idx + 1}
        </span>
        <Icon size={14} className="text-white/55 transition-colors group-hover:text-accent-400" />
        <span className="font-mono text-[13px] font-medium text-white">
          {channel.label}
        </span>
        {channel.placeholder && (
          <span className="inline-flex items-center rounded-md border border-accent-400/30 bg-accent-400/[0.08] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-300">
            placeholder
          </span>
        )}
      </div>

      <div className="flex-1">
        <p className="font-mono text-[13px] text-white/85 transition-colors group-hover:text-accent-200">
          {channel.handle}
        </p>
        <p className="text-[12px] text-white/55">{channel.desc}</p>
      </div>

      <span className="hidden self-center font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 transition-all duration-300 group-hover:text-accent-400 sm:inline-flex">
        abrir
        <ArrowUpRight
          size={12}
          className="ml-1 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </motion.a>
  )
}

function ContactPrompt() {
  const { t } = useI18n()
  const [sent, setSent] = useState(false)
  const prompt = t.contact.prompt

  return (
    <motion.button
      type="button"
      onClick={() => {
        setSent(true)
        setTimeout(() => setSent(false), 1800)
      }}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex w-full items-center justify-between overflow-hidden rounded-lg border border-accent-400/30 bg-accent-400/[0.05] px-5 py-4 font-mono text-[14px] text-accent-300 transition-all duration-300 hover:border-accent-400/60 hover:bg-accent-400/[0.10] hover:text-accent-200 hover:shadow-glow-soft"
    >
      <span className="flex items-center gap-2">
        <span className="text-accent-400/80">$</span>
        {sent ? (
          <span>{t.contact.promptSent}</span>
        ) : (
          <>
            <span>{t.contact.promptCmd}</span>
            <span className="text-accent-400/60">{t.contact.promptFlag}</span>
            <span className="typing-cursor" />
          </>
        )}
      </span>
      <span className="flex items-center gap-2 text-accent-400/70">
        <Send size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </motion.button>
  )
}

export default function Contact() {
  const { t, lang } = useI18n()
  const channels = Object.entries(t.contact.channels).map(([id, data]) => ({
    id,
    ...data,
    href:
      id === 'email'
        ? `mailto:${PROFILE.email}`
        : id === 'github'
        ? PROFILE.links.github
        : id === 'linkedin'
        ? PROFILE.links.linkedin
        : PROFILE.instagram,
  }))

  return (
    <section id="contato" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 flex items-baseline gap-6">
          <span className="section-number">05 / {t.nav.contato}</span>
          <span className="section-rule" />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <Reveal as="h2" className="display-2 text-balance">
              {t.contact.heading}
              <br />
              <span className="text-accent-400">{t.contact.headingAccent}</span>
            </Reveal>
            <Reveal delay={1} className="lead text-white/72">
              {t.contact.lead}
            </Reveal>
            <Reveal delay={2}>
              <ContactPrompt />
            </Reveal>
          </div>

          <Reveal delay={2} className="border-t border-white/[0.06]">
            {channels.map((c, i) => (
              <ChannelRow key={c.id} channel={c} lang={lang} idx={i} />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}