export interface UserProfile {
  fullName: string
  age: number
  gender: string
  occupation: string
  monthlyIncome: number
  existingSavings: number
  monthlyExpenses: number
  emergencyFund: boolean
  city?: string

  investmentHorizon: number
  investmentGoal: string

  riskTolerance: 'conservative' | 'moderate' | 'aggressive'

  existingInvestments: string[]
  liabilities: string[]

  healthInsurance: boolean
  lifeInsurance: boolean
  taxSaving: boolean

  preferredType: 'safe' | 'balanced' | 'high-growth'
  investmentFrequency: 'monthly' | 'onetime'

  monthlyInvestment?: number
}

export interface InvestmentAllocation {
  name: string
  percentage: number
  type: 'equity' | 'debt' | 'gold' | 'liquid' | 'govt' | 'international'
}

export interface InvestmentPlan {
  planName: string
  suitableFor: string
  riskLevel: string
  expectedReturn: string
  monthlyInvestment: number
  allocations: InvestmentAllocation[]
  reasons: string[]
  advantages: string[]
  thingsToConsider: string[]
  idealDuration: string
  whoShouldChoose: string
}

export interface AIRecommendation {
  recommendedMonthlyInvestment: number
  riskProfile: string
  keyObservations: string[]
  plans: InvestmentPlan[]
  practicalNextSteps: string[]
  disclaimer: string
}

export type QuestionnaireStep =
  | 'personal'
  | 'financial'
  | 'investment'
  | 'existing'
  | 'preferences'
  | 'review'
