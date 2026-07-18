'use client'

import { motion } from 'framer-motion'
import { Shield, Brain, Lock, Target, Users, IndianRupee } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const values = [
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'We never store your personal or financial data. Everything happens in your browser session and is discarded when you leave.',
  },
  {
    icon: Brain,
    title: 'AI-Powered',
    description: 'We use Google Gemini, one of the most advanced AI models, to generate personalized investment recommendations.',
  },
  {
    icon: Target,
    title: 'Goal-Oriented',
    description: 'Every recommendation is tailored to your specific financial goals, risk tolerance, and investment timeline.',
  },
  {
    icon: IndianRupee,
    title: 'Smart Budgeting',
    description: 'Our system automatically calculates the ideal investment amount based on your income and expenses.',
  },
  {
    icon: Users,
    title: 'For Everyone',
    description: 'Whether you are a student, professional, or retiree, our tool is designed to help anyone start their investment journey.',
  },
  {
    icon: Lock,
    title: 'Transparent',
    description: 'We clearly state that these are educational recommendations, not certified financial advice. No hidden agendas.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-50 to-teal-50 py-16">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              About InvestWise
            </h1>
            <p className="text-gray-500 text-lg leading-relaxed">
              We believe everyone deserves access to quality investment guidance.
              Our AI-powered tool provides personalized, educational recommendations
              without compromising your privacy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              To democratize investment advice by making it accessible, private, and educational.
              We want to help people make informed financial decisions without the barriers
              of traditional advisory services.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 mb-4">
                      <value.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Generate Recommendations */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
            How Our AI Works
          </h2>
          <div className="space-y-4">
            {[
              { step: '1', title: 'You Answer Questions', desc: 'We ask about your income, goals, risk tolerance, and existing investments.' },
              { step: '2', title: 'AI Analyzes Your Profile', desc: 'Google Gemini processes your information against current market conditions.' },
              { step: '3', title: 'Three Plans Generated', desc: 'You receive conservative, balanced, and growth portfolios with allocation breakdowns.' },
              { step: '4', title: 'Session Ends', desc: 'Your data is never stored. The recommendation is yours to keep.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 items-start">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white font-bold">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Notice */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="p-6">
              <h3 className="font-bold text-gray-900 mb-3">Important Notice</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">&#8226;</span>
                  This tool provides <strong>educational recommendations only</strong>.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">&#8226;</span>
                  We are <strong>not a SEBI-registered investment advisor</strong>.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">&#8226;</span>
                  Investment returns are <strong>subject to market risks</strong>.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">&#8226;</span>
                  Always consult a certified financial advisor before making investment decisions.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500">&#8226;</span>
                  Past performance does not guarantee future returns.
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
