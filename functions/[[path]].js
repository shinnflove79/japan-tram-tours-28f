const LOCALE_QUERY_TO_PATH = {
  en: '',
  ja: 'ja',
  'zh-TW': 'zh-tw',
}

const normalizeLocaleQuery = (value) => {
  if (typeof value !== 'string') return null

  const normalized = value.trim().toLowerCase()
  if (normalized === 'en') return 'en'
  if (normalized === 'ja') return 'ja'
  if (normalized === 'zh-tw') return 'zh-TW'

  return null
}

const normalizePath = (pathname) => {
  if (!pathname || pathname === '/') return '/'
  const collapsed = pathname.replace(/\/{2,}/g, '/')
  return collapsed.endsWith('/') ? collapsed.slice(0, -1) || '/' : collapsed
}

const hasFileExtension = (pathname) => /\/[^/]+\.[^/]+$/.test(pathname)

const stripLocalePrefix = (pathname) => {
  const normalized = normalizePath(pathname)
  const match = normalized.match(/^\/(?:en|ja|zh-tw)(\/.*)?$/i)

  if (!match) return normalized
  return match[1] || '/'
}

const buildLocalizedPath = (pathname, locale) => {
  const basePath = stripLocalePrefix(pathname)
  const segment = LOCALE_QUERY_TO_PATH[locale] || ''

  const localizedPath = !segment ? basePath : basePath === '/' ? `/${segment}` : `/${segment}${basePath}`

  return localizedPath
}

export async function onRequest(context) {
  const request = context.request
  const url = new URL(request.url)
  const normalizedPath = normalizePath(url.pathname)
  const queryLocale = normalizeLocaleQuery(url.searchParams.get('lang'))
  const hasExtension = hasFileExtension(normalizedPath)

  if (queryLocale && (!hasExtension || normalizedPath.endsWith('.html'))) {
    url.pathname = buildLocalizedPath(normalizedPath, queryLocale)
    url.searchParams.delete('lang')
    return Response.redirect(url.toString(), 301)
  }

  if (/^\/en(?:\/|$)/i.test(normalizedPath)) {
    url.pathname = stripLocalePrefix(normalizedPath)
    return Response.redirect(url.toString(), 301)
  }

  if (!hasExtension) {
    const canonicalPath = normalizedPath.replace(/^\/(ja|zh-tw)(?=\/|$)/i, (prefix) => prefix.toLowerCase())
    if (url.pathname !== canonicalPath) {
      url.pathname = canonicalPath
      return Response.redirect(url.toString(), 308)
    }
  }

  // Pages resolves pretty paths to their HTML assets and serves the top-level
  // 404.html with status 404 when a static asset is missing.
  const response = await context.next()
  if (url.pathname === '/404' && (response.ok || response.status === 304)) {
    const headers = new Headers(response.headers)
    headers.delete('etag')
    return new Response(response.body, { status: 404, headers })
  }
  return response
}
