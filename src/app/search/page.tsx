'use client'

import React from 'react'
import { TopAppBar } from '@/components/TopAppBar'
import { BottomNavBar } from '@/components/BottomNavBar'
import { Card } from '@/components/UI'

export default function SearchPage() {
  return (
    <main className="min-h-screen bg-surface pt-20 pb-40">
      <TopAppBar showSearch={true} />

      <div className="px-6 max-w-7xl mx-auto space-y-12 py-12">
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-surface-container-high">
            search
          </span>
          <h1 className="text-3xl font-bold font-headline mt-4">Search Crops & Resources</h1>
          <p className="text-on-surface-variant mt-2">Feature coming soon...</p>
        </div>
      </div>

      <BottomNavBar />
    </main>
  )
}
