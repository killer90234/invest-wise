'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Step {
  id: string
  label: string
  number: number
}

interface ProgressStepsProps {
  steps: Step[]
  currentStep: string
}

export function ProgressSteps({ steps, currentStep }: ProgressStepsProps) {
  const currentIndex = steps.findIndex((s) => s.id === currentStep)

  return (
    <div className="w-full py-4 sm:py-6 overflow-x-auto">
      <div className="flex items-center justify-between min-w-[480px] px-2 sm:px-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentIndex
          const isCurrent = index === currentIndex

          return (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 text-xs sm:text-sm font-semibold transition-all duration-300',
                    isCompleted && 'bg-emerald-600 border-emerald-600 text-white',
                    isCurrent && 'border-emerald-600 text-emerald-600 bg-emerald-50',
                    !isCompleted && !isCurrent && 'border-gray-200 text-gray-400 bg-white'
                  )}
                >
                  {isCompleted ? <Check className="h-4 w-4 sm:h-5 sm:w-5" /> : step.number}
                </div>
                <span
                  className={cn(
                    'mt-2 text-[10px] sm:text-xs font-medium hidden sm:block',
                    isCurrent ? 'text-emerald-600' : isCompleted ? 'text-emerald-600' : 'text-gray-400'
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'h-0.5 w-6 sm:w-12 md:w-16 mx-1 sm:mx-2 transition-all duration-300',
                    index < currentIndex ? 'bg-emerald-600' : 'bg-gray-200'
                  )}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
