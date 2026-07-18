import { NextRequest, NextResponse } from 'next/server'
import { getInvestmentRecommendations } from '@/lib/gemini'

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in environment variables.' },
        { status: 500 }
      )
    }

    const body = await request.json()

    // Basic validation
    if (!body.fullName || !body.age || !body.monthlyIncome) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Rate limiting check (simple in-memory approach)
    // In production, use Redis or similar

    const result = await getInvestmentRecommendations(body)
    return NextResponse.json({ result })
  } catch (error: any) {
    console.error('API Error:', error?.message || error)
    const details = error?.message || 'Unknown error'
    return NextResponse.json(
      { error: `Failed to generate recommendations: ${details}` },
      { status: 500 }
    )
  }
}
