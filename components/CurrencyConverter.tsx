'use client'

import { useState, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { POPULAR_CURRENCIES } from '@/types/currency'
import { getExchangeRates, convertCurrency, formatCurrency } from '@/lib/exchange-rate'

interface ExchangeRateData {
  base: string
  rates: Record<string, number>
  lastUpdated: string
}

export default function CurrencyConverter() {
  const t = useTranslations('Home')
  const tCurrency = useTranslations('Currency')
  const tCommon = useTranslations('Common')

  const [amount, setAmount] = useState<string>('100')
  const [fromCurrency, setFromCurrency] = useState<string>('USD')
  const [toCurrency, setToCurrency] = useState<string>('KRW')
  const [result, setResult] = useState<number | null>(null)
  const [rate, setRate] = useState<number | null>(null)
  const [exchangeData, setExchangeData] = useState<ExchangeRateData | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadExchangeRates()
  }, [])

  const loadExchangeRates = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getExchangeRates('USD')
      setExchangeData({
        base: data.base,
        rates: data.rates,
        lastUpdated: data.time_last_update_utc,
      })
    } catch (err) {
      setError(tCommon('error'))
    } finally {
      setLoading(false)
    }
  }

  const handleConvert = () => {
    if (!exchangeData || !amount) return

    const amountNum = parseFloat(amount)
    if (isNaN(amountNum)) return

    const fromRate = exchangeData.rates[fromCurrency] || 1
    const toRate = exchangeData.rates[toCurrency] || 1

    const converted = convertCurrency(amountNum, fromRate, toRate)
    const exchangeRate = toRate / fromRate

    setResult(converted)
    setRate(exchangeRate)
  }

  useEffect(() => {
    if (exchangeData) {
      handleConvert()
    }
  }, [amount, fromCurrency, toCurrency, exchangeData])

  if (loading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">{tCommon('loading')}</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={loadExchangeRates}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          {tCommon('retry')}
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('amount')}
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('from')}
          </label>
          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {POPULAR_CURRENCIES.map((currency) => (
              <option key={currency} value={currency}>
                {currency} - {tCurrency(currency)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('to')}
          </label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {POPULAR_CURRENCIES.map((currency) => (
              <option key={currency} value={currency}>
                {currency} - {tCurrency(currency)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {result !== null && rate !== null && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            {t('result')}
          </h3>
          <p className="text-3xl font-bold text-blue-600 mb-2">
            {formatCurrency(result, toCurrency)}
          </p>
          <p className="text-sm text-gray-600">
            {t('rate')}: 1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}
          </p>
          {exchangeData && (
            <p className="text-xs text-gray-500 mt-2">
              {t('lastUpdated')}: {new Date(exchangeData.lastUpdated).toLocaleString()}
            </p>
          )}
        </div>
      )}

      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">
          {t('popular')}
        </h4>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {POPULAR_CURRENCIES.slice(0, 10).map((currency) => (
            <div
              key={currency}
              className="text-center p-2 bg-white rounded border border-gray-200 hover:border-blue-300 cursor-pointer transition"
              onClick={() => setToCurrency(currency)}
            >
              <div className="font-semibold text-gray-800">{currency}</div>
              <div className="text-xs text-gray-500">
                {exchangeData?.rates[currency]?.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
