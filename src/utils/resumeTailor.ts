import { portfolio, type Portfolio } from '../data/portfolio'

export type BulletSuggestion = {
  role: string
  company: string
  original: string
  suggested: string
  relevanceScore: number
  keywordsToAdd: string[]
}

export type TailorResult = {
  jdKeywords: string[]
  matchedKeywords: string[]
  missingKeywords: string[]
  overallScore: number
  summarySuggestion: string
  bulletSuggestions: BulletSuggestion[]
}

const TERM_PATTERNS: Record<string, RegExp> = {
  react: /\breact(\.?js|js)?\b/i,
  'next.js': /\bnext(\.?js|js)\b/i,
  typescript: /\btypescript\b|\bts\b/i,
  javascript: /\bjavascript\b|\bes6\+?\b|\bjs\b/i,
  'redux toolkit': /\bredux(\s+toolkit)?\b/i,
  'react query': /\breact\s+query\b|\btanstack\s+query\b/i,
  graphql: /\bgraphql\b/i,
  'rest apis': /\brest(\s*ful)?(\s+api)?s?\b/i,
  tailwind: /\btailwind(\s*css)?\b/i,
  'material ui': /\bmaterial\s*ui\b|\bmui\b/i,
  jest: /\bjest\b/i,
  cypress: /\bcypress\b/i,
  figma: /\bfigma\b/i,
  webpack: /\bwebpack\b/i,
  seo: /\bseo\b/i,
  ssr: /\bssr\b|\bserver[\s-]side\s+rendering\b/i,
  ssg: /\bssg\b|\bstatic\s+site\s+generation\b/i,
  accessibility: /\baccessibility\b|\ba11y\b|\bwcag\b/i,
  performance: /\bperformance\b|\bcore\s+web\s+vitals\b|\blcp\b|\bcls\b/i,
  'ci/cd': /\bci\/?cd\b|\bcontinuous\s+(integration|delivery)\b/i,
  agile: /\bagile\b|\bscrum\b/i,
  axios: /\baxios\b/i,
  'apollo client': /\bapollo(\s+client)?\b/i,
  html5: /\bhtml5?\b/i,
  css3: /\bcss3?\b/i,
  'code splitting': /\bcode\s+splitting\b/i,
  'lazy loading': /\blazy\s+loading\b/i,
  memoization: /\bmemoization\b|\bmemo\b/i,
  shadcn: /\bshadcn\b/i,
  'react testing library': /\breact\s+testing\s+library\b|\brtl\b/i,
}

function flattenSkills(data: Portfolio): string[] {
  const fromGroups = data.skillGroups.flatMap((g) => g.items)
  const normalized = fromGroups.map((s) =>
    s
      .toLowerCase()
      .replace(/\s*\([^)]*\)/g, '')
      .trim(),
  )
  return [...new Set(normalized)]
}

function termInText(text: string, term: string): boolean {
  const pattern = TERM_PATTERNS[term]
  if (pattern) return pattern.test(text)
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\b${escaped}\\b`, 'i').test(text)
}

export function extractJdKeywords(jobDescription: string, vocabulary: string[]): string[] {
  if (!jobDescription.trim()) return []
  return vocabulary.filter((term) => termInText(jobDescription, term))
}

function buildResumeCorpus(data: Portfolio): string {
  const parts = [
    data.summary,
    ...data.skillGroups.flatMap((g) => g.items),
    ...data.experience.flatMap((job) => job.bullets),
    ...data.projects.flatMap((p) => p.points),
  ]
  return parts.join(' ')
}

function keywordsInText(text: string, keywords: string[]): string[] {
  return keywords.filter((term) => termInText(text, term))
}

function keywordsMissingFromText(text: string, keywords: string[]): string[] {
  return keywords.filter((term) => !termInText(text, term))
}

function formatTerms(terms: string[]): string {
  return terms
    .map((t) => t.replace(/\b\w/g, (c) => c.toUpperCase()))
    .join(', ')
}

export function suggestBullet(original: string, keywordsToAdd: string[]): string {
  if (keywordsToAdd.length === 0) return original

  const formatted = formatTerms(keywordsToAdd.slice(0, 2))
  const trimmed = original.trim()

  if (/\busing\b/i.test(trimmed)) {
    return trimmed.replace(
      /\b(using\s+)([^.]+)(\.?)$/i,
      (_, prefix, techs, end) => `${prefix}${techs}, ${formatted}${end || '.'}`,
    )
  }

  if (trimmed.endsWith('.')) {
    return `${trimmed.slice(0, -1)}, applying ${formatted} in production workflows.`
  }

  return `${trimmed}, with demonstrated experience in ${formatted}.`
}

function suggestSummary(summary: string, missingKeywords: string[]): string {
  if (missingKeywords.length === 0) return summary
  const formatted = formatTerms(missingKeywords.slice(0, 3))
  const base = summary.trim().replace(/\.$/, '')
  return `${base}. Additional alignment with this role: ${formatted}.`
}

export function tailorResume(jobDescription: string): TailorResult | null {
  const jd = jobDescription.trim()
  if (!jd) return null

  const vocabulary = flattenSkills(portfolio)
  const jdKeywords = extractJdKeywords(jd, vocabulary)
  const corpus = buildResumeCorpus(portfolio)
  const matchedKeywords = keywordsInText(corpus, jdKeywords)
  const missingKeywords = jdKeywords.filter((k) => !matchedKeywords.includes(k))

  const overallScore =
    jdKeywords.length === 0
      ? 0
      : Math.round((matchedKeywords.length / jdKeywords.length) * 100)

  const summarySuggestion = suggestSummary(portfolio.summary, missingKeywords)

  const bulletSuggestions: BulletSuggestion[] = portfolio.experience.flatMap((job) =>
    job.bullets.map((bullet) => {
      const present = keywordsInText(bullet, jdKeywords)
      const relevanceScore =
        jdKeywords.length === 0 ? 0 : Math.round((present.length / jdKeywords.length) * 100)

      const keywordsToAdd = keywordsMissingFromText(bullet, jdKeywords).filter((term) =>
        termInText(corpus, term),
      )

      return {
        role: job.role,
        company: job.company,
        original: bullet,
        suggested: suggestBullet(bullet, keywordsToAdd),
        relevanceScore,
        keywordsToAdd,
      }
    }),
  )

  bulletSuggestions.sort((a, b) => b.relevanceScore - a.relevanceScore)

  return {
    jdKeywords,
    matchedKeywords,
    missingKeywords,
    overallScore,
    summarySuggestion,
    bulletSuggestions,
  }
}
