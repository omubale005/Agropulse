'use client'

import React from 'react'
import Link from 'next/link'

interface TopAppBarProps {
  showSearch?: boolean
  onSearchChange?: (query: string) => void
}

export const TopAppBar: React.FC<TopAppBarProps> = ({ 
  showSearch = true,
  onSearchChange 
}) => {
  return (
    <header className="fixed top-0 w-full z-50 glass flex justify-between items-center px-6 h-16 shadow-ambient border-b border-surface-container">
      {/* Left Section: Logo & Search */}
      <div className="flex items-center gap-4 flex-1">
        <h1 className="text-xl font-bold text-primary font-headline tracking-tight">
          AgroPulse
        </h1>

        {/* Contextual Search Bar */}
        {showSearch && (
          <div className="hidden md:flex items-center flex-1 max-w-md bg-surface-container-low px-4 py-2 rounded-full mx-8">
            <span className="material-symbols-outlined text-outline text-sm">search</span>
            <input
              className="bg-transparent border-none focus:ring-0 text-sm flex-1 font-body px-2"
              placeholder="Search crops, pests, or advice..."
              type="text"
              onChange={(e) => onSearchChange?.(e.target.value)}
            />
            <span className="material-symbols-outlined text-outline cursor-pointer hover:text-primary transition-colors text-sm">
              mic
            </span>
          </div>
        )}
      </div>

      {/* Right Section: Language & Profile */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold">
          <span>EN</span>
          <div className="w-px h-3 bg-outline-variant/30"></div>
          <span className="text-outline text-xs">हिंदी</span>
        </div>

        <div className="p-1 rounded-full hover:bg-surface-container/50 transition-colors active:scale-95 duration-200 cursor-pointer">
          <span className="material-symbols-outlined text-primary text-lg">language</span>
        </div>

        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container flex-shrink-0">
          <img
            alt="User Profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCI441Lnmq-Yzk3xE7BAzZQEKCefvUZLHvM3BZ7ztj-3jQ4gTzkDHfx1v_Y718nxW0U4lHpnMh6924AoX9dkVHF-OzX0QC9ZKozY7zaJlsCW49hOZPr6G0htbKYdTP8xLlFKyIC13FVCUNwoJiHjO53Q3-RewTA_6kVcAe2Dglu4m1wXS4wpQeu35pKCJc6ad0EFIk7mURy_VroxVuk5rwQ86z2g5Pj3IlfBxTk-2cEoz7EjJeWjkxx2izJIUKAlnrhWdlu3Gp_bejE"
          />
        </div>
      </div>
    </header>
  )
}
