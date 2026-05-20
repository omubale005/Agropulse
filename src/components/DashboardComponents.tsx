'use client'

import React from 'react'
import Link from 'next/link'

interface DetectionCardProps {
  cropName: string
  status: string
  statusType: 'error' | 'primary' | 'secondary'
  imageUrl: string
  timestamp: string
  location: string
}

export const DetectionCard: React.FC<DetectionCardProps> = ({
  cropName,
  status,
  statusType,
  imageUrl,
  timestamp,
  location,
}) => {
  const statusColorMap = {
    error: 'text-error',
    primary: 'text-primary',
    secondary: 'text-secondary',
  }

  const statusBgMap = {
    error: 'bg-error',
    primary: 'bg-primary',
    secondary: 'bg-secondary',
  }

  return (
    <div className="bg-surface-container-lowest rounded-xl p-4 flex gap-4 hover:shadow-elevation-2 transition-shadow group cursor-pointer">
      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
        <img
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src={imageUrl}
          alt={cropName}
        />
      </div>
      <div className="flex flex-col justify-center">
        <h3 className="font-bold text-lg">{cropName}</h3>
        <div className={`flex items-center gap-1.5 font-medium text-sm ${statusColorMap[statusType]}`}>
          <span className={`w-2 h-2 rounded-full ${statusBgMap[statusType]}`}></span>
          {status}
        </div>
        <span className="text-xs text-on-surface-variant mt-1 font-body">
          {timestamp} • {location}
        </span>
      </div>
    </div>
  )
}

interface TrendingCropProps {
  name: string
  stat: string
  icon: string
}

export const TrendingCropItem: React.FC<TrendingCropProps> = ({ name, stat, icon }) => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container">
          <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div>
          <p className="font-bold">{name}</p>
          <p className="text-xs text-on-surface-variant font-body">{stat}</p>
        </div>
      </div>
      <span className="material-symbols-outlined text-primary">trending_up</span>
    </div>
  )
}

interface VitalityGaugeProps {
  optimalPercent: number
  warningPercent: number
  criticalPercent: number
}

export const VitalityGauge: React.FC<VitalityGaugeProps> = ({
  optimalPercent,
  warningPercent,
  criticalPercent,
}) => {
  return (
    <div className="pt-4 mt-4 border-t border-outline-variant/20">
      <p className="text-xs font-bold text-on-surface-variant uppercase mb-3 font-label">
        Regional Soil Vitality
      </p>
      <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden flex">
        <div className="h-full bg-primary" style={{ width: `${optimalPercent}%` }}></div>
        <div className="h-full bg-secondary" style={{ width: `${warningPercent}%` }}></div>
        <div className="h-full bg-error" style={{ width: `${criticalPercent}%` }}></div>
      </div>
      <div className="flex justify-between mt-2 text-[10px] font-bold text-outline">
        <span>OPTIMAL</span>
        <span>WARNING</span>
        <span>CRITICAL</span>
      </div>
    </div>
  )
}

interface SuggestionCardProps {
  icon: string
  title: string
  description: string
  actionLabel: string
  actionIcon?: string
}

export const SuggestionCard: React.FC<SuggestionCardProps> = ({
  icon,
  title,
  description,
  actionLabel,
  actionIcon = 'arrow_forward',
}) => {
  return (
    <div className="flex-shrink-0 w-72 bg-surface-container-lowest p-6 rounded-xl border-ghost snap-start hover:border-primary transition-colors cursor-pointer">
      <span className="material-symbols-outlined text-tertiary text-4xl mb-4">
        {icon}
      </span>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-sm text-on-surface-variant mb-4 font-body">
        {description}
      </p>
      <div className="flex items-center text-primary text-xs font-bold">
        {actionLabel}{' '}
        <span className="material-symbols-outlined text-sm ml-1">
          {actionIcon}
        </span>
      </div>
    </div>
  )
}
