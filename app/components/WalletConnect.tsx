
'use client'

import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet'
import {
  Name,
  Identity,
  Address,
  Avatar,
} from '@coinbase/onchainkit/identity'

export function WalletConnect() {
  return (
    <Wallet className="z-10">
      <ConnectWallet className="px-4 py-2 bg-primary text-white rounded-md font-medium hover:bg-opacity-80 transition-colors">
        <Name className="text-inherit" />
      </ConnectWallet>
      <WalletDropdown className="bg-surface border border-gray-600 rounded-lg shadow-lg">
        <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
          <Avatar className="w-8 h-8" />
          <Name className="text-white" />
          <Address className="text-gray-400" />
        </Identity>
        <WalletDropdownDisconnect className="px-4 py-2 text-red-400 hover:bg-red-500/20 transition-colors" />
      </WalletDropdown>
    </Wallet>
  )
}
