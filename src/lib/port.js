import { GITHUB_TOKEN } from './github.js'

export const PORT_DIR = '.portfolio'
export const PORT_README_NAMES = ['README.md', 'readme.md', 'Readme.md']
export const PORT_COVER_NAMES = ['cover.png', 'cover.gif', 'cover.jpg', 'cover.jpeg', 'cover.webp']
export const PORT_IMAGE_EXTS = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'avif']
export const PORT_TAG_FILES = ['tags.json', 'tags.txt', 'tags.md', 'tags']

const API_BASE = 'https://api.github.com'

const HEADERS_BASE = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'diogo-portfolio-widget/1.0',
}
const HEADERS_AUTH = GITHUB_TOKEN
  ? { ...HEADERS_BASE, Authorization: `Bearer ${GITHUB_TOKEN}` }
  : HEADERS_BASE

async function getDirContents(owner, repo, path) {
  const url = `${API_BASE}/repos/${owner}/${repo}/contents/${encodeURIComponent(path).replace(/%2F/g, '/')}`
  const res = await fetch(url, { headers: HEADERS_AUTH })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`contents ${res.status}`)
  return res.json()
}

async function getFileText(owner, repo, path) {
  const url = `${API_BASE}/repos/${owner}/${repo}/contents/${encodeURIComponent(path).replace(/%2F/g, '/')}`
  const res = await fetch(url, { headers: HEADERS_AUTH })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`file ${res.status}`)
  const data = await res.json()
  if (!data?.content) return null
  try {
    const cleaned = data.content.replace(/\s/g, '')
    const binary = atob(cleaned)
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
    return new TextDecoder('utf-8').decode(bytes)
  } catch {
    return null
  }
}

const PORT_TAG_HEADING = /^#{1,6}\s+(tags|tecnologias|tecnologia|stack)\s*$/i

export function parsePortfolioTags(markdown) {
  if (!markdown) return []
  const tags = []
  let inTags = false
  for (const raw of markdown.split(/\r?\n/)) {
    const line = raw.trim()
    if (/^#{1,6}\s+/.test(line)) {
      inTags = PORT_TAG_HEADING.test(line)
      continue
    }
    if (!inTags || !line) continue
    const cleaned = line.replace(/^[-*+]\s+/, '').replace(/[`*_]/g, '')
    for (const part of cleaned.split(/[,;|]/)) {
      const tag = part.trim()
      if (tag && !tags.includes(tag)) tags.push(tag)
    }
  }
  return tags
}

function normalizeTagList(items) {
  const tags = []
  for (const item of items) {
    const tag = String(item ?? '').replace(/^[-*+]\s+/, '').replace(/[`*_]/g, '').trim()
    if (tag && !tags.includes(tag)) tags.push(tag)
  }
  return tags
}

export function parseTagFile(text, filename = '') {
  if (!text) return []
  if (filename.toLowerCase().endsWith('.json')) {
    try {
      const data = JSON.parse(text)
      if (Array.isArray(data)) return normalizeTagList(data)
      if (data && typeof data === 'object') {
        const parts = []
        for (const key of ['tags', 'languages', 'technologies']) {
          if (Array.isArray(data[key])) parts.push(...data[key])
        }
        return normalizeTagList(parts)
      }
    } catch {
      return []
    }
  }
  return normalizeTagList(text.split(/[\r\n,;|]+/))
}

export async function fetchRepoPortfolio(owner, repo) {
  const listing = await getDirContents(owner, repo, PORT_DIR)
  if (!Array.isArray(listing)) {
    return { exists: false, readme: null, cover: null, hoverPreview: null, gallery: [] }
  }
  return { exists: true, ...(await buildBundle(listing, owner, repo)) }
}

async function buildBundle(listing, owner, repo) {

  const entry = (name) => listing.find((e) => e.type === 'file' && e.name === name)
  const readmeEntry = PORT_README_NAMES.map(entry).find(Boolean)
  const coverEntry = PORT_COVER_NAMES.map(entry).find(Boolean)

  const otherImages = listing
    .filter((e) => {
      if (e.type !== 'file') return false
      if (e === coverEntry) return false
      if (e === readmeEntry) return false
      const ext = e.name.split('.').pop()?.toLowerCase()
      return PORT_IMAGE_EXTS.includes(ext)
    })
    .sort((a, b) => a.name.localeCompare(b.name))

  const gifEntry = otherImages.find((e) => e.name.toLowerCase().endsWith('.gif'))
  const hoverEntry = gifEntry || otherImages[0] || null

  const gallery = [coverEntry, ...otherImages].filter(Boolean).map((e) => ({
    name: e.name,
    url: e.download_url,
    animated: e.name.toLowerCase().endsWith('.gif'),
    isCover: e === coverEntry,
  }))

  const tagEntry = PORT_TAG_FILES.map(entry).find(Boolean)
  const tagFileText = tagEntry ? await getFileText(owner, repo, `${PORT_DIR}/${tagEntry.name}`) : null
  const readme = readmeEntry ? await getFileText(owner, repo, `${PORT_DIR}/${readmeEntry.name}`) : null
  const fileTags = parseTagFile(tagFileText, tagEntry?.name || '')
  const tags = fileTags.length ? fileTags : parsePortfolioTags(readme)

  return {
    readme: readme?.trim() || null,
    cover: coverEntry ? { name: coverEntry.name, url: coverEntry.download_url } : null,
    hoverPreview: hoverEntry ? { name: hoverEntry.name, url: hoverEntry.download_url, animated: !!gifEntry } : null,
    gallery,
    ...(tags.length ? { tags } : {}),
  }
}
