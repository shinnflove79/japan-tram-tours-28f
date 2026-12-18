export type TramCategory =
  | 'luxury_train'
  | 'sightseeing_train'
  | 'local_railway'
  | 'streetcar'
  | 'themed_train'
  | 'limited_express'

export type BookingType = 'official_site' | 'jr_site' | 'travel_agency' | 'local_operator' | 'not_required'

export interface TransportGuide {
  kind: 'transport_guide'
  id: string
  name: string
  location: string
  description: string
  imageUrl: string
  imageNotice: string
  region: string
  aliases: string[]
  intro: string
  relatedTram?: { id: string; label: string }
  sections: {
    heading: string
    text: string
    links: { label: string; url: string }[]
  }[]
}

export interface Tram {
  id: string
  name: string
  nameJa: string
  aliases?: string[]
  location: string
  description: string
  yearEstablished?: number
  currentNameSince?: string
  imageUrl: string
  illustration?: { src: string; notice: string }
  route: string
  operatingHours: string
  highlights: string[]
  history: string
  region: string // region code for grouping (Kanto, Kansai, etc.)
  category: TramCategory
  bookingType: BookingType
  bookingUrl?: string
  company?: string // operator or company name
  sourceUrl?: string // optional attribution link
  tripGuide?: {
    intro: string
    transfersHeading?: string
    transfers?: { label: string; detail: string; url: string }[]
    bookingHeading?: string
    bookingNote?: string
    bookingLabel: string
    bookingUrl: string
    scheduleLabel: string
    scheduleUrl?: string
    sourceUrl: string
    imageNotice: string
    sections?: {
      heading: string
      paragraphs: string[]
      links: { label: string; url: string }[]
    }[]
    relatedTram?: { id: string; label: string }
  }
}
