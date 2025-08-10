
'use client'

import { useState } from 'react'
import { Wand2, Sparkles, Shield, Users } from 'lucide-react'
import { TokenSpec } from '../types'

interface TokenComposerProps {
  onTokenSpecCreated: (spec: TokenSpec) => void
  variant?: 'prompt' | 'wizard'
}

export function TokenComposer({ onTokenSpecCreated, variant = 'prompt' }: TokenComposerProps) {
  const [prompt, setPrompt] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [generatedSpec, setGeneratedSpec] = useState<Partial<TokenSpec> | null>(null)

  const handleGenerateSpec = async () => {
    if (!prompt.trim()) return
    
    setIsProcessing(true)
    
    // Simulate NLP processing with a realistic delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Mock token spec generation based on prompt
    const mockSpec: TokenSpec = {
      specId: `spec_${Date.now()}`,
      name: extractTokenName(prompt) || 'MyToken',
      symbol: extractTokenSymbol(prompt) || 'MTK',
      supply: BigInt(extractSupply(prompt) || 1000000),
      decimals: 18,
      mintingRules: prompt.toLowerCase().includes('mintable') ? 'owner_only' : 'fixed_supply',
      pausable: prompt.toLowerCase().includes('pausable') || prompt.toLowerCase().includes('emergency'),
      vestingSchedule: prompt.toLowerCase().includes('vesting') ? '6_month_cliff_24_month_vest' : 'none',
      whitelistAddresses: []
    }
    
    setGeneratedSpec(mockSpec)
    setIsProcessing(false)
  }

  const handleApproveSpec = () => {
    if (generatedSpec) {
      onTokenSpecCreated(generatedSpec as TokenSpec)
    }
  }

  const extractTokenName = (text: string): string | null => {
    const nameMatch = text.match(/(?:token|coin|currency) (?:called|named) ["']([^"']+)["']/i)
    if (nameMatch) return nameMatch[1]
    
    const quotedMatch = text.match(/["']([A-Z][a-zA-Z\s]+)["']/i)
    if (quotedMatch) return quotedMatch[1]
    
    return null
  }

  const extractTokenSymbol = (text: string): string | null => {
    const symbolMatch = text.match(/symbol ["']([A-Z]{2,6})["']/i)
    if (symbolMatch) return symbolMatch[1]
    
    const bracketMatch = text.match(/\(([A-Z]{2,6})\)/i)
    if (bracketMatch) return bracketMatch[1]
    
    return null
  }

  const extractSupply = (text: string): number | null => {
    const supplyMatch = text.match(/(\d+(?:,\d{3})*(?:\.\d+)?)\s*(?:million|m|thousand|k|billion|b)?/i)
    if (supplyMatch) {
      let value = parseFloat(supplyMatch[1].replace(/,/g, ''))
      const unit = supplyMatch[0].toLowerCase()
      
      if (unit.includes('million') || unit.includes('m')) value *= 1000000
      if (unit.includes('billion') || unit.includes('b')) value *= 1000000000
      if (unit.includes('thousand') || unit.includes('k')) value *= 1000
      
      return Math.floor(value)
    }
    return null
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Wand2 className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold text-white mb-2">Describe Your Token</h2>
        <p className="text-gray-400">
          Use natural language to describe your tokenomics, and we'll generate a secure token specification
        </p>
      </div>

      <div className="bg-gray-800/50 rounded-lg p-6">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Example: Create a governance token called 'DaoToken' with symbol DAO, total supply of 10 million tokens, with vesting for founders over 2 years and pausable in emergencies..."
          className="w-full h-32 bg-gray-900 border border-gray-600 rounded-md p-4 text-white placeholder-gray-400 resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
          disabled={isProcessing}
        />
        
        <div className="flex justify-between items-center mt-4">
          <div className="flex gap-2">
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-blue-500/20 text-blue-300">
              <Shield className="w-3 h-3 mr-1" />
              Safety Checks
            </span>
            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-green-500/20 text-green-300">
              <Users className="w-3 h-3 mr-1" />
              Governance Ready
            </span>
          </div>
          
          <button
            onClick={handleGenerateSpec}
            disabled={!prompt.trim() || isProcessing}
            className="px-6 py-2 bg-primary text-white rounded-md font-medium hover:bg-opacity-80 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Token Spec
              </>
            )}
          </button>
        </div>
      </div>

      {generatedSpec && (
        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6 animate-slide-up">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-green-400" />
            Generated Token Specification
          </h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Token Name</label>
              <div className="bg-gray-800 rounded-md p-3 text-white">{generatedSpec.name}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Symbol</label>
              <div className="bg-gray-800 rounded-md p-3 text-white">{generatedSpec.symbol}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Total Supply</label>
              <div className="bg-gray-800 rounded-md p-3 text-white">
                {generatedSpec.supply?.toLocaleString()} tokens
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Decimals</label>
              <div className="bg-gray-800 rounded-md p-3 text-white">{generatedSpec.decimals}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Minting Rules</label>
              <div className="bg-gray-800 rounded-md p-3 text-white capitalize">
                {generatedSpec.mintingRules?.replace('_', ' ')}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Features</label>
              <div className="bg-gray-800 rounded-md p-3 text-white">
                {generatedSpec.pausable && <span className="inline-block mr-2 px-2 py-1 bg-yellow-500/20 text-yellow-300 rounded text-xs">Pausable</span>}
                {generatedSpec.vestingSchedule !== 'none' && <span className="inline-block mr-2 px-2 py-1 bg-blue-500/20 text-blue-300 rounded text-xs">Vesting</span>}
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setGeneratedSpec(null)}
              className="px-4 py-2 border border-gray-600 text-gray-300 rounded-md hover:bg-gray-700 transition-colors"
            >
              Regenerate
            </button>
            <button
              onClick={handleApproveSpec}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium"
            >
              Approve & Continue to Deployment
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
