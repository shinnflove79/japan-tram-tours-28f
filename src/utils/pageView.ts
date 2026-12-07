const campaignKeys = new Set([
  'utm_id', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
  'utm_source_platform', 'utm_creative_format', 'utm_marketing_tactic',
  'gclid', 'dclid', 'gbraid', 'wbraid',
])

function analyticsUrl(value: string) {
  if (!value) return ''

  const url = new URL(value)
  url.hash = ''
  for (const key of [...url.searchParams.keys()]) {
    if (!campaignKeys.has(key)) url.searchParams.delete(key)
  }
  return url.href
}

let lastPageLocation = ''

export function sendPageView(title: string, path: string) {
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag
  if (!gtag) return

  const pageLocation = analyticsUrl(window.location.href)
  gtag('event', 'page_view', {
    page_title: title,
    page_location: pageLocation,
    page_path: path,
    page_referrer: lastPageLocation || analyticsUrl(document.referrer),
  })
  lastPageLocation = pageLocation
}
