
'use client'

import { useEffect, useState, useCallback, useMemo } from 'react'
import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
  useNotification,
  usePrimaryButton
} from '@coinbase/onchainkit/minikit'
import { AppShell } from './components/AppShell'
import { TokenComposer } from './components/TokenComposer'
import { DeploymentPanel } from './components/DeploymentPanel'
import { AnalyticsDashboard } from './components/AnalyticsDashboard'
import { GovernanceBoard } from './components/GovernanceBoard'
import { WalletConnect } from './components/WalletConnect'
import { TokenSpec, Deployment, GovernanceProposal } from './types'

export default function TokenCastStudio() {
  const { setFrameReady, isFrameReady, context } = useMiniKit()
  const [activeTab, setActiveTab] = useState<'compose' | 'deploy' | 'analytics' | 'governance'>('compose')
  const [tokenSpec, setTokenSpec] = useState<TokenSpec | null>(null)
  const [deployments, setDeployments] = useState<Deployment[]>([])
  const [proposals, setProposals] = useState<GovernanceProposal[]>([])
  const [frameAdded, setFrameAdded] = useState(false)
  
  const addFrame = useAddFrame()
  const openUrl = useOpenUrl()
  const sendNotification = useNotification()

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady()
    }
  }, [setFrameReady, isFrameReady])

  const handleAddFrame = useCallback(async () => {
    const result = await addFrame()
    if (result) {
      setFrameAdded(true)
      console.log('Frame added:', result.url, result.token)
    }
  }, [addFrame])

  const saveFrameButton = useMemo(() => {
    if (context && !context.client.added) {
      return (
        <button
          onClick={handleAddFrame}
          className="px-3 py-1 bg-primary text-white rounded-md text-sm font-medium hover:bg-opacity-80 transition-colors"
        >
          Save App
        </button>
      )
    }
    return null
  }, [context, handleAddFrame])

  const handleTokenSpecCreated = useCallback((spec: TokenSpec) => {
    setTokenSpec(spec)
    setActiveTab('deploy')
  }, [])

  const handleDeploymentSuccess = useCallback(async (deployment: Deployment) => {
    setDeployments(prev => [...prev, deployment])
    setActiveTab('analytics')
    
    if (frameAdded) {
      await sendNotification({
        title: 'Token Deployed! 🚀',
        body: `Your token ${tokenSpec?.name} has been successfully deployed to ${deployment.network}`
      })
    }
  }, [frameAdded, sendNotification, tokenSpec])

  usePrimaryButton(
    { text: activeTab === 'compose' ? 'Start Building' : 'Back to Composer' },
    () => {
      setActiveTab(activeTab === 'compose' ? 'deploy' : 'compose')
    }
  )

  const tabs = [
    { id: 'compose', label: 'Compose', icon: '✨' },
    { id: 'deploy', label: 'Deploy', icon: '🚀' },
    { id: 'analytics', label: 'Analytics', icon: '📊' },
    { id: 'governance', label: 'Governance', icon: '🗳️' },
  ] as const

  return (
    <AppShell>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-semibold text-white mb-2">TokenCast Studio</h1>
          <p className="text-base leading-7 text-gray-400">
            Speak tokenomics into existence — mint, deploy, and govern with natural language
          </p>
        </div>
        <div className="flex items-center gap-3">
          <WalletConnect />
          {saveFrameButton}
        </div>
      </div>

      <div className="border-b border-gray-700 mb-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              <span className="mr-2">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="min-h-[600px]">
        {activeTab === 'compose' && (
          <TokenComposer onTokenSpecCreated={handleTokenSpecCreated} />
        )}
        
        {activeTab === 'deploy' && (
          <DeploymentPanel 
            tokenSpec={tokenSpec}
            onDeploymentSuccess={handleDeploymentSuccess}
          />
        )}
        
        {activeTab === 'analytics' && (
          <AnalyticsDashboard 
            tokenSpec={tokenSpec}
            deployments={deployments}
          />
        )}
        
        {activeTab === 'governance' && (
          <GovernanceBoard 
            tokenSpec={tokenSpec}
            proposals={proposals}
            onProposalCreated={(proposal) => setProposals(prev => [...prev, proposal])}
          />
        )}
      </div>

      <footer className="mt-8 pt-6 border-t border-gray-700 text-center">
        <button
          onClick={() => openUrl('https://base.org')}
          className="text-accent hover:text-opacity-80 text-sm font-medium transition-colors"
        >
          Built on Base with MiniKit
        </button>
      </footer>
    </AppShell>
  )
}
