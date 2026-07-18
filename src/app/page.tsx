'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Shield, Zap, PieChart, Lock, ArrowRight,
  TrendingUp, Target, IndianRupee, Clock, Eye
} from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: Shield,
    title: 'Privacy First',
    description: 'No signup, no login, no data stored. Your information stays with you.',
  },
  {
    icon: Zap,
    title: 'Instant Results',
    description: 'Get personalized investment plans in under 60 seconds powered by AI.',
  },
  {
    icon: PieChart,
    title: 'Diversified Plans',
    description: 'Receive three tailored portfolios — safe, balanced, and growth options.',
  },
  {
    icon: Lock,
    title: 'No Data Storage',
    description: 'Everything happens in your session. We never save your financial data.',
  },
  {
    icon: Target,
    title: 'Goal-Based',
    description: 'Recommendations aligned with your specific financial goals and timeline.',
  },
  {
    icon: IndianRupee,
    title: 'Smart Budgeting',
    description: 'Automatic investment amount calculation based on your income and expenses.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Fill Your Profile',
    description: 'Answer a short questionnaire about your finances, goals, and risk tolerance.',
  },
  {
    number: '02',
    title: 'AI Analyzes',
    description: 'Our AI engine evaluates your profile against current market conditions.',
  },
  {
    number: '03',
    title: 'Get 3 Plans',
    description: 'Receive three diversified investment plans with detailed breakdowns.',
  },
  {
    number: '04',
    title: 'Take Action',
    description: 'Download your report, review the plans, and start investing wisely.',
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
        <div className="container mx-auto px-4 py-20 md:py-28 relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <Eye className="h-4 w-4" />
                No Login Required
              </div>
            </motion.div>

            <motion.h1
              className="text-3xl sm:text-4xl md:text-6xl font-bold text-gray-900 tracking-tight leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Your AI-Powered{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                Investment Advisor
              </span>
            </motion.h1>

            <motion.p
              className="mt-6 text-lg md:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Get personalized, diversified investment recommendations in under 60 seconds.
              No accounts. No data storage. Completely private.
            </motion.p>

            <motion.div
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Link href="/questionnaire">
                <Button size="xl" className="bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200">
                  Get Your Investment Plan
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="xl">
                  Learn More
                </Button>
              </Link>
            </motion.div>

            <motion.div
              className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4" />
                100% Private
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                60 Seconds
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                AI-Powered
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Why Choose InvestWise?
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              Built for people who want smart investment advice without the hassle of accounts and paperwork.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="h-full border-0 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 mb-4">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-lg mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              How It Works
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl mx-auto">
              Four simple steps to your personalized investment plan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
              >
                <div className="text-6xl font-bold text-emerald-100 mb-4">
                  {step.number}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 to-teal-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Investing Smartly?
            </h2>
            <p className="text-emerald-100 max-w-xl mx-auto mb-8">
              No account needed. No data stored. Just personalized investment advice in 60 seconds.
            </p>
            <Link href="/questionnaire">
              <Button
                size="xl"
                className="bg-white text-emerald-600 hover:bg-gray-100 shadow-xl"
              >
                Get Your Free Plan
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
