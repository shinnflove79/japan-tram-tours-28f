import { cultureHome, railwayCulture, steamHeritage } from './cultureRoutes.mjs'
import type { SupportedLocale } from '@/utils/localeRouting'

const controls = {
  en: { themes: 'Explore cultural themes', featured: 'Featured cultural reading', explore: 'Explore the theme', read: 'Read the feature' },
  ja: { themes: '文化のテーマを探す', featured: 'おすすめの文化特集', explore: 'テーマを見る', read: '特集を読む' },
  'zh-TW': { themes: '探索文化主題', featured: '精選文化文章', explore: '探索主題', read: '閱讀專題' },
}

const subtitles: Record<string, Record<SupportedLocale, string[]>> = {
  [cultureHome.path]: {
    en: ['Travel by rail to discover', 'Japan’s culture, history', 'and everyday life.'],
    ja: ['鉄道の旅をきっかけに、', '日本ならではの文化や歴史、', '暮らしに触れてみましょう。'],
    'zh-TW': ['從鐵道出發，', '探索日本獨特的文化、', '歷史與生活方式。'],
  },
  [railwayCulture.path]: {
    en: ['Follow city trams,', 'sightseeing trains', 'and preserved railways', 'into Japan’s local history', 'and everyday life.'],
    ja: ['路面電車や観光列車、', '保存車両を手がかりに、', '地域の歴史と暮らしを', 'たどってみましょう。'],
    'zh-TW': ['從路面電車與觀光列車，', '到保存下來的鐵道車輛，', '認識日本的地方歷史與日常生活。'],
  },
  [steamHeritage.path]: {
    en: ['Trace Japan’s steam history', 'and explore what survives', 'in museums and on the rails.'],
    ja: ['蒸気機関車の歴史をたどり、', '展示・館内体験・観光列車から', '鉄道遺産に触れてみましょう。'],
    'zh-TW': ['追溯日本的蒸汽鐵道，', '看看博物館和觀光列車', '如何延續這段歷史。'],
  },
}

export function getCulturePresentation(path: string, locale: SupportedLocale) {
  return { ...controls[locale], subtitle: subtitles[path]![locale] }
}