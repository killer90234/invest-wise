'use client'

import { motion } from 'framer-motion'
import { Shield, Eye, Lock, Trash2, Server, Cookie } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const policies = [
  {
    icon: Eye,
    title: 'No Data Collection',
    description: 'We do not collect, store, or share any personal or financial information. Your data stays in your browser.',
  },
  {
    icon: Lock,
    title: 'No Account Required',
    description: 'There is no login, signup, or account creation. You can use the tool completely anonymously.',
  },
  {
    icon: Server,
    title: 'Server-Side Processing',
    description: 'Your profile is sent directly to our API endpoint which forwards it to Google Gemini. We do not log or store your data on our servers.',
  },
  {
    icon: Trash2,
    title: 'Session-Only Data',
    description: 'All data is stored only in your browser session storage. It is automatically deleted when you close the tab or browser.',
  },
  {
    icon: Cookie,
    title: 'No Tracking Cookies',
    description: 'We do not use any tracking cookies or analytics that identify you personally.',
  },
  {
    icon: Shield,
    title: 'HTTPS Only',
    description: 'All communication is encrypted using TLS/SSL. Your data is protected during transit.',
  },
]

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-50 to-teal-50 py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              <Shield className="h-4 w-4" />
              Privacy Policy
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Privacy is Our Priority
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed">
              We built InvestWise with a privacy-first approach. Here is exactly
              how we handle your data (or rather, how we don&apos;t).
            </p>
          </motion.div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {policies.map((policy, index) => (
              <motion.div
                key={policy.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 mb-4">
                      <policy.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{policy.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{policy.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Data Flow */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            How Your Data Flows
          </h2>
          <div className="space-y-4">
            {[
              { step: '1', title: 'You Fill the Form', desc: 'Your information is entered only in your browser.' },
              { step: '2', title: 'Sent to Our API', desc: 'The data is sent via HTTPS to our server endpoint.' },
              { step: '3', title: 'Forwarded to Gemini', desc: 'Our server immediately forwards your profile to Google Gemini for processing.' },
              { step: '4', title: 'Response Returned', desc: 'The AI response is sent back to your browser. We do not store it.' },
              { step: '5', title: 'Session Ends', desc: 'When you close the page, all data in session storage is automatically cleared.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 items-start">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white font-bold text-sm">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Third Party */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Third-Party Services</h2>
          <div className="space-y-4 text-sm text-gray-600">
            <p>
              We use <strong>Google Gemini API</strong> to generate investment recommendations.
              Your profile data is sent to Google&apos;s servers for processing. Google&apos;s own privacy
              policy applies to data processed by their API.
            </p>
            <p>
              We use <strong>Vercel</strong> for hosting. Vercel may collect standard server logs
              (IP addresses, browser type) which are automatically deleted after a short period.
            </p>
            <p>
              We do not use any third-party analytics, advertising, or tracking services.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions About Privacy?</h2>
          <p className="text-gray-500 mb-6">
            If you have any questions about our privacy practices, feel free to reach out.
          </p>
          <p className="text-sm text-gray-400">
            Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </section>
    </div>
  )
}
