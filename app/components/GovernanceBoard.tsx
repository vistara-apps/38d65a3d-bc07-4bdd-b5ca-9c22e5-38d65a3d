
'use client'

import { useState } from 'react'
import { Vote, Plus, Users, DollarSign, Clock } from 'lucide-react'
import { TokenSpec, GovernanceProposal } from '../types'

interface GovernanceBoardProps {
  tokenSpec: TokenSpec | null
  proposals: GovernanceProposal[]
  onProposalCreated: (proposal: GovernanceProposal) => void
  variant?: 'lite' | 'full'
}

export function GovernanceBoard({ 
  tokenSpec, 
  proposals, 
  onProposalCreated, 
  variant = 'full' 
}: GovernanceBoardProps) {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newProposal, setNewProposal] = useState({
    title: '',
    description: '',
    treasuryChange: 0
  })

  const handleCreateProposal = () => {
    if (!newProposal.title.trim() || !newProposal.description.trim()) return

    const proposal: GovernanceProposal = {
      proposalId: `prop_${Date.now()}`,
      title: newProposal.title,
      description: newProposal.description,
      status: 'active',
      votesFor: 0,
      votesAgainst: 0,
      treasuryChange: newProposal.treasuryChange,
      specId: tokenSpec?.specId
    }

    onProposalCreated(proposal)
    setNewProposal({ title: '', description: '', treasuryChange: 0 })
    setShowCreateForm(false)
  }

  const handleVote = (proposalId: string, voteType: 'for' | 'against') => {
    // In a real app, this would interact with smart contracts
    console.log(`Voting ${voteType} on proposal ${proposalId}`)
  }

  if (!tokenSpec) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
          <Vote className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">No Governance Available</h3>
        <p className="text-gray-400">Deploy your token first to enable governance features.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white mb-2">Governance Dashboard</h2>
          <p className="text-gray-400">
            Manage proposals and voting for {tokenSpec.name}
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="px-4 py-2 bg-primary text-white rounded-md font-medium hover:bg-opacity-80 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Proposal
        </button>
      </div>

      {showCreateForm && (
        <div className="bg-gray-800/50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Create New Proposal</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
              <input
                type="text"
                value={newProposal.title}
                onChange={(e) => setNewProposal(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Proposal title..."
                className="w-full bg-gray-900 border border-gray-600 rounded-md p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
              <textarea
                value={newProposal.description}
                onChange={(e) => setNewProposal(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Detailed proposal description..."
                rows={4}
                className="w-full bg-gray-900 border border-gray-600 rounded-md p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Treasury Impact (ETH)</label>
              <input
                type="number"
                step="0.01"
                value={newProposal.treasuryChange}
                onChange={(e) => setNewProposal(prev => ({ ...prev, treasuryChange: parseFloat(e.target.value) || 0 }))}
                placeholder="0.00"
                className="w-full bg-gray-900 border border-gray-600 rounded-md p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setShowCreateForm(false)}
              className="px-4 py-2 border border-gray-600 text-gray-300 rounded-md hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleCreateProposal}
              className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-opacity-80 transition-colors font-medium"
            >
              Create Proposal
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-medium text-gray-300">Active Voters</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {Math.floor(Math.random() * 500) + 100}
          </div>
        </div>
        
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="w-5 h-5 text-green-400" />
            <span className="text-sm font-medium text-gray-300">Treasury Balance</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {(Math.random() * 100 + 10).toFixed(2)} ETH
          </div>
        </div>
        
        <div className="bg-gray-800/50 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <Vote className="w-5 h-5 text-purple-400" />
            <span className="text-sm font-medium text-gray-300">Active Proposals</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {proposals.filter(p => p.status === 'active').length}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {proposals.length === 0 ? (
          <div className="text-center py-8 bg-gray-800/30 rounded-lg">
            <Vote className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-white mb-2">No Proposals Yet</h3>
            <p className="text-gray-400">Create the first governance proposal for your community.</p>
          </div>
        ) : (
          proposals.map((proposal) => (
            <div key={proposal.proposalId} className="bg-gray-800/50 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{proposal.title}</h3>
                  <p className="text-gray-300 mb-3">{proposal.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      3 days remaining
                    </span>
                    {proposal.treasuryChange !== 0 && (
                      <span className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        {proposal.treasuryChange > 0 ? '+' : ''}{proposal.treasuryChange} ETH
                      </span>
                    )}
                  </div>
                </div>
                
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  proposal.status === 'active' 
                    ? 'bg-green-500/20 text-green-300'
                    : 'bg-gray-500/20 text-gray-300'
                }`}>
                  {proposal.status}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex-1 mr-6">
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
                    <span>For: {proposal.votesFor}</span>
                    <span>Against: {proposal.votesAgainst}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full"
                      style={{ 
                        width: `${proposal.votesFor / (proposal.votesFor + proposal.votesAgainst + 1) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>
                
                {proposal.status === 'active' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleVote(proposal.proposalId, 'for')}
                      className="px-4 py-2 bg-green-600 text-white rounded-md text-sm hover:bg-green-700 transition-colors"
                    >
                      Vote For
                    </button>
                    <button
                      onClick={() => handleVote(proposal.proposalId, 'against')}
                      className="px-4 py-2 bg-red-600 text-white rounded-md text-sm hover:bg-red-700 transition-colors"
                    >
                      Vote Against
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
