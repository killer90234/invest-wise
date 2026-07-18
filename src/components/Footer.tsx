import { Shield } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="font-bold text-gray-900">
                Invest<span className="text-emerald-600">Wise</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              AI-powered investment recommendations. Privacy-first, no login required.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/" className="block text-sm text-gray-500 hover:text-emerald-600 transition-colors">Home</Link>
              <Link href="/questionnaire" className="block text-sm text-gray-500 hover:text-emerald-600 transition-colors">Get Advice</Link>
              <Link href="/about" className="block text-sm text-gray-500 hover:text-emerald-600 transition-colors">About</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Legal</h3>
            <div className="space-y-2">
              <Link href="/privacy" className="block text-sm text-gray-500 hover:text-emerald-600 transition-colors">Privacy Policy</Link>
              <span className="block text-sm text-gray-500">Terms of Service</span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Disclaimer</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              This is an educational tool. Not SEBI registered. Consult a certified financial advisor before investing.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t text-center">
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} InvestWise. All recommendations are AI-generated and for educational purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}
