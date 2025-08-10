
'use client'

import type { ReactNode } from 'react'
import { cn } from '../lib/utils'

interface AppShellProps {
  children: ReactNode
  variant?: 'default' | 'glass'
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-6xl mx-auto px-6">
        <div className={cn(
          'rounded-lg shadow-card p-6',
          variant === 'glass' ? 'glass' : 'bg-surface'
        )}>
          {children}
        </div>
      </div>
    </div>
  )
}
