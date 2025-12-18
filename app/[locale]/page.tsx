import { getTranslations } from 'next-intl/server'
import CurrencyConverter from '@/components/CurrencyConverter'
import LanguageSwitcher from '@/components/LanguageSwitcher'

export default async function Home() {
  const t = await getTranslations('Home')

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-end mb-4">
          <LanguageSwitcher />
        </div>

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600">
            {t('subtitle')}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <CurrencyConverter />
        </div>

        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>Powered by ExchangeRate-API</p>
        </footer>
      </div>
    </main>
  )
}
