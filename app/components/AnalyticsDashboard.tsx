
'use client'

import { useState, useEffect } from 'react'
import { BarChart3, TrendingUp, Users, Activity, DollarSign } from 'lucide-react'
import { TokenSpec, Deployment, AnalyticsEvent } from '../types'

interface AnalyticsDashboardProps {
  tokenSpec: TokenSpec | null
  deployments: Deployment[]
  variant?: 'compact' | 'full'
}

export function AnalyticsDashboard({ 
  tokenSpec, 
  deployments, 
  variant = 'full' 
}: AnalyticsDashboardProps) {
  const [analytics, setAnalytics] = useState<AnalyticsEvent[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (deployments.length > 0) {
      // Simulate analytics data loading
      const loadAnalytics = async () => {
        setIsLoading(true)
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        const mockAnalytics: AnalyticsEvent[] = [
          {
            eventId: 'evt_1',
            type: 'holders',
            timestamp: new Date().toISOString(),
            value: Math.floor(Math.random() * 100) + 10
          },
          {
            eventId: 'evt_2', 
            type: 'transfers',
            timestamp: new Date().toISOString(),
            value: Math.floor(Math.random() * 500) + 50
          },
          {
            eventId: 'evt_3',
            type: 'volume',
            timestamp: new Date().toISOString(),
            value: Math.floor(Math.random() * 10000) + 1000
          }
        ]
        
        setAnalytics(mockAnalytics)
        setIsLoading(false)
      }
      
      loadAnalytics()
    }
  }, [deployments])

  if (!tokenSpec || deployments.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
          <BarChart3 className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">No Analytics Available</h3>
        <p className="text-gray-400">Deploy your token first to start collecting analytics data.</p>
      </div>
    )
  }

  const getAnalyticsValue = (type: string): number => {
    const event = analytics.find(a => a.type === type)
    return event?.value || 0
  }

  const metrics = [
    {
      label: 'Token Holders',
      value: getAnalyticsValue('holders'),
      change: '+12%',
      icon: Users,
      color: 'text-blue-400'
    },
    {
      label: 'Total Transfers',
      value: getAnalyticsValue('transfers'),
      change: '+8%',
      icon: Activity,
      color: 'text-green-400'
    },
    {
      label: 'Volume (24h)',
      value: `$${getAnalyticsValue('volume').toLocaleString()}`,
      change: '+24%',
      icon: DollarSign,
      color: 'text-yellow-400'
    },
    {
      label: 'Networks',
      value: deployments.length,
      change: 'Active',
      icon: TrendingUp,
      color: 'text-purple-400'
    }
  ]

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <BarChart3 className="w-8 h-8 text-blue-400" />
        </div>
        <h2 className="text-2xl font-semibold text-white mb-2">Token Analytics</h2>
        <p className="text-gray-400">
          Real-time insights for {tokenSpec.name} ({tokenSpec.symbol})
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-gray-800/50 rounded-lg p-6 animate-pulse">
              <div className="w-8 h-8 bg-gray-700 rounded mb-4"></div>
              <div className="w-16 h-6 bg-gray-700 rounded mb-2"></div>
              <div className="w-12 h-4 bg-gray-700 rounded"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-gray-800/50 rounded-lg p-6">
              <div className={`w-8 h-8 ${metric.color} mb-4`}>
                <metric.icon className="w-full h-full" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {typeof metric.value === 'number' ? metric.value.toLocaleString() : metric.value}
              </div>
              <div className="text-sm text-gray-400">{metric.label}</div>
              <div className="text-xs text-green-400 mt-1">{metric.change}</div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Network Distribution</h3>
          <div className="space-y-3">
            {deployments.map((deployment, index) => (
              <div key={deployment.deploymentId} className="flex items-center justify-between">
                <span className="text-gray-300">{deployment.network}</span>
                <div className="flex items-center gap-2">
                  <div className="w-16 bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${Math.random() * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-400">
                    {Math.floor(Math.random() * 40) + 10}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Growth Signals</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-gray-300">Holder count increasing</span>
              <span className="text-green-400 text-sm">+12%</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span className="text-gray-300">Social mentions rising</span>
              <span className="text-yellow-400 text-sm">+8%</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span className="text-gray-300">Liquidity pools active</span>
              <span className="text-blue-400 text-sm">Active</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-2">Launch Momentum Forecast</h3>
        <p className="text-blue-200 mb-4">
          Based on current metrics, your token shows strong early adoption signals with consistent growth across all networks.
        </p>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">Healthy Growth</span>
          <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">Multi-Chain Presence</span>
          <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">Community Building</span>
        </div>
      </div>
    </div>
  )
}
