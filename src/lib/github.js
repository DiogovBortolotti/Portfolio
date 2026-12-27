import { FALLBACK_PROJECTS } from './profile.js'

const API_BASE = 'https://api.github.com'
const USER = 'DiogovBortolotti'

const HEADERS = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'diogo-portfolio-widget/1.0',
}

export const GITHUB_TOKEN = (import.meta.env.VITE_GITHUB_TOKEN || '').trim()

export const PROJECTS_PAGE_SIZE = 6

export async function fetchRepos() {
  const tryFetch = () => fetch(
    `${API_BASE}/users/${USER}/repos?sort=updated&per_page=30&type=owner`,
    { headers: GITHUB_TOKEN ? { ...HEADERS, Authorization: `Bearer ${GITHUB_TOKEN}` } : HEADERS },
  )

  try {
    const res = await tryFetch()
    if (!res.ok) throw new Error(`github api ${res.status}`)
    const data = await res.json()
    if (!Array.isArray(data)) throw new Error('unexpected payload')
    if (data.length === 0) {
      return { repos: FALLBACK_PROJECTS, raw: [], fallback: true }
    }
    const filtered = data.filter((r) => !r.fork && !r.archived && r.size > 0)
    return {
      raw: filtered,
      fallback: false,
      repos: filtered.map((r) => ({
        id: String(r.id),
        title: r.name,
        owner: r.owner?.login || USER,
        repo: r.name,
        description: r.description || '—',
        tags: r.topics?.length ? r.topics.slice(0, 6) : (r.language ? [r.language] : []),
        url: r.html_url,
        stars: r.stargazers_count,
        language: r.language,
        languages: r.language ? [r.language] : [],
        live: true,
      })),
    }
  } catch {
    return { repos: FALLBACK_PROJECTS, raw: [], fallback: true }
  }
}

export function computeLanguageStats(rawRepos, fallbackRepos = FALLBACK_PROJECTS) {
  const sources = (rawRepos && rawRepos.length > 0) ? rawRepos : fallbackRepos
  if (!Array.isArray(sources) || sources.length === 0) return []
  const counts = {}
  sources.forEach((r) => {
    const langs = r._allLanguages || r.languages || (r.language ? [r.language] : [])
    langs.forEach((l) => {
      if (l) counts[l] = (counts[l] || 0) + 1
    })
  })
  const total = Object.values(counts).reduce((a, b) => a + b, 0)
  if (total === 0) return []
  return Object.entries(counts)
    .map(([name, count]) => ({
      name,
      count,
      pct: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6)
}

export const GITHUB_WIDGETS = {
  streak: `https://streak-stats.demolab.com?user=${USER}&theme=tokyonight&hide_border=true&background=0B0D10&stroke=252A33&ring=39FF88&fire=39FF88&currStreakLabel=39FF88&sideLabels=39FF88&dates=9CA3AF&currStreakNum=FFFFFF&sideNums=FFFFFF`,
  stats: `https://github-readme-stats.vercel.app/api?username=${USER}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0B0D10&title_color=39FF88&text_color=E5E7EB&icon_color=39FF88`,
}
