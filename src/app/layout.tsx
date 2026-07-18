import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Investment Advisor | Personalized Investment Plans',
  description: 'Get AI-powered, personalized investment recommendations in under 60 seconds. Privacy-first, no login required. Diversified portfolios tailored to your goals.',
  keywords: 'investment advisor, AI investment, mutual funds, SIP, portfolio, Indian investments, financial planning',
  openGraph: {
    title: 'AI Investment Advisor',
    description: 'Get personalized investment plans powered by AI. No login required.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
