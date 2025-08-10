
export interface User {
  userId: string
  walletAddress: string
  email: string
  accountStatus: string
}

export interface TokenSpec {
  specId: string
  name: string
  symbol: string
  supply: bigint
  decimals: number
  mintingRules: string
  pausable: boolean
  vestingSchedule: string
  whitelistAddresses: string[]
  userId?: string
}

export interface Deployment {
  deploymentId: string
  network: string
  contractAddress: string
  status: string
  gasEstimate: number
  verificationStatus: string
  specId?: string
}

export interface GovernanceProposal {
  proposalId: string
  title: string
  description: string
  status: string
  votesFor: number
  votesAgainst: number
  treasuryChange: number
  specId?: string
}

export interface AnalyticsEvent {
  eventId: string
  type: string
  timestamp: string
  value: number
  specId?: string
}

export type TabType = 'compose' | 'deploy' | 'analytics' | 'governance'
