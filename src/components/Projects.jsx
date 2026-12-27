import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Github, Star } from 'lucide-react'
import { fetchRepos, PROJECTS_PAGE_SIZE } from '../lib/github.js'
import { fetchRepoPortfolio } from '../lib/port.js'
import { useI18n } from '../i18n/I18nProvider.jsx'
import Reveal from './Reveal.jsx'

function renderInline(text, keyPrefix) {
  const parts = []
  let rest = text
  let i = 0
  while (rest.length > 0) {
    const boldMatch = /^\*\*(.+?)\*\*/.exec(rest)
    const codeMatch = /^`([^`]+)`/.exec(rest)
    const italicMatch = /^\*(.+?)\*/.exec(rest)
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)/.exec(rest)
    if (boldMatch) {
      parts.push(<strong key={`${keyPrefix}-b-${i++}`} className="text-white">{boldMatch[1]}</strong>)
      rest = rest.slice(boldMatch[0].length)
    } else if (codeMatch) {
      parts.push(<code key={`${keyPrefix}-c-${i++}`} className="rounded bg-white/[0.08] px-1 py-0.5 font-mono text-[12px] text-accent-300">{codeMatch[1]}</code>)
      rest = rest.slice(codeMatch[0].length)
    } else if (italicMatch) {
      parts.push(<em key={`${keyPrefix}-i-${i++}`}>{italicMatch[1]}</em>)
      rest = rest.slice(italicMatch[0].length)
    } else if (linkMatch) {
      parts.push(
        <a key={`${keyPrefix}-l-${i++}`} href={linkMatch[2]} target="_blank" rel="noreferrer noopener" className="text-accent-300 underline decoration-accent-400/40 underline-offset-2 hover:text-accent-200">
          {linkMatch[1]}
        </a>,
      )
      rest = rest.slice(linkMatch[0].length)
    } else {
      const idx = rest.search(/[*`[]/)
      const chunk = idx === -1 ? rest : rest.slice(0, idx)
      parts.push(<span key={`${keyPrefix}-t-${i++}`}>{chunk}</span>)
      rest = idx === -1 ? '' : rest.slice(idx)
    }
  }
  return parts
}

function renderMarkdown(md) {
  if (!md) return null
  const lines = md.split(/\r?\n/)
  const blocks = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    if (!line.trim()) { i += 1; continue }
    const fence = /^```/.exec(line)
    if (fence) {
      const code = []
      i += 1
      while (i < lines.length && !/^```/.test(lines[i])) {
        code.push(lines[i])
        i += 1
      }
      i += 1
      blocks.push(
        <pre key={blocks.length} className="my-3 overflow-x-auto rounded-md border border-white/[0.08] bg-ink-900/80 p-3 font-mono text-[12px] text-white/80">
          <code>{code.join('\n')}</code>
        </pre>,
      )
      continue
    }
    const heading = /^(#{1,6})\s+(.+)$/.exec(line)
    if (heading) {
      const level = heading[1].length
      const text = heading[2]
      const className = level === 1
        ? 'mt-4 font-mono text-[18px] font-semibold text-white'
        : level === 2
          ? 'mt-4 font-mono text-[15px] font-semibold text-white'
          : 'mt-3 font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-accent-300'
      const Tag = `h${Math.min(level, 6)}`
      blocks.push(<Tag key={blocks.length} className={className}>{renderInline(text, `h${blocks.length}`)}</Tag>)
      i += 1
      continue
    }
    const paragraph = [line]
    i += 1
    while (i < lines.length && lines[i].trim() && !/^#{1,6}\s/.test(lines[i]) && !/^```/.test(lines[i])) {
      paragraph.push(lines[i])
      i += 1
    }
    blocks.push(
      <p key={blocks.length} className="my-2 text-[14px] leading-relaxed text-white/80">
        {renderInline(paragraph.join(' '), `p${blocks.length}`)}
      </p>,
    )
  }
  return blocks
}

function RepoCard({ repo, index, fallback, t, onOpen, onHover }) {
  const isFallback = repo.fallback || fallback
  const tags = Array.isArray(repo.tags) ? repo.tags : []

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(repo)}
      onMouseEnter={() => onHover && onHover(repo)}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="ide-window group flex flex-col overflow-hidden text-left transition-all duration-500 hover:-translate-y-0.5 hover:border-accent-400/30 hover:shadow-glow-soft"
    >
      <div className="ide-header">
        <span className="ide-dot bg-[#ff5f57]" />
        <span className="ide-dot bg-[#febc2e]" />
        <span className="ide-dot bg-[#28c840]" />
        <span className="ml-3 truncate font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
          {t.projects.tabPlaceholder}/{repo.title}
        </span>
        {isFallback && (
          <span className="ml-auto inline-flex items-center gap-1 rounded-md border border-accent-400/30 bg-accent-400/[0.08] px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-300">
            placeholder
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col bg-ink-900 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-mono text-[15px] font-semibold text-white transition-colors duration-300 group-hover:text-accent-300">
            {repo.title}
          </h3>
          {!isFallback && typeof repo.stars === 'number' && (
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-white/40">
              <Star size={10} />
              {repo.stars}
            </span>
          )}
        </div>

        <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-white/65">
          {repo.description}
        </p>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.slice(0, 6).map((tag) => (
              <Fragment key={tag}><span className="pill">{tag}</span>{' '}</Fragment>
            ))}
          </div>
        )}

        <span className="mt-5 inline-flex items-center gap-2 font-mono text-[12px] text-white/70 transition-colors duration-200 group-hover:text-accent-300">
          <Github size={12} />
          {t.projects.viewRepo}
          <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      {repo.hoverPreview && (
        <div className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="relative max-h-[80vh] max-w-[80vw] overflow-hidden rounded-md border border-accent-400/40 bg-ink-900 shadow-glow-soft">
            <img
              src={repo.hoverPreview.url}
              alt={`${repo.title} preview`}
              loading="lazy"
              decoding="async"
              className="max-h-[80vh] max-w-[80vw] object-contain"
            />
            {repo.hoverPreview.animated && (
              <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md border border-accent-400/40 bg-ink-900/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent-300">
                gif · {repo.title}
              </div>
            )}
          </div>
        </div>
      )}
    </motion.button>
  )
}

function ProjectModal({ repo, onClose }) {
  const { t } = useI18n()
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [focusedImage, setFocusedImage] = useState(null)

  useEffect(() => {
    if (!repo) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (focusedImage) setFocusedImage(null)
        else onClose()
      }
      if (focusedImage) return
      if (e.key === 'ArrowRight' && repo.gallery?.length > 1) {
        setGalleryIndex((i) => (i + 1) % repo.gallery.length)
      }
      if (e.key === 'ArrowLeft' && repo.gallery?.length > 1) {
        setGalleryIndex((i) => (i - 1 + repo.gallery.length) % repo.gallery.length)
      }
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [repo, onClose, focusedImage])

  useEffect(() => {
    setGalleryIndex(0)
    setFocusedImage(null)
  }, [repo?.id])

  if (!repo) return null

  const images = Array.isArray(repo.gallery) ? repo.gallery : []
  const currentImage = images[galleryIndex]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink-950/80 px-4 py-10 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="ide-window relative w-full max-w-5xl"
      >
        <div className="ide-header">
          <span className="ide-dot bg-[#ff5f57]" />
          <span className="ide-dot bg-[#febc2e]" />
          <span className="ide-dot bg-[#28c840]" />
          <span className="ml-3 truncate font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
            ~/projects/{repo.title}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.close}
            className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded-md text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={14} />
          </button>
        </div>

        <div className="bg-ink-900 p-6 sm:p-8">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="font-mono text-[20px] font-semibold text-white">{repo.title}</h3>
              {Array.isArray(repo.tags) && repo.tags.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {repo.tags.slice(0, 6).map((tag) => (
                    <Fragment key={tag}><span className="pill">{tag}</span>{' '}</Fragment>
                  ))}
                </div>
              )}
            </div>
            <a
              href={repo.url}
              target="_blank"
              rel="noreferrer noopener"
              className="ide-window inline-flex items-center gap-2 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent-300 transition-all hover:-translate-y-0.5 hover:border-accent-400/40 hover:text-accent-200"
            >
              <Github size={12} />
              {t.projects.viewRepo}
              <ArrowUpRight size={12} />
            </a>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
            <div className="min-w-0">
              {repo.readme ? (
                <div className="border-t border-white/[0.06] pt-5">
                  {renderMarkdown(repo.readme)}
                </div>
              ) : repo.exists === false ? (
                <div className="mt-6 flex items-start gap-3 border-t border-white/[0.06] pt-5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.04] font-mono text-[10px] text-white/40">!</span>
                  <p className="text-[13px] font-mono text-white/70">{t.projects.noDocs}</p>
                </div>
              ) : (
                <div className="mt-6 flex items-start gap-3 border-t border-white/[0.06] pt-5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.04] font-mono text-[10px] text-white/40">!</span>
                  <p className="text-[13px] font-mono text-white/70">{t.projects.noReadme}</p>
                </div>
              )}
            </div>

            {images.length > 0 && (
              <div className="flex min-w-0 flex-col gap-3 border-t border-white/[0.06] pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
                    {t.projects.galleryLabel} · {galleryIndex + 1}/{images.length}
                  </span>
                  {images.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setGalleryIndex((i) => (i - 1 + images.length) % images.length)}
                        aria-label={t.projects.prev}
                        className="ide-window inline-flex h-7 w-7 items-center justify-center text-white/70 transition-colors hover:border-accent-400/30 hover:text-accent-300"
                      >
                        <ChevronLeft size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setGalleryIndex((i) => (i + 1) % images.length)}
                        aria-label={t.projects.next}
                        className="ide-window inline-flex h-7 w-7 items-center justify-center text-white/70 transition-colors hover:border-accent-400/30 hover:text-accent-300"
                      >
                        <ChevronRight size={12} />
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => currentImage && setFocusedImage(currentImage)}
                  aria-label={`focar ${currentImage?.name}`}
                  className="group relative overflow-hidden rounded-md border border-white/[0.06] bg-ink-900 transition-colors hover:border-accent-400/40"
                >
                  <img
                    key={currentImage?.url}
                    src={currentImage?.url}
                    alt={currentImage?.name}
                    decoding="async"
                    loading="lazy"
                    className="block max-h-[40vh] w-full object-contain"
                  />
                  {currentImage?.animated && (
                    <div className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-md border border-accent-400/40 bg-ink-900/80 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-300">
                      gif
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-end p-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <span className="rounded-md border border-white/10 bg-ink-900/80 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/80">
                      click p/ foco
                    </span>
                  </div>
                </button>

                {images.length > 1 && (
                  <div className="flex max-h-32 flex-wrap gap-2 overflow-y-auto">
                    {images.map((img, i) => (
                      <button
                        key={img.url}
                        type="button"
                        onClick={() => setGalleryIndex(i)}
                        aria-label={img.name}
                        className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md border transition-colors ${
                          i === galleryIndex
                            ? 'border-accent-400/60'
                            : 'border-white/[0.06] hover:border-accent-400/30'
                        }`}
                      >
                        <img
                          src={img.url}
                          alt={img.name}
                          decoding="async"
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        {img.animated && (
                          <div className="absolute right-1 top-1 rounded-sm border border-accent-400/40 bg-ink-900/80 px-1 font-mono text-[8px] uppercase tracking-[0.1em] text-accent-300">
                            gif
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {focusedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-950/95 px-4 py-8 backdrop-blur-sm"
            onClick={() => setFocusedImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="ide-window relative w-full max-w-5xl"
            >
              <div className="ide-header">
                <span className="ide-dot bg-[#ff5f57]" />
                <span className="ide-dot bg-[#febc2e]" />
                <span className="ide-dot bg-[#28c840]" />
                <span className="ml-3 truncate font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
                  ~/projects/{repo.title}/{focusedImage.name}
                </span>
                <button
                  type="button"
                  onClick={() => setFocusedImage(null)}
                  aria-label={t.projects.close}
                  className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded-md text-white/60 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="flex items-center justify-center bg-ink-950 p-4 sm:p-6">
                <img
                  src={focusedImage.url}
                  alt={focusedImage.name}
                  decoding="async"
                  className="max-h-[80vh] max-w-full object-contain"
                />
              </div>
              {focusedImage.animated && (
                <div className="border-t border-white/[0.06] px-6 py-2 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-accent-300">
                  gif · animado · esc p/ fechar
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const portfolioCache = new Map()

function loadRepoPortfolio(repo) {
  if (!repo.owner || !repo.repo) return Promise.resolve(repo)
  if (portfolioCache.has(repo.id)) return portfolioCache.get(repo.id)
  const promise = (async () => {
    try {
      const bundle = await fetchRepoPortfolio(repo.owner, repo.repo)
      return { ...repo, ...(bundle || {}), coverLoading: false }
    } catch {
      return { ...repo, coverLoading: false }
    }
  })()
  portfolioCache.set(repo.id, promise)
  return promise
}

export default function Projects() {
  const { t } = useI18n()
  const [state, setState] = useState({ status: 'loading', repos: [] })
  const [page, setPage] = useState(1)
  const [activeRepo, setActiveRepo] = useState(null)

  useEffect(() => {
    let alive = true
    fetchRepos().then(({ repos }) => {
      if (!alive) return
      setState({
        status: repos[0]?.live ? 'live' : 'fallback',
        repos,
      })
    })
    return () => { alive = false }
  }, [])

  const handleHover = (repo) => {
    if (repo.fallback) return
    if (repo.hoverPreview) return
    if (repo.branch === 'loading') return
    setState((prev) => ({
      ...prev,
      repos: prev.repos.map((r) => (r.id === repo.id ? { ...r, branch: 'loading' } : r)),
    }))
    loadRepoPortfolio(repo).then((hydrated) => {
      setState((prev) => ({
        ...prev,
        repos: prev.repos.map((r) => (r.id === repo.id ? { ...hydrated, branch: 'loaded' } : r)),
      }))
    })
  }

  const handleOpen = (repo) => {
    if (repo.fallback) {
      setActiveRepo(repo)
      return
    }
    if (repo.branch === 'loaded') {
      setActiveRepo(repo)
      return
    }
    loadRepoPortfolio(repo).then((hydrated) => {
      setState((prev) => ({
        ...prev,
        repos: prev.repos.map((r) => (r.id === repo.id ? { ...hydrated, branch: 'loaded' } : r)),
      }))
      setActiveRepo({ ...hydrated, branch: 'loaded' })
    })
  }

  const totalPages = Math.max(1, Math.ceil(state.repos.length / PROJECTS_PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const visibleRepos = useMemo(() => {
    const start = (currentPage - 1) * PROJECTS_PAGE_SIZE
    return state.repos.slice(start, start + PROJECTS_PAGE_SIZE)
  }, [state.repos, currentPage])

  const preloadedRef = useRef(new Set())
  useEffect(() => {
    if (state.status !== 'live') return
    visibleRepos.forEach((repo) => {
      if (repo.fallback || repo.branch || preloadedRef.current.has(repo.id)) return
      preloadedRef.current.add(repo.id)
      setState((prev) => ({
        ...prev,
        repos: prev.repos.map((r) => (r.id === repo.id ? { ...r, branch: 'loading' } : r)),
      }))
      loadRepoPortfolio(repo).then((hydrated) => {
        setState((prev) => ({
          ...prev,
          repos: prev.repos.map((r) => (r.id === repo.id ? { ...hydrated, branch: 'loaded' } : r)),
        }))
      })
    })
  }, [visibleRepos, state.status])

  const canPrev = currentPage > 1
  const canNext = currentPage < totalPages && state.repos.length > PROJECTS_PAGE_SIZE

  const goPrev = () => { if (canPrev) setPage((p) => p - 1) }
  const goNext = () => { if (canNext) setPage((p) => p + 1) }

  return (
    <section id="projetos" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mb-12 flex items-baseline gap-6">
          <span className="section-number">03 / {t.nav.projetos}</span>
          <span className="section-rule" />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="flex flex-col gap-5">
            <Reveal as="h2" className="display-2 text-balance">
              {t.projects.heading}
              <br />
              <span className="text-accent-400">{t.projects.headingAccent}</span>
            </Reveal>
            <Reveal delay={1} className="lead text-white/72">
              {t.projects.lead}
            </Reveal>

            <Reveal delay={2}>
              <div className="mt-2 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    state.status === 'loading'
                      ? 'animate-pulse-dot bg-accent-400'
                      : state.status === 'live'
                      ? 'bg-accent-400'
                      : 'bg-white/40'
                  }`}
                />
                {state.status === 'loading' && t.projects.loading}
                {state.status === 'live' && 'api.github.com · ok'}
                {state.status === 'fallback' && t.projects.error}
              </div>
            </Reveal>
          </div>

          <div className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {state.status === 'loading' &&
                Array.from({ length: PROJECTS_PAGE_SIZE }).map((_, i) => (
                  <div
                    key={i}
                    className="ide-window h-44 animate-pulse bg-ink-900/40"
                    aria-hidden
                  />
                ))}
              <AnimatePresence>
                {visibleRepos.map((repo, i) => (
                  <RepoCard
                    key={`${repo.id}-${currentPage}`}
                    repo={repo}
                    index={i}
                    fallback={state.status === 'fallback'}
                    t={t}
                    onHover={handleHover}
                    onOpen={handleOpen}
                  />
                ))}
              </AnimatePresence>
            </div>

            {state.status !== 'loading' && state.repos.length > PROJECTS_PAGE_SIZE && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-5">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                  {t.projects.pageOf(currentPage, totalPages, state.repos.length)}
                </span>

                <div className="flex items-center gap-2">
                  {canPrev && (
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label={t.projects.prev}
                      className="ide-window inline-flex items-center justify-center gap-2 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-400/30 hover:text-accent-300"
                    >
                      <ChevronLeft size={12} />
                      {t.projects.prev}
                    </button>
                  )}

                  {canNext && (
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label={t.projects.next}
                      className="ide-window inline-flex items-center justify-center gap-2 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-400/40 hover:text-accent-200 hover:shadow-glow-soft"
                    >
                      {t.projects.next}
                      <ChevronRight size={12} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeRepo && (
          <ProjectModal repo={activeRepo} onClose={() => setActiveRepo(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
