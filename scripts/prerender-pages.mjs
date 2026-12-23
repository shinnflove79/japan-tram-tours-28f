import { railTripRoutes } from '../src/data/railTripRoute.mjs'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import enMessages from '../src/locales/en.json' with { type: 'json' }
import jaMessages from '../src/locales/ja.json' with { type: 'json' }
import zhTWMessages from '../src/locales/zh-TW.json' with { type: 'json' }
import { loadStaticRenderer } from './static-html.mjs'
import {
  SITE_NAME,
  SUPPORTED_LOCALES,
  STATIC_PAGE_PATHS,
  buildLocalizedPath,
  getNotFoundMetadata,
  getPageMetadata,
  shareImageAttributes,
} from '../src/seo/pageMetadata.mjs'

const LOCALE_MESSAGES = { en: enMessages, ja: jaMessages, 'zh-TW': zhTWMessages }
import homeHero from '../src/data/homeHero.json' with { type: 'json' }

const previewBuild = process.env.CF_PAGES === '1' && process.env.CF_PAGES_BRANCH !== 'main'
const root = process.cwd()
const distDir = resolve(root, 'dist')
const templatePath = resolve(distDir, 'index.html')
const tramsSourcePath = resolve(root, 'src/data/trams.ts')
const insightsSourcePath = resolve(root, 'src/data/insights.ts')
const tramHelperPath = resolve(root, 'src/utils/tramHelper.ts')

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

const extractLiteral = (source, marker, openChar, closeChar) => {
  const markerIndex = source.indexOf(marker)
  if (markerIndex === -1) {
    throw new Error(`Failed to find marker: ${marker}`)
  }

  const assignmentIndex = source.indexOf('=', markerIndex)
  const start = source.indexOf(openChar, assignmentIndex === -1 ? markerIndex : assignmentIndex)
  if (start === -1) {
    throw new Error(`Failed to find opening ${openChar} after marker: ${marker}`)
  }

  let depth = 0
  let quote = null
  let escaped = false

  for (let index = start; index < source.length; index += 1) {
    const character = source[index]

    if (quote) {
      if (escaped) {
        escaped = false
        continue
      }

      if (character === '\\') {
        escaped = true
        continue
      }

      if (character === quote) {
        quote = null
      }
      continue
    }

    if (character === "'" || character === '"' || character === '`') {
      quote = character
      continue
    }

    if (character === openChar) {
      depth += 1
    } else if (character === closeChar) {
      depth -= 1
      if (depth === 0) {
        return source.slice(start, index + 1)
      }
    }
  }

  throw new Error(`Failed to parse literal for marker: ${marker}`)
}

const evaluateLiteral = (literal) => Function(`return (${literal})`)()

const tramsSource = readFileSync(tramsSourcePath, 'utf8')
const insightsSource = readFileSync(insightsSourcePath, 'utf8')
const tramHelperSource = readFileSync(tramHelperPath, 'utf8')
const template = readFileSync(templatePath, 'utf8')
const emptyRoot = '<div id="app"></div>'
if (!template.includes(emptyRoot)) throw new Error('Missing application root in build template')
const renderStaticPage = await loadStaticRenderer()

const trams = evaluateLiteral(extractLiteral(tramsSource, 'export const trams:', '[', ']'))
const insights = evaluateLiteral(extractLiteral(insightsSource, 'export const insights:', '[', ']'))
const tramKeyMap = evaluateLiteral(extractLiteral(tramHelperSource, 'const tramKeyMap', '{', '}'))

const buildHeadMarkup = (metadata) => {
  const { title, description, canonical, image, alternates, indexable, structuredData } = metadata
  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="${indexable && !previewBuild ? 'index, follow' : 'noindex, follow'}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    ...alternates.map(
      ({ language, href }) => `<link rel="alternate" hreflang="${language}" href="${href}" />`,
    ),
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    ...(image ? [`<meta property="og:image" content="${escapeHtml(image)}" />`] : []),
    ...shareImageAttributes(metadata)
      .filter(([, , value]) => value !== undefined)
      .map(([key, name, value]) => `<meta ${key}="${name}" content="${escapeHtml(value)}" />`),
    `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${escapeHtml(metadata.twitterTitle ?? title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.twitterDescription ?? description)}" />`,
    ...(image ? [`<meta name="twitter:image" content="${escapeHtml(image)}" />`] : []),
    ...(structuredData
      ? [`<script id="transport-guide-jsonld" type="application/ld+json">${structuredData}</script>`]
      : []),
  ].join('\n    ')
}

const renderPage = (language, headMarkup) => template
  .replace(/<html lang="[^"]+">/, `<html lang="${language}">`)
  .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/gi, '')
  .replace(/<meta\s+name="robots"[\s\S]*?\/>\s*/gi, '')
  .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
  .replace('</head>', () => `    ${headMarkup}\n  </head>`)

const writePage = async (path, locale, content) => {
  const metadata = getPageMetadata(path, locale, content)
  if (!metadata) throw new Error(`Missing page metadata for ${locale} ${path}`)

  const localizedPath = buildLocalizedPath(path, locale)
  const outputPath = localizedPath === '/'
    ? templatePath
    : resolve(distDir, `${localizedPath.slice(1)}.html`)

  let html = renderPage(metadata.language, buildHeadMarkup(metadata))
  if (path === '/') {
    const preload = [
      [homeHero.mobile.src, homeHero.mobile.media],
      [homeHero.desktop.src, '(width >= 640px)'],
    ].map(([src, media]) => `<link rel="preload" as="image" href="${escapeHtml(src)}" media="${escapeHtml(media)}" fetchpriority="high" />`)
      .join('\n    ')
    html = html.replace(/<meta name="viewport"[^>]*>/, markup => `${markup}\n    ${preload}`)
  }

  const body = await renderStaticPage(localizedPath)
  if (!body.includes('<h1') || !body.includes('href=')) {
    throw new Error(`Empty static page: ${localizedPath}`)
  }
  html = html.replace(emptyRoot, () => `<div id="app" data-prerendered-path="${localizedPath}">${body}</div>`)

  mkdirSync(dirname(outputPath), { recursive: true })
  writeFileSync(outputPath, html, 'utf8')
}

for (const locale of SUPPORTED_LOCALES) {
  for (const path of STATIC_PAGE_PATHS) await writePage(path, locale)
  for (const tram of trams) {
    const copy = LOCALE_MESSAGES[locale].trams[tramKeyMap[tram.id]]
    await writePage(`/tram/${tram.id}`, locale, {
      title: copy.name,
      description: copy.description,
      image: tram.imageUrl,
    })
  }
  for (const article of insights) {
    const copy = article.content[locale]
    await writePage(`/insights/${article.slug}`, locale, { title: copy.title, description: copy.excerpt })
  }
  for (const { path } of railTripRoutes) await writePage(path, locale)
}

// A top-level 404.html opts out of the Pages SPA 200 fallback.
const { heading, title, description, language } = getNotFoundMetadata('en')
const notFoundHead = [
  `<title>${escapeHtml(title)}</title>`,
  `<meta name="description" content="${escapeHtml(description)}" />`,
  '<meta name="robots" content="noindex, follow" />',
].join('\n    ')
const notFoundPage = renderPage(language, notFoundHead).replace(
  emptyRoot,
  `<div id="app"><main><h1>${escapeHtml(heading)}</h1><p>${escapeHtml(description)}</p><a href="/">Home</a></main></div>`,
)
writeFileSync(resolve(distDir, '404.html'), notFoundPage, 'utf8')

if (previewBuild) writeFileSync(resolve(distDir, '_headers'), '/*\n  X-Robots-Tag: noindex, follow\n', 'utf8')

const pageCount = (STATIC_PAGE_PATHS.length + trams.length + insights.length + railTripRoutes.length) * SUPPORTED_LOCALES.length
console.log(`Prerendered full HTML for ${pageCount} localized pages and a 404 fallback`)
