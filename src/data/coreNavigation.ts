export const coreSections = [
  { path: '/railways', label: 'nav.railways', anchor: '#featured-routes' },
  { path: '/travel-guides', label: 'nav.itineraries', anchor: '#featured-itineraries' },
  { path: '/insights', label: 'nav.guides', anchor: '#featured-guides' },
] as const

export const siteNavigation = [
  { path: '/', label: 'nav.home' },
  ...coreSections,
  { path: '/culture', label: 'nav.culture' },
  { path: '/about', label: 'nav.about' },
] as const
