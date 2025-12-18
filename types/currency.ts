export interface ExchangeRates {
  base: string
  rates: Record<string, number>
  time_last_update_utc: string
}

export interface ConversionResult {
  from: string
  to: string
  amount: number
  result: number
  rate: number
  lastUpdated: string
}

export const POPULAR_CURRENCIES = [
  'USD',
  'EUR',
  'JPY',
  'GBP',
  'CNY',
  'KRW',
  'AUD',
  'CAD',
  'CHF',
  'HKD',
] as const

export type Currency = (typeof POPULAR_CURRENCIES)[number] | string
