import type { SupportedLocale } from '@/utils/localeRouting'

export type TripCopy = { loop: string; duration: string; via: string; durationUnit: string; check: string; steps: string;
  condition: string; timing: string; planning?: string; planningDirect?: string; planningExtension?: string; return: string; minutes: string; photoNote?: string; modes: Record<string, string>; sources: string; verified: string; rail: string }
export type TripSource = { url: string; label: Record<SupportedLocale, string>; byLocale?: Partial<Record<SupportedLocale, string>> }
export type TripStep = { id: string; group: string; mode: string; from: string; to: string; minutes: number[]; text: Record<SupportedLocale, string> }
export type TripBranch = { id: string; label: string; source: string }
export type TripPanel = { id: string; title: string; facts?: [string, string][]; paragraphs: string[]; sources: string[]; notice?: boolean }
export type TripData = { start: string; end: string; durationHours: { direct: number[]; extension: number[] }; planningHours?: { direct: number; extension: number }; connectionBufferMinutes: number[];
  places: Record<string, Record<SupportedLocale, string>>; steps: TripStep[]; sources: Record<string, TripSource>; verifiedOn: string }
