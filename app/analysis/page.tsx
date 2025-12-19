'use client'

import { useSearchParams } from 'next/navigation'
import SkinAnalysis from '@/components/SkinAnalysis'

export default function AnalysisPage() {
  const searchParams = useSearchParams()
  const image = searchParams.get('image')

  return <SkinAnalysis image={image || undefined} />
}