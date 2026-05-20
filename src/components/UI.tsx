'use client'

import React from 'react'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  hover?: boolean
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  onClick,
  hover = true,
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-surface-container-lowest rounded-xl p-6 transition-all duration-200 ${
        hover ? 'hover:shadow-elevation-2 cursor-pointer' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'text'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  icon?: ReactNode
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  icon,
  type = 'button',
  disabled = false,
}) => {
  const baseStyles = 'font-bold rounded-full transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 justify-center'

  const variants = {
    primary: 'bg-primary text-on-primary hover:shadow-elevation-2',
    secondary: 'bg-secondary-container text-on-secondary-container hover:shadow-elevation-2',
    text: 'text-primary hover:underline',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {icon && <span className="material-symbols-outlined text-lg">{icon}</span>}
      {children}
    </button>
  )
}

interface InputProps {
  placeholder?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: 'text' | 'email' | 'password' | 'number' | 'search'
  className?: string
  icon?: string
}

export const Input: React.FC<InputProps> = ({
  placeholder,
  value,
  onChange,
  type = 'text',
  className = '',
  icon,
}) => {
  return (
    <div className="flex items-center gap-2 bg-surface-container-high border-b-2 border-outline rounded-none focus-within:border-primary transition-colors">
      {icon && (
        <span className="material-symbols-outlined text-outline text-sm px-3">
          {icon}
        </span>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`bg-transparent border-none focus:ring-0 text-sm flex-1 font-body px-3 py-2 focus:outline-none ${className}`}
      />
    </div>
  )
}

interface HeroSectionProps {
  title: string
  description: string
  primaryButtonLabel: string
  primaryButtonIcon?: string
  onPrimaryAction?: () => void
  rightContent?: ReactNode
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  description,
  primaryButtonLabel,
  primaryButtonIcon,
  onPrimaryAction,
  rightContent,
}) => {
  return (
    <section className="relative overflow-hidden rounded-xl hero-gradient p-8 md:p-12 text-on-primary mb-8">
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight font-headline">
            {title}
          </h1>
          <p className="text-lg opacity-90 mb-8 font-body">
            {description}
          </p>
          <Button
            variant="secondary"
            size="lg"
            icon={primaryButtonIcon}
            onClick={onPrimaryAction}
          >
            {primaryButtonLabel}
          </Button>
        </div>

        {rightContent && (
          <div className="w-full md:w-1/3 aspect-square bg-white/10 backdrop-blur-md rounded-xl border border-white/20 flex flex-col items-center justify-center p-6">
            {rightContent}
          </div>
        )}
      </div>

      {/* Decorative atmospheric background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-fixed/20 blur-[100px] -mr-48 -mt-48 rounded-full"></div>
    </section>
  )
}
