import { ExchangeRates } from '@/types/currency'

const BASE_URL = 'https://api.exchangerate-api.com/v4/latest'

export async function getExchangeRates(
  baseCurrency: string = 'USD'
): Promise<ExchangeRates> {
  try {
    const response = await fetch(`${BASE_URL}/${baseCurrency}`, {
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      throw new Error('Failed to fetch exchange rates')
    }

    const data = await response.json()

    return {
      base: data.base,
      rates: data.rates,
      time_last_update_utc: data.time_last_update_utc,
    }
  } catch (error) {
    console.error('Error fetching exchange rates:', error)
    throw error
  }
}

export function convertCurrency(
  amount: number,
  fromRate: number,
  toRate: number
): number {
  return (amount / fromRate) * toRate
}

export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}
