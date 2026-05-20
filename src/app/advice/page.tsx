'use client'

import React from 'react'
import { TopAppBar } from '@/components/TopAppBar'
import { BottomNavBar } from '@/components/BottomNavBar'
import { Card } from '@/components/UI'

export default function AdvicePage() {
  const tips = [
    {
      icon: 'water_drop',
      title: 'Irrigation Management',
      desc: 'Optimal watering schedules for your crops',
    },
    {
      icon: 'nutrition',
      title: 'Fertilizer Guide',
      desc: 'Nutrient requirements and application',
    },
    {
      icon: 'pest_control',
      title: 'Pest Control',
      desc: 'Identify and manage common pests',
    },
    {
      icon: 'cloud',
      title: 'Weather Patterns',
      desc: 'Adapt farming to seasonal changes',
    },
  ]

  return (
    <main className="min-h-screen bg-surface pt-20 pb-40">
      <TopAppBar showSearch={true} />

      <div className="px-6 max-w-7xl mx-auto space-y-12 py-12">
        <div>
          <span className="label-sm-caps">Expert Tips</span>
          <h1 className="text-3xl font-bold font-headline mt-2">Farming Advice</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tips.map((tip, idx) => (
            <Card key={idx} hover className="p-6">
              <span className="material-symbols-outlined text-3xl text-secondary mb-3 block">
                {tip.icon}
              </span>
              <h3 className="font-bold text-lg mb-2">{tip.title}</h3>
              <p className="text-on-surface-variant text-sm">{tip.desc}</p>
            </Card>
          ))}
        </div>
      </div>

      <BottomNavBar />
    </main>
  )
}
