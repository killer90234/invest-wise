'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  PieChart as PieChartIcon, TrendingUp, AlertCircle,
  Download, RotateCcw, CheckCircle2, Info, ArrowRight,
  Shield, Zap, Trophy
} from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16']

interface PlanAllocation {
  name: string
  percentage: number
  type: string
}

interface Plan {
  planName: string
  suitableFor: string
  riskLevel: string
  expectedReturn: string
  monthlyInvestment: number
  allocations: PlanAllocation[]
  reasons: string[]
  advantages: string[]
  thingsToConsider: string[]
  idealDuration: string
  whoShouldChoose: string
}

interface Recommendation {
  recommendedMonthlyInvestment: number
  riskProfile: string
  keyObservations: string[]
  plans: Plan[]
  practicalNextSteps: string[]
  disclaimer: string
}

function parseAIResponse(raw: string): Recommendation {
  try {
    // Try direct JSON parse
    const parsed = JSON.parse(raw)
    if (parsed.plans) return parsed
  } catch { /* continue */ }

  // Try extracting JSON from markdown code block
  const jsonMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/)
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[1])
      if (parsed.plans) return parsed
    } catch { /* continue */ }
  }

  // Try finding JSON object in the text
  const objMatch = raw.match(/\{[\s\S]*"plans"[\s\S]*\}/)
  if (objMatch) {
    try {
      const parsed = JSON.parse(objMatch[0])
      if (parsed.plans) return parsed
    } catch { /* continue */ }
  }

  // Fallback: create a basic structure from text
  return {
    recommendedMonthlyInvestment: 0,
    riskProfile: 'Unable to parse recommendation',
    keyObservations: ['Please try generating the recommendation again.'],
    plans: [],
    practicalNextSteps: [],
    disclaimer: 'This is an AI-generated recommendation for educational purposes only.',
  }
}

const planIcons: Record<string, any> = {
  'Conservative': Shield,
  'conservative': Shield,
  'Balanced': Zap,
  'balanced': Zap,
  'Growth': Trophy,
  'growth': Trophy,
}

function PieTooltip({ active, payload }: any) {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white shadow-lg rounded-lg px-3 py-2 border">
        <p className="font-medium text-sm">{payload[0].name}</p>
        <p className="text-sm text-gray-500">{payload[0].value}%</p>
      </div>
    )
  }
  return null
}

function calculateProjectedAmount(monthlyInvestment: number, returnRange: string, years: number): { min: number; max: number } {
  const match = returnRange.match(/(\d+\.?\d*)\s*[-–]\s*(\d+\.?\d*)/)
  if (!match || years <= 0 || monthlyInvestment <= 0) return { min: 0, max: 0 }

  const minRate = parseFloat(match[1]) / 100 / 12
  const maxRate = parseFloat(match[2]) / 100 / 12
  const months = years * 12

  const futureValue = (r: number) => {
    if (r === 0) return monthlyInvestment * months
    return monthlyInvestment * (((Math.pow(1 + r, months) - 1) / r) * (1 + r))
  }

  return {
    min: Math.round(futureValue(minRate)),
    max: Math.round(futureValue(maxRate)),
  }
}

function parseDuration(duration: string): number {
  const match = duration.match(/(\d+)/)
  return match ? parseInt(match[1]) : 5
}

export default function ResultsPage() {
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null)
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      const rawResult = sessionStorage.getItem('investmentResult')
      const profileData = sessionStorage.getItem('investmentProfile')

      if (!rawResult) {
        setError('No recommendation found. Please complete the questionnaire first.')
        setLoading(false)
        return
      }

      const parsed = parseAIResponse(rawResult)
      setRecommendation(parsed)
      if (profileData) setProfile(JSON.parse(profileData))
    } catch (err) {
      setError('Failed to load recommendations.')
    } finally {
      setLoading(false)
    }
  }, [])

  const handleDownloadPDF = () => {
    if (!recommendation) return
    const printContent = document.getElementById('results-content')
    if (!printContent) return

    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Investment Recommendation - ${profile?.fullName || 'Investor'}</title>
        <style>
          body { font-family: 'Segoe UI', system-ui, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; color: #1a1a1a; }
          h1 { color: #059669; font-size: 24px; }
          h2 { color: #065f46; font-size: 18px; margin-top: 24px; border-bottom: 2px solid #d1fae5; padding-bottom: 6px; }
          h3 { color: #047857; font-size: 15px; margin-top: 16px; }
          .plan { border: 1px solid #d1fae5; border-radius: 12px; padding: 16px; margin: 16px 0; }
          .allocation { display: flex; justify-content: space-between; padding: 4px 0; border-bottom: 1px solid #f3f4f6; }
          .highlight { background: #ecfdf5; padding: 12px; border-radius: 8px; margin: 12px 0; }
          .disclaimer { background: #fef3c7; padding: 12px; border-radius: 8px; font-size: 12px; margin-top: 24px; }
          ul { padding-left: 20px; }
          li { margin: 4px 0; font-size: 14px; }
          .header { text-align: center; margin-bottom: 24px; }
          .meta { color: #6b7280; font-size: 13px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>Investment Recommendation</h1>
          <p class="meta">Generated for ${profile?.fullName || 'Investor'} | ${new Date().toLocaleDateString('en-IN')}</p>
        </div>

        <div class="highlight">
          <strong>Recommended Monthly Investment:</strong> ${formatCurrency(recommendation.recommendedMonthlyInvestment)}<br>
          <strong>Risk Profile:</strong> ${recommendation.riskProfile}
        </div>

        <h2>Key Observations</h2>
        <ul>
          ${recommendation.keyObservations.map((o: string) => `<li>${o}</li>`).join('')}
        </ul>

        ${recommendation.plans.map((plan: Plan) => {
          const dur = parseDuration(plan.idealDuration)
          const proj = calculateProjectedAmount(plan.monthlyInvestment, plan.expectedReturn, dur)
          return `
          <div class="plan">
            <h2>${plan.planName}</h2>
            <p><strong>Suitable For:</strong> ${plan.suitableFor}</p>
            <p><strong>Risk Level:</strong> ${plan.riskLevel} | <strong>Expected Return:</strong> ${plan.expectedReturn}</p>
            <p><strong>Monthly Investment:</strong> ${formatCurrency(plan.monthlyInvestment)}</p>
            <p><strong>Total Invested in ${dur} years:</strong> ${formatCurrency(plan.monthlyInvestment * dur * 12)}</p>
            <p style="color:#059669;font-size:16px;font-weight:bold;"><strong>Projected Wealth in ${dur} Years:</strong> ${formatCurrency(proj.min)} - ${formatCurrency(proj.max)}</p>
            <p><strong>Ideal Duration:</strong> ${plan.idealDuration}</p>

            <h3>Allocation Breakdown</h3>
            ${plan.allocations.map((a: PlanAllocation) => `
              <div class="allocation">
                <span>${a.name}</span>
                <span><strong>${a.percentage}%</strong></span>
              </div>
            `).join('')}

            <h3>Why This Plan</h3>
            <ul>${plan.reasons.map((r: string) => `<li>${r}</li>`).join('')}</ul>

            <h3>Advantages</h3>
            <ul>${plan.advantages.map((a: string) => `<li>${a}</li>`).join('')}</ul>

            <h3>Things to Consider</h3>
            <ul>${plan.thingsToConsider.map((c: string) => `<li>${c}</li>`).join('')}</ul>

            <p><strong>Who Should Choose:</strong> ${plan.whoShouldChoose}</p>
          </div>
          `
        }).join('')}

        <h2>Practical Next Steps</h2>
        <ul>
          ${recommendation.practicalNextSteps.map((s: string) => `<li>${s}</li>`).join('')}
        </ul>

        <div class="disclaimer">
          <strong>Disclaimer:</strong> ${recommendation.disclaimer || 'This recommendation is AI-generated for educational purposes only. Investment returns are subject to market risks. Please read all scheme-related documents carefully and consult a SEBI-registered investment adviser before making financial decisions.'}
        </div>
      </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.print()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-gray-500">Loading recommendations...</p>
        </div>
      </div>
    )
  }

  if (error || !recommendation) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="p-8">
            <AlertCircle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-gray-900 mb-2">No Recommendations Found</h2>
            <p className="text-gray-500 mb-6">{error || 'Please complete the questionnaire first.'}</p>
            <Link href="/questionnaire">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                Start Questionnaire
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50/30 py-8">
      <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-8 max-w-5xl" id="results-content">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <CheckCircle2 className="h-4 w-4" />
            Recommendation Ready
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 break-words">
            Your Investment Plan{profile?.fullName ? ` for ${profile.fullName}` : ''}
          </h1>
          {recommendation.riskProfile && (
            <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
              {recommendation.riskProfile}
            </p>
          )}
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
        >
          <Card className="border-emerald-200 bg-emerald-50">
            <CardContent className="p-5 text-center">
              <p className="text-sm text-emerald-600 font-medium">Recommended Monthly</p>
              <p className="text-2xl font-bold text-emerald-700 mt-1">
                {formatCurrency(recommendation.recommendedMonthlyInvestment)}
              </p>
            </CardContent>
          </Card>
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-5 text-center">
              <p className="text-sm text-blue-600 font-medium">Risk Profile</p>
              <p className="text-lg font-bold text-blue-700 mt-1 capitalize">
                {recommendation.riskProfile}
              </p>
            </CardContent>
          </Card>
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="p-5 text-center">
              <p className="text-sm text-amber-600 font-medium">Plans Generated</p>
              <p className="text-2xl font-bold text-amber-700 mt-1">
                {recommendation.plans.length}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Key Observations */}
        {recommendation.keyObservations.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Info className="h-5 w-5 text-emerald-600" />
                  Key Observations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {recommendation.keyObservations.map((obs, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-emerald-500 mt-1">&#8226;</span>
                      {obs}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Plans */}
        <div className="space-y-8 mb-8">
          {recommendation.plans.map((plan, index) => {
            const Icon = planIcons[plan.planName] || Shield
            const planColor = index === 0 ? 'emerald' : index === 1 ? 'blue' : 'purple'

            const chartData = plan.allocations.map(a => ({
              name: a.name,
              value: a.percentage,
            }))

            const duration = parseDuration(plan.idealDuration)
            const projected = calculateProjectedAmount(plan.monthlyInvestment, plan.expectedReturn, duration)

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card className={`overflow-hidden border-${planColor}-200`}>
                  <div className={`bg-${planColor}-50 border-b border-${planColor}-200 p-5`}>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className={`h-5 w-5 text-${planColor}-600`} />
                          <h2 className="text-lg sm:text-xl font-bold text-gray-900 break-words">{plan.planName}</h2>
                        </div>
                        <p className="text-sm text-gray-500">{plan.suitableFor}</p>
                      </div>
                      <div className={`bg-${planColor}-100 rounded-lg px-3 py-1.5 text-${planColor}-700 font-semibold text-sm self-start shrink-0`}>
                        {plan.riskLevel} Risk
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                      <div>
                        <p className="text-xs text-gray-500">Expected Return</p>
                        <p className="font-bold text-gray-900">{plan.expectedReturn}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Monthly Investment</p>
                        <p className="font-bold text-gray-900">{formatCurrency(plan.monthlyInvestment)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Ideal Duration</p>
                        <p className="font-bold text-gray-900">{plan.idealDuration}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Total Invested</p>
                        <p className="font-bold text-gray-900">{formatCurrency(plan.monthlyInvestment * duration * 12)}</p>
                      </div>
                    </div>

                    {projected.max > 0 && (
                      <div className="mt-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl">
                        <p className="text-sm text-emerald-700 font-medium mb-1">Projected Wealth in {duration} Years</p>
                        <div className="flex items-baseline gap-2">
                          <p className="text-2xl sm:text-3xl font-bold text-emerald-600">
                            {formatCurrency(projected.min)} - {formatCurrency(projected.max)}
                          </p>
                        </div>
                        <p className="text-xs text-emerald-600/70 mt-1">
                          Based on {plan.expectedReturn} expected annual returns
                        </p>
                      </div>
                    )}
                  </div>

                  <CardContent className="p-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Pie Chart */}
                      <div className="flex flex-col items-center">
                        <p className="text-sm font-medium text-gray-700 mb-3">Portfolio Allocation</p>
                        <ResponsiveContainer width="100%" height={220}>
                          <PieChart>
                            <Pie
                              data={chartData}
                              cx="50%"
                              cy="50%"
                              innerRadius={55}
                              outerRadius={85}
                              paddingAngle={3}
                              dataKey="value"
                            >
                              {chartData.map((_, i) => (
                                <Cell key={i} fill={COLORS[i % COLORS.length]} />
                              ))}
                            </Pie>
                            <Tooltip content={<PieTooltip />} />
                          </PieChart>
                        </ResponsiveContainer>

                        {/* Legend */}
                        <div className="flex flex-wrap justify-center gap-2 mt-2">
                          {plan.allocations.map((a, i) => (
                            <div key={i} className="flex items-center gap-1.5 text-xs">
                              <div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                              <span className="text-gray-600">{a.name} ({a.percentage}%)</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Details */}
                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">Why This Plan</h4>
                          <ul className="space-y-1">
                            {plan.reasons.map((r, i) => (
                              <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 mt-0.5 shrink-0" />
                                {r}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">Advantages</h4>
                          <ul className="space-y-1">
                            {plan.advantages.map((a, i) => (
                              <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                                <TrendingUp className="h-3.5 w-3.5 text-blue-500 mt-0.5 shrink-0" />
                                {a}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-gray-700 mb-2">Things to Consider</h4>
                          <ul className="space-y-1">
                            {plan.thingsToConsider.map((c, i) => (
                              <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                                <AlertCircle className="h-3.5 w-3.5 text-amber-500 mt-0.5 shrink-0" />
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-500">
                        <strong>Who should choose this:</strong> {plan.whoShouldChoose}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Next Steps */}
        {recommendation.practicalNextSteps.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="text-lg">Practical Next Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  {recommendation.practicalNextSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white text-xs font-bold">
                        {i + 1}
                      </span>
                      <span className="text-sm text-gray-600 pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="mb-8 border-amber-200 bg-amber-50">
            <CardContent className="p-5">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800 leading-relaxed">
                  <strong>Disclaimer:</strong>{' '}
                  {recommendation.disclaimer || 'This recommendation is AI-generated for educational purposes only. Investment returns are subject to market risks. Please read all scheme-related documents carefully and consult a SEBI-registered investment adviser before making financial decisions.'}
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            onClick={handleDownloadPDF}
            size="lg"
            className="bg-emerald-600 hover:bg-emerald-700"
          >
            <Download className="mr-2 h-5 w-5" />
            Download Report
          </Button>
          <Link href="/questionnaire">
            <Button variant="outline" size="lg">
              <RotateCcw className="mr-2 h-4 w-4" />
              Start Again
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
