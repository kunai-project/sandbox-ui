import { api, apiRequest, fetchAPI, type Analysis, type AnalysesSearchResult } from './api'
import { config } from './config'

export async function lastAnalysisByHash(hash: string | null): Promise<Analysis | null> {
  if (!hash) return null

  const params = new URLSearchParams()
  params.append('hash', hash)

  const search_res = await fetchAPI<AnalysesSearchResult>(
    apiRequest(api.endpoints.analysesSearch, undefined, params),
  )

  if (!search_res) {
    return null
  }

  const analyses = search_res.analyses

  if (!analyses.length) {
    return null
  }

  return analyses[0]
}

/** Full date and time, 24-hour, with the time zone (e.g. "27/11/2026, 09:46:23 CET"). */
export function formatDate(timestamp: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
    hour12: false,
  }).format(new Date(timestamp))
}

/** Short relative time (e.g. "5 min ago"). */
export function timeAgo(timestamp: string): string {
  const seconds = Math.max(0, (Date.now() - new Date(timestamp).getTime()) / 1000)
  if (seconds < 60) return 'just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} h ago`
  return `${Math.floor(seconds / 86400)} d ago`
}

/** Waits config.devLoadingDelayMs on the Vite dev server only, so loading states can be reviewed. */
export async function devLoadingDelay(): Promise<void> {
  if (import.meta.env.DEV && config.devLoadingDelayMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, config.devLoadingDelayMs))
  }
}
