import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider.jsx'

export default function Navbar() {
  const { t, lang, toggle } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const links = [
    { id: 'sobre', label: t.nav.sobre, n: '01' },
    { id: 'stack', label: t.nav.stack, n: '02' },
    { id: 'projetos', label: t.nav.projetos, n: '03' },
    { id: 'stats', label: t.nav.stats, n: '04' },
    { id: 'contato', label: t.nav.contato, n: '05' },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'backdrop-blur-md bg-ink-950/85 border-b border-white/[0.06]' : ''
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#topo"
          className="group flex items-center gap-2 font-mono text-[13px] tracking-[0.02em] text-white"
        >
          <span className="grid h-7 w-7 place-items-center rounded-md border border-accent-400/30 bg-accent-400/[0.08] font-mono text-[11px] font-bold text-accent-400 transition-all duration-200 group-hover:border-accent-400/60 group-hover:shadow-glow-soft">
            db
          </span>
          <span className="hidden text-white/55 sm:inline">diogo.bortolotti</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className="group inline-flex items-baseline gap-1.5 rounded-md px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white/55 transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                <span className="text-[9px] text-accent-400/70 group-hover:text-accent-400">
                  {l.n}
                </span>
                <span>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggle}
            aria-pressed={lang === 'en'}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] text-white/70 transition-colors hover:border-accent-400/30 hover:text-accent-300"
          >
            <span className={lang === 'pt' ? 'text-accent-400' : 'text-white/40'}>PT</span>
            <span className="text-white/30">/</span>
            <span className={lang === 'en' ? 'text-accent-400' : 'text-white/40'}>EN</span>
          </button>
          <a
            href="#contato"
            className="inline-flex items-center gap-2 rounded-md border border-accent-400/40 bg-accent-400/[0.08] px-3 py-1.5 font-mono text-[11px] font-medium text-accent-300 transition-all hover:border-accent-400/70 hover:bg-accent-400/[0.14] hover:shadow-glow-soft"
          >
            {t.nav.cta}
            <span className="text-accent-400/70">→</span>
          </a>
        </div>

        <button
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="grid h-9 w-9 place-items-center rounded-md border border-white/10 bg-white/[0.02] text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={14} /> : <Menu size={14} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/[0.06] bg-ink-950/95 backdrop-blur-md md:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-6 py-3">
            {links.map((l) => (
              <li key={l.id} className="border-b border-white/[0.05] last:border-b-0">
                <a
                  href={`#${l.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-3 py-3 font-mono text-[12px] uppercase tracking-[0.16em] text-white/70 hover:text-white"
                >
                  <span className="text-accent-400/70">{l.n}</span>
                  <span>{l.label}</span>
                </a>
              </li>
            ))}
            <li className="mt-3 flex items-center justify-between">
              <button
                type="button"
                onClick={toggle}
                aria-pressed={lang === 'en'}
                className="inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-1.5 font-mono text-[12px]"
              >
                <span className={lang === 'pt' ? 'text-accent-400' : 'text-white/40'}>PT</span>
                <span className="text-white/30">/</span>
                <span className={lang === 'en' ? 'text-accent-400' : 'text-white/40'}>EN</span>
              </button>
              <a
                href="#contato"
                onClick={() => setOpen(false)}
                className="inline-flex items-center gap-2 rounded-md border border-accent-400/40 bg-accent-400/[0.08] px-3 py-1.5 font-mono text-[12px] text-accent-300"
              >
                {t.nav.cta} →
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}