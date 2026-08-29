import { Linkedin, Github, Mail, Instagram } from 'lucide-react'
import { PROFILE } from '../lib/profile.js'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <p className="font-mono text-[12px] text-white/55">
            <span className="text-accent-400">$</span> echo{' '}
            <span className="text-white/40">"{PROFILE.name}"</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          {[
            { href: PROFILE.links.linkedin, Icon: Linkedin, label: 'LinkedIn' },
            { href: PROFILE.links.github, Icon: Github, label: 'GitHub' },
            { href: PROFILE.instagram, Icon: Instagram, label: 'Instagram' },
            { href: `mailto:${PROFILE.email}`, Icon: Mail, label: 'Email' },
          ].map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
              aria-label={label}
              className="grid h-9 w-9 place-items-center rounded-md border border-white/[0.08] text-white/55 transition-colors duration-200 hover:border-accent-400/40 hover:text-accent-300"
            >
              <Icon size={14} strokeWidth={2} />
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-6 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
        <span className="text-accent-400/70">exit 0</span> · portfolio.render() · diogo.bortolotti
      </div>
    </footer>
  )
}