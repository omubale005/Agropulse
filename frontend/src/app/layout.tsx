import type { Metadata } from 'next'
import { Inter, Manrope } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/context/AuthContext'
import { SensorProvider } from '@/context/SensorContext'
import { ToastProvider } from '@/context/ToastContext'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const manrope = Manrope({ 
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AgroPulse | Smart Farming Assistant',
  description: 'AI-powered crop health monitoring and farming assistance.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <ToastProvider>
          <AuthProvider>
            <SensorProvider>
              <div className="layout-root">
                {children}
              </div>
            </SensorProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  )
}
