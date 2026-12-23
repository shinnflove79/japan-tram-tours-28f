import { describe, expect, it } from 'vitest'
import { cultureHome, railwayCulture, steamHeritage } from '@/data/cultureRoutes.mjs'
import { getCulturePhoto } from '@/data/culturePhotos'
import { getCulturePresentation } from '@/data/culturePresentation'

describe('Japanese culture editorial presentation', () => {
  it('keeps Traditional Chinese house copy and semantic phrases intact', () => {
    const home = getCulturePresentation(cultureHome.path, 'zh-TW')
    expect(home.subtitle.join('')).toBe('從鐵道出發，探索日本獨特的文化、歷史與生活方式。')
    expect([home.themes, home.featured]).toEqual(['探索文化主題', '精選文化文章'])
    expect(getCulturePresentation(railwayCulture.path, 'zh-TW').subtitle.at(-1)).toBe('認識日本的地方歷史與日常生活。')
  })

  it('uses the appropriately licensed historical subjects on the theme and article', () => {
    expect(getCulturePhoto(railwayCulture.path, 'en')?.id).toBe('kyoto-preserved-tram-2001')
    const locomotive = getCulturePhoto(steamHeritage.path, 'zh-TW')
    expect(locomotive).toMatchObject({
      author: 'LERK',
      licenseName: 'CC BY 3.0',
      captured: '2011-12-13',
      caption: '京都舊梅小路蒸汽機車館靜態展示的 D51 型 1 號機車（2011 年攝）',
    })
    expect(Object.values(locomotive!.variants).map(({ width }) => width)).toEqual([640, 960, 1280])
  })
})