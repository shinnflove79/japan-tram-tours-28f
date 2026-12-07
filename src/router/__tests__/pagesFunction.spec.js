// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { onRequest } from '../../../functions/[[path]].js'

const origin = 'https://japanluxtrain.com'
const request = (path, response, method = 'GET') => ({
  request: new Request(origin + path, { method }),
  next: vi.fn(async () => response),
})

describe('Pages URL handling', () => {
  it.each([
    ['/about/', 308, '/about'],
    ['/ZH-TW/about//?utm_source=example', 308, '/zh-tw/about?utm_source=example'],
    ['/en/about/?utm_source=example', 301, '/about?utm_source=example'],
    ['/tram/enoden/?lang=zh-TW&utm_source=example', 301, '/zh-tw/tram/enoden?utm_source=example'],
  ])('redirects %s to a canonical path', async (path, status, target) => {
    const context = request(path)
    const response = await onRequest(context)
    expect(response.status).toBe(status)
    expect(response.headers.get('location')).toBe(origin + target)
    expect(context.next).not.toHaveBeenCalled()
  })

  it.each(['/', '/ja', '/zh-tw/tram/enoden', '/assets/main.js?lang=ja', '/robots.txt'])(
    'preserves the Pages asset response for %s',
    async (path) => {
      const asset = new Response('asset')
      expect(await onRequest(request(path, asset))).toBe(asset)
    },
  )

  it.each(['/unlisted', '/ja/tram/missing-test-id', '/zh-tw/insights/missing-test-slug'])(
    'preserves the native Pages 404 for %s',
    async (path) => {
      const fallback = new Response('error page', { status: 404 })
      expect(await onRequest(request(path, fallback))).toBe(fallback)
    },
  )

  it('uses 404 status for direct access to the fallback asset', async () => {
    const fallback = new Response(null, { headers: { 'content-type': 'text/html', etag: 'test' } })
    const response = await onRequest(request('/404', fallback, 'HEAD'))
    expect(response.status).toBe(404)
    expect(response.body).toBeNull()
    expect(response.headers.get('content-type')).toBe('text/html')
  })
})
