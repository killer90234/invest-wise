'use client'

import Link from 'next/link'
import { Shield, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900">
            Invest<span className="text-emerald-600">Wise</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">
            Home
          </Link>
          <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">
            About
          </Link>
          <Link href="/privacy" className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">
            Privacy
          </Link>
          <Link href="/questionnaire">
            <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
              Get Started
            </Button>
          </Link>
        </nav>

        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-white px-4 py-4 space-y-3">
          <Link href="/" className="block text-sm font-medium text-gray-600 hover:text-emerald-600" onClick={() => setMobileMenuOpen(false)}>
            Home
          </Link>
          <Link href="/about" className="block text-sm font-medium text-gray-600 hover:text-emerald-600" onClick={() => setMobileMenuOpen(false)}>
            About
          </Link>
          <Link href="/privacy" className="block text-sm font-medium text-gray-600 hover:text-emerald-600" onClick={() => setMobileMenuOpen(false)}>
            Privacy
          </Link>
          <Link href="/questionnaire" onClick={() => setMobileMenuOpen(false)}>
            <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
              Get Started
            </Button>
          </Link>
        </div>
      )}
    </header>
  )
}
