'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion, AnimatePresence } from 'framer-motion'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ProgressSteps } from '@/components/ProgressSteps'
import { formatCurrency, calculateInvestmentAmount } from '@/lib/utils'

import {
  User, Wallet, Target, PieChart, Settings,
  ArrowRight, ArrowLeft, Loader2, IndianRupee
} from 'lucide-react'

const schema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.number().min(18).max(80),
  gender: z.string().min(1, 'Please select gender'),
  occupation: z.string().min(1, 'Please enter occupation'),
  monthlyIncome: z.number().min(1000, 'Income must be at least ₹1,000'),
  existingSavings: z.number().min(0),
  monthlyExpenses: z.number().min(0),
  emergencyFund: z.boolean(),
  city: z.string().optional(),

  investmentHorizon: z.number().min(1).max(50),
  investmentGoal: z.string().min(1, 'Please select a goal'),

  riskTolerance: z.enum(['conservative', 'moderate', 'aggressive']),

  existingInvestments: z.array(z.string()),
  liabilities: z.array(z.string()),

  healthInsurance: z.boolean(),
  lifeInsurance: z.boolean(),
  taxSaving: z.boolean(),

  preferredType: z.enum(['safe', 'balanced', 'high-growth']),
  investmentFrequency: z.enum(['monthly', 'onetime']),
})

type FormData = z.infer<typeof schema>

const steps = [
  { id: 'personal', label: 'Personal', number: 1 },
  { id: 'financial', label: 'Financial', number: 2 },
  { id: 'investment', label: 'Investment', number: 3 },
  { id: 'existing', label: 'Existing', number: 4 },
  { id: 'preferences', label: 'Preferences', number: 5 },
  { id: 'review', label: 'Review', number: 6 },
]

const investmentGoalOptions = [
  'Wealth Creation', 'Retirement Planning', 'Child Education',
  'House Purchase', 'Car Purchase', 'Vacation Fund',
  'Passive Income', 'Emergency Corpus', 'Marriage', 'Other'
]

const existingInvestmentOptions = [
  'Fixed Deposit', 'Mutual Fund', 'Stocks', 'Gold', 'PPF',
  'EPF', 'NPS', 'SIP', 'Bonds', 'Real Estate', 'None'
]

const liabilityOptions = [
  'Home Loan', 'Personal Loan', 'Car Loan',
  'Education Loan', 'Credit Card Debt', 'None'
]

export default function QuestionnairePage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      age: 25,
      gender: '',
      occupation: '',
      monthlyIncome: 50000,
      existingSavings: 100000,
      monthlyExpenses: 30000,
      emergencyFund: false,
      city: '',
      investmentHorizon: 5,
      investmentGoal: '',
      riskTolerance: 'moderate',
      existingInvestments: [],
      liabilities: [],
      healthInsurance: false,
      lifeInsurance: false,
      taxSaving: false,
      preferredType: 'balanced',
      investmentFrequency: 'monthly',
    },
  })

  const { watch, setValue, handleSubmit, formState: { errors } } = form
  const formValues = watch()

  const calculatedInvestment = calculateInvestmentAmount(formValues.monthlyIncome)

  const toggleArrayItem = useCallback((field: 'existingInvestments' | 'liabilities', item: string) => {
    const current = formValues[field] as string[]
    if (item === 'None') {
      setValue(field, current.includes('None') ? [] : ['None'])
      return
    }
    const filtered = current.filter(i => i !== 'None')
    setValue(field, filtered.includes(item) ? filtered.filter(i => i !== item) : [...filtered, item])
  }, [formValues, setValue])

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0))

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.error || 'Failed to generate recommendations')
      }

      const { result } = await response.json()

      // Store in session storage for the results page
      sessionStorage.setItem('investmentProfile', JSON.stringify(data))
      sessionStorage.setItem('investmentResult', result)

      router.push('/results')
    } catch (error) {
      console.error(error)
      alert(error instanceof Error ? error.message : 'Something went wrong. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0: return <PersonalStep form={form} errors={errors} />
      case 1: return <FinancialStep form={form} errors={errors} calculated={calculatedInvestment} />
      case 2: return <InvestmentStep form={form} errors={errors} />
      case 3: return <ExistingStep form={form} formValues={formValues} toggleItem={toggleArrayItem} />
      case 4: return <PreferencesStep form={form} errors={errors} />
      case 5: return <ReviewStep formValues={formValues} calculated={calculatedInvestment} />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50/30">
      <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-8 max-w-3xl">
        <div className="text-center mb-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Investment Questionnaire
          </h1>
          <p className="text-gray-500 mt-2">
            Answer a few questions to get your personalized investment plan
          </p>
        </div>

        <ProgressSteps steps={steps} currentStep={steps[currentStep].id} />

        <form onSubmit={handleSubmit(onSubmit)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 mt-8">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 0}
              className="sm:w-auto w-full justify-center"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous
            </Button>

            {currentStep < steps.length - 1 ? (
              <Button type="button" onClick={nextStep} className="sm:w-auto w-full justify-center">
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button type="submit" disabled={isSubmitting} className="sm:w-auto w-full justify-center">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Plans
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

function PersonalStep({ form, errors }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5 text-emerald-600" />
          Personal Information
        </CardTitle>
        <CardDescription>Tell us about yourself</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input
              id="fullName"
              placeholder="Enter your name"
              {...form.register('fullName')}
            />
            {errors.fullName && <p className="text-xs text-red-500">{errors.fullName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Age</Label>
            <Input
              id="age"
              type="number"
              {...form.register('age', { valueAsNumber: true })}
            />
            {errors.age && <p className="text-xs text-red-500">{errors.age.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Gender</Label>
            <RadioGroup
              value={form.watch('gender')}
              onValueChange={(val) => form.setValue('gender', val)}
              className="flex flex-wrap gap-3 sm:gap-4"
            >
              {['Male', 'Female', 'Other'].map((g) => (
                <div key={g} className="flex items-center space-x-2">
                  <RadioGroupItem value={g} id={g} />
                  <Label htmlFor={g} className="font-normal">{g}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="occupation">Occupation</Label>
            <Input
              id="occupation"
              placeholder="e.g. Software Engineer"
              {...form.register('occupation')}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="city">City (Optional)</Label>
            <Input
              id="city"
              placeholder="e.g. Mumbai"
              {...form.register('city')}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function FinancialStep({ form, errors, calculated }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5 text-emerald-600" />
          Financial Information
        </CardTitle>
        <CardDescription>Your income and expenses</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="monthlyIncome">Monthly Income (₹)</Label>
            <Input
              id="monthlyIncome"
              type="number"
              {...form.register('monthlyIncome', { valueAsNumber: true })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="monthlyExpenses">Monthly Expenses (₹)</Label>
            <Input
              id="monthlyExpenses"
              type="number"
              {...form.register('monthlyExpenses', { valueAsNumber: true })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="existingSavings">Existing Savings (₹)</Label>
            <Input
              id="existingSavings"
              type="number"
              {...form.register('existingSavings', { valueAsNumber: true })}
            />
          </div>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
          <div className="flex items-center gap-2 text-emerald-700 font-medium mb-1">
            <IndianRupee className="h-4 w-4" />
            Recommended Monthly Investment
          </div>
          <p className="text-2xl font-bold text-emerald-600">{formatCurrency(calculated)}</p>
          <p className="text-xs text-emerald-600/70 mt-1">
            Based on 30% of your monthly income. You can adjust this.
          </p>
        </div>

        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Checkbox
              checked={form.watch('emergencyFund')}
              onCheckedChange={(checked) => form.setValue('emergencyFund', checked as boolean)}
            />
            I have an emergency fund (3-6 months of expenses)
          </Label>
        </div>
      </CardContent>
    </Card>
  )
}

function InvestmentStep({ form, errors }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5 text-emerald-600" />
          Investment Goals
        </CardTitle>
        <CardDescription>What are you investing for?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Investment Goal</Label>
            <RadioGroup
              value={form.watch('investmentGoal')}
              onValueChange={(val) => form.setValue('investmentGoal', val)}
              className="grid grid-cols-2 gap-2"
            >
              {investmentGoalOptions.map((goal) => (
                <div key={goal} className="flex items-center space-x-2">
                  <RadioGroupItem value={goal} id={goal} />
                  <Label htmlFor={goal} className="font-normal text-sm">{goal}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Investment Horizon: {form.watch('investmentHorizon')} years</Label>
              <input
                type="range"
                min={1}
                max={30}
                value={form.watch('investmentHorizon')}
                onChange={(e) => form.setValue('investmentHorizon', parseInt(e.target.value))}
                className="w-full accent-emerald-600"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>1 year</span>
                <span>30 years</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Risk Tolerance</Label>
              <RadioGroup
                value={form.watch('riskTolerance')}
                onValueChange={(val) => form.setValue('riskTolerance', val)}
                className="space-y-2"
              >
                {[
                  { value: 'conservative', label: 'Conservative', desc: 'I prefer safe, stable returns' },
                  { value: 'moderate', label: 'Moderate', desc: 'I can accept some fluctuations' },
                  { value: 'aggressive', label: 'Aggressive', desc: 'I want maximum growth' },
                ].map((opt) => (
                  <div key={opt.value} className="flex items-start space-x-2 p-2 rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value={opt.value} id={opt.value} className="mt-0.5" />
                    <div>
                      <Label htmlFor={opt.value} className="font-medium">{opt.label}</Label>
                      <p className="text-xs text-gray-500">{opt.desc}</p>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ExistingStep({ form, formValues, toggleItem }: { form: any; formValues: any; toggleItem: (field: any, item: string) => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PieChart className="h-5 w-5 text-emerald-600" />
          Existing Investments & Liabilities
        </CardTitle>
        <CardDescription>What do you currently have?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label>Current Investments</Label>
          <div className="flex flex-wrap gap-2">
            {existingInvestmentOptions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem('existingInvestments', item)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                  formValues.existingInvestments.includes(item)
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-300'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label>Current Liabilities</Label>
          <div className="flex flex-wrap gap-2">
            {liabilityOptions.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => toggleItem('liabilities', item)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                  formValues.liabilities.includes(item)
                    ? 'bg-rose-500 text-white border-rose-500'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-rose-300'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label>Insurance & Tax</Label>
          <div className="space-y-2">
            <Label className="flex items-center gap-2 font-normal">
              <Checkbox
                checked={formValues.healthInsurance}
                onCheckedChange={(checked) => form.setValue('healthInsurance', checked)}
              />
              I have Health Insurance
            </Label>
            <Label className="flex items-center gap-2 font-normal">
              <Checkbox
                checked={formValues.lifeInsurance}
                onCheckedChange={(checked) => form.setValue('lifeInsurance', checked)}
              />
              I have Life Insurance
            </Label>
            <Label className="flex items-center gap-2 font-normal">
              <Checkbox
                checked={formValues.taxSaving}
                onCheckedChange={(checked) => form.setValue('taxSaving', checked)}
              />
              I am interested in Tax Saving investments
            </Label>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function PreferencesStep({ form, errors }: any) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5 text-emerald-600" />
          Investment Preferences
        </CardTitle>
        <CardDescription>How do you prefer to invest?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="space-y-3">
          <Label>Preferred Investment Type</Label>
          <RadioGroup
            value={form.watch('preferredType')}
            onValueChange={(val) => form.setValue('preferredType', val)}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            {[
              { value: 'safe', label: 'Safe', desc: 'Capital protection is priority' },
              { value: 'balanced', label: 'Balanced', desc: 'Mix of safety and growth' },
              { value: 'high-growth', label: 'High Growth', desc: 'Maximum returns potential' },
            ].map((opt) => (
              <div key={opt.value} className="flex items-start space-x-2 p-3 rounded-xl border hover:border-emerald-300 transition-colors">
                <RadioGroupItem value={opt.value} id={`pref-${opt.value}`} className="mt-0.5" />
                <div>
                  <Label htmlFor={`pref-${opt.value}`} className="font-medium">{opt.label}</Label>
                  <p className="text-xs text-gray-500">{opt.desc}</p>
                </div>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <Label>Investment Frequency</Label>
          <RadioGroup
            value={form.watch('investmentFrequency')}
            onValueChange={(val) => form.setValue('investmentFrequency', val)}
            className="flex flex-wrap gap-3 sm:gap-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="monthly" id="freq-monthly" />
              <Label htmlFor="freq-monthly" className="font-normal">Monthly SIP</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="onetime" id="freq-onetime" />
              <Label htmlFor="freq-onetime" className="font-normal">One-Time Investment</Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  )
}

function ReviewStep({ formValues, calculated }: { formValues: any; calculated: number }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PieChart className="h-5 w-5 text-emerald-600" />
          Review Your Profile
        </CardTitle>
        <CardDescription>Verify your information before generating recommendations</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="p-3 rounded-lg bg-gray-50">
            <span className="text-gray-500">Name</span>
            <p className="font-medium">{formValues.fullName}</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-50">
            <span className="text-gray-500">Age</span>
            <p className="font-medium">{formValues.age}</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-50">
            <span className="text-gray-500">Monthly Income</span>
            <p className="font-medium">{formatCurrency(formValues.monthlyIncome)}</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-50">
            <span className="text-gray-500">Goal</span>
            <p className="font-medium">{formValues.investmentGoal}</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-50">
            <span className="text-gray-500">Horizon</span>
            <p className="font-medium">{formValues.investmentHorizon} years</p>
          </div>
          <div className="p-3 rounded-lg bg-gray-50">
            <span className="text-gray-500">Risk</span>
            <p className="font-medium capitalize">{formValues.riskTolerance}</p>
          </div>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
          <p className="text-sm text-emerald-700">
            Recommended investment: <strong>{formatCurrency(calculated)}/month</strong>
          </p>
        </div>

        <p className="text-xs text-gray-500 text-center">
          Click &quot;Generate Plans&quot; to get your personalized investment recommendations
        </p>
      </CardContent>
    </Card>
  )
}
