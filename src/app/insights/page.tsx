'use client'

import React from 'react'
import { TopAppBar } from '@/components/TopAppBar'
import { BottomNavBar } from '@/components/BottomNavBar'
import { Card } from '@/components/UI'

export default function InsightsPage() {
  return (
    <main className="min-h-screen bg-surface pt-20 pb-40">
      <TopAppBar showSearch={true} />

      <div className="px-6 max-w-7xl mx-auto space-y-12 py-12">
        <div>
          <span className="label-sm-caps text-tertiary">Analytics</span>
          <h1 className="text-3xl font-bold font-headline mt-2">Crop Insights & Analytics</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 text-center">
            <span className="material-symbols-outlined text-4xl text-primary block mb-4">
              trending_up
            </span>
            <p className="text-sm text-on-surface-variant mb-2">Average Yield</p>
            <p className="text-2xl font-bold">+18%</p>
          </Card>

          <Card className="p-6 text-center">
            <span className="material-symbols-outlined text-4xl text-secondary block mb-4">
              water_drop
            </span>
            <p className="text-sm text-on-surface-variant mb-2">Water Saved</p>
            <p className="text-2xl font-bold">2,340L</p>
          </Card>

          <Card className="p-6 text-center">
            <span className="material-symbols-outlined text-4xl text-primary block mb-4">
              health_and_safety
            </span>
            <p className="text-sm text-on-surface-variant mb-2">Crop Health</p>
            <p className="text-2xl font-bold">92%</p>
          </Card>
        </div>

        <Card className="p-8">
          <h3 className="font-bold text-lg mb-4">Monthly Performance</h3>
          <div className="h-40 bg-surface-container-low rounded-lg flex items-center justify-center">
            <p className="text-on-surface-variant">Chart data coming soon...</p>
          </div>
        </Card>
      </div>

      <BottomNavBar />
    </main>
  )
}
