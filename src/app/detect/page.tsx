'use client'

import React from 'react'
import { TopAppBar } from '@/components/TopAppBar'
import { BottomNavBar } from '@/components/BottomNavBar'
import { Card, HeroSection, Button } from '@/components/UI'

export default function DetectPage() {
  return (
    <main className="min-h-screen bg-surface pt-20 pb-40">
      <TopAppBar showSearch={false} />

      <div className="px-6 max-w-7xl mx-auto space-y-12 py-12">
        <HeroSection
          title="Detect Crop Health"
          description="Upload or capture an image of your crop to get instant AI diagnosis and treatment recommendations."
          primaryButtonLabel="Take Photo"
          primaryButtonIcon="camera"
          rightContent={
            <>
              <span className="material-symbols-outlined text-6xl opacity-40 mb-4">
                center_focus_strong
              </span>
              <p className="text-sm font-medium opacity-60 text-center">
                Point camera at your leaf
              </p>
            </>
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="p-8 text-center">
            <span className="material-symbols-outlined text-4xl text-primary block mb-4">
              upload_file
            </span>
            <h3 className="font-bold text-lg mb-2">Upload from Gallery</h3>
            <p className="text-on-surface-variant mb-6">Choose from existing photos</p>
            <Button variant="secondary">Select Image</Button>
          </Card>

          <Card className="p-8 text-center">
            <span className="material-symbols-outlined text-4xl text-primary block mb-4">
              camera_alt
            </span>
            <h3 className="font-bold text-lg mb-2">Take New Photo</h3>
            <p className="text-on-surface-variant mb-6">Use your device camera</p>
            <Button variant="secondary">Open Camera</Button>
          </Card>
        </div>
      </div>

      <BottomNavBar />
    </main>
  )
}
