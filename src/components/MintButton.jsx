import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export default function MintButton({ isEligible, isPending, onMint }) {
  return (
    <div className="flex flex-col items-center">
      <ConnectButton.Custom>
        {({ account, chain, openAccountModal, openChainModal, openConnectModal, mounted }) => {
          const ready = mounted;
          const connected = ready && account && chain;

          return (
            <div
              {...(!ready && {
                'aria-hidden': true,
                style: { opacity: 0, pointerEvents: 'none', userSelect: 'none' },
              })}
            >
              {(() => {
                if (!connected) {
                  return (
                    <button 
                      onClick={openConnectModal}
                      className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95"
                    >
                      Connect Wallet to Mint
                    </button>
                  );
                }

                if (chain.unsupported) {
                  return (
                    <button 
                      onClick={openChainModal}
                      className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-transform hover:scale-105 active:scale-95"
                    >
                      Wrong Network
                    </button>
                  );
                }

                return (
                  <button
                    onClick={onMint}
                    disabled={!isEligible || isPending}
                    className={`font-bold py-4 px-10 rounded-xl shadow-lg transition-all text-xl ${
                      isPending 
                        ? 'bg-blue-800 text-blue-300 cursor-wait'
                        : isEligible 
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white hover:scale-105 active:scale-95'
                          : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {isPending ? 'Minting in progress...' : !isEligible ? 'Not Eligible' : 'Mint Certificate NFT'}
                  </button>
                );
              })()}
            </div>
          );
        }}
      </ConnectButton.Custom>
    </div>
  );
}
