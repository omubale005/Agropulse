'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavItem {
  href: string
  label: string
  icon: string
  active?: boolean
}

export const BottomNavBar: React.FC = () => {
  const pathname = usePathname()

  const navItems: NavItem[] = [
    { href: '/dashboard', label: 'Home', icon: 'potted_plant', active: pathname === '/dashboard' },
    { href: '/search', label: 'Search', icon: 'search' },
    { href: '/detect', label: 'Detect', icon: 'center_focus_strong' },
    { href: '/advice', label: 'Advice', icon: 'tips_and_updates' },
    { href: '/insights', label: 'Insights', icon: 'auto_graph' },
  ]

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 glass rounded-t-xl shadow-ambient border-t border-surface-container">
      {navItems.map((item, idx) => {
        const isActive = pathname === item.href
        const isDetect = item.label === 'Detect'

        return (
          <Link
            key={idx}
            href={item.href}
            className={`flex flex-col items-center justify-center transition-transform duration-150 active:scale-90 ${
              isDetect ? '-mt-6' : ''
            }`}
          >
            {isDetect ? (
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-on-primary shadow-elevation-2 mb-1">
                <span className="material-symbols-outlined text-2xl">center_focus_strong</span>
              </div>
            ) : (
              <span
                className={`material-symbols-outlined text-lg ${
                  isActive ? 'text-primary' : 'text-on-surface-variant'
                }`}
              >
                {item.icon}
              </span>
            )}
            <span
              className={`font-label text-[10px] font-semibold uppercase tracking-wider mt-0.5 ${
                isActive
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {item.label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
