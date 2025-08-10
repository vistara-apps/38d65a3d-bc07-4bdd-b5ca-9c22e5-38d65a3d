
'use client'

import { useState } from 'react'
import { Rocket, Network, DollarSign, CheckCircle, AlertCircle } from 'lucide-react'
import { TokenSpec, Deployment } from '../types'

interface DeploymentPanelProps {
  tokenSpec: TokenSpec | null
  onDeploymentSuccess: (deployment: Deployment) => void
  variant?: 'compact' | 'detailed'
}

export function DeploymentPanel({ 
  tokenSpec, 
  onDeploymentSuccess, 
  variant = 'detailed' 
}: DeploymentPanelProps) {
  const [selectedNetworks, setSelectedNetworks] = useState<string[]>(['base'])
  const [isDeploying, setIsDeploying] = useState(false)
  const [deploymentResults, setDeploymentResults] = useState<Deployment[]>([])

  const networks = [
    { id: 'base', name: 'Base', gasEstimate: 0.002, icon: '🔵' },
    { id: 'ethereum', name: 'Ethereum', gasEstimate: 0.05, icon: '⟠' },
    { id: 'polygon', name: 'Polygon', gasEstimate: 0.001, icon: '🟣' },
    { id: 'arbitrum', name: 'Arbitrum', gasEstimate: 0.003, icon: '🔶' },
  ]

  const handleNetworkToggle = (networkId: string) => {
    setSelectedNetworks(prev => 
      prev.includes(networkId)
        ? prev.filter(id => id !== networkId)
        : [...prev, networkId]
    )
  }

  const handleDeploy = async () => {
    if (!tokenSpec || selectedNetworks.length === 0) return

    setIsDeploying(true)
    setDeploymentResults([])

    for (const networkId of selectedNetworks) {
      const network = networks.find(n => n.id === networkId)
      if (!network) continue

      // Simulate deployment delay
      await new Promise(resolve => setTimeout(resolve, 3000))

      const deployment: Deployment = {
        deploymentId: `deploy_${Date.now()}_${networkId}`,
        network: network.name,
        contractAddress: `0x${Math.random().toString(16).substring(2, 42).padStart(40, '0')}`,
        status: 'deployed',
        gasEstimate: network.gasEstimate,
        verificationStatus: 'verified'
      }

      setDeploymentResults(prev => [...prev, deployment])
      onDeploymentSuccess(deployment)
    }

    setIsDeploying(false)
  }

  if (!tokenSpec) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
          <Rocket className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">No Token Specification</h3>
        <p className="text-gray-400">Create a token specification first to proceed with deployment.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Rocket className="w-8 h-8 text-accent" />
        </div>
        <h2 className="text-2xl font-semibold text-white mb-2">Deploy Your Token</h2>
        <p className="text-gray-400">
          Select networks and deploy {tokenSpec.name} ({tokenSpec.symbol}) across multiple chains
        </p>
      </div>

      <div className="bg-gray-800/50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Network className="w-5 h-5" />
          Select Networks
        </h3>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          {networks.map((network) => (
            <button
              key={network.id}
              onClick={() => handleNetworkToggle(network.id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedNetworks.includes(network.id)
                  ? 'border-primary bg-primary/10'
                  : 'border-gray-600 bg-gray-800 hover:border-gray-500'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{network.icon}</span>
                {selectedNetworks.includes(network.id) && (
                  <CheckCircle className="w-5 h-5 text-primary" />
                )}
              </div>
              <div className="text-left">
                <div className="font-medium text-white">{network.name}</div>
                <div className="text-sm text-gray-400 flex items-center gap-1">
                  <DollarSign className="w-3 h-3" />
                  ~{network.gasEstimate} ETH gas
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-300 mb-1">Deployment Summary</h4>
              <p className="text-sm text-blue-200">
                Deploying <strong>{tokenSpec.name}</strong> with {tokenSpec.supply.toLocaleString()} total supply
                {selectedNetworks.length > 0 && (
                  <span> to {selectedNetworks.length} network{selectedNetworks.length > 1 ? 's' : ''}</span>
                )}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleDeploy}
          disabled={selectedNetworks.length === 0 || isDeploying}
          className="w-full py-3 bg-accent text-white rounded-md font-medium hover:bg-opacity-80 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
        >
          {isDeploying ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Deploying to {selectedNetworks.length} network{selectedNetworks.length > 1 ? 's' : ''}...
            </>
          ) : (
            <>
              <Rocket className="w-5 h-5" />
              Deploy Token
            </>
          )}
        </button>
      </div>

      {deploymentResults.length > 0 && (
        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-400" />
            Deployment Results
          </h3>
          
          <div className="space-y-3">
            {deploymentResults.map((deployment) => (
              <div key={deployment.deploymentId} className="bg-gray-800 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-white">{deployment.network}</span>
                  <span className="px-2 py-1 bg-green-500/20 text-green-300 rounded text-xs">
                    {deployment.status}
                  </span>
                </div>
                <div className="text-sm text-gray-400">
                  <div>Contract: {deployment.contractAddress}</div>
                  <div>Gas Used: {deployment.gasEstimate} ETH</div>
                  <div className="flex items-center gap-1 mt-1">
                    <CheckCircle className="w-3 h-3 text-green-400" />
                    Verified on block explorer
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
