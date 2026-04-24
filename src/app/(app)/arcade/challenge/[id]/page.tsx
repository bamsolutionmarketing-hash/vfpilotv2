'use client'

import { use } from 'react'
import CompetitionDetail from '@/components/arcade/CompetitionDetail'

export default function CompetitionDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  
  return (
    <div className="min-h-screen bg-[#fafafa]">
      <div className="max-w-7xl mx-auto py-12">
        <CompetitionDetail competitionId={id} />
      </div>
    </div>
  )
}
