import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { Link } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress';
import { useEligibility } from '../hooks/useEligibility';
import { useMintNFT } from '../hooks/useMintNFT';
import MintButton from '../components/MintButton';
import NFTSuccessCard from '../components/NFTSuccessCard';

export default function Certificate() {
  const { isConnected, address } = useAccount();
  const { isCourseCompleted } = useProgress();
  const { isEligible, hasMinted, isLoading: eligibilityLoading } = useEligibility();
  const { mint, isPending, isSuccess, txHash, error } = useMintNFT();
  
  // Temporary mock upload function - in real app this calls your backend/Pinata
  const uploadMetadataAndMint = async () => {
    try {
      // Mocking the behavior of scripts/uploadMetadata.js for the frontend
      const mockURI = "ipfs://QmTestMockCIDForCertificateMetadata456";
      await mint(mockURI);
    } catch (err) {
      console.error("Minting failed", err);
    }
  };

  if (!isConnected) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-extrabold text-white mb-6">Certificate Minting</h1>
        <p className="text-xl text-gray-400 mb-10">Please connect your wallet to check your eligibility or mint your certificate.</p>
        <MintButton />
      </div>
    );
  }

  if (!isCourseCompleted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-extrabold text-white mb-6">Course Not Completed</h1>
        <p className="text-xl text-gray-400 mb-10">You must complete all modules and pass all quizzes to be eligible for the NFT certificate.</p>
        <Link to="/learn" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-transform hover:scale-105">
          Resume Learning
        </Link>
      </div>
    );
  }

  if (eligibilityLoading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-400">Checking eligibility on-chain...</p>
      </div>
    );
  }

  if (hasMinted || isSuccess) {
    // Note: If using mock contract missing `txHash`, we won't see it from chain read
    // But if just successfully minted, we will have `txHash`.
    return (
      <div className="py-12 px-4">
        <NFTSuccessCard txHash={txHash || "0xMockTransactionHash..."} />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <h1 className="text-5xl font-extrabold text-white mb-6">Claim Your NFT Certificate</h1>
      <p className="text-xl text-gray-300 mb-2">Congratulations on completing the course! 🎉</p>
      <p className="text-gray-400 mb-12 max-w-xl mx-auto">
        Mint your official, verifiable credential on the Arbitrum Sepolia blockchain. 
        This NFT represents your newly acquired Web3 skills.
      </p>

      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 p-4 rounded-xl mb-8">
          {error.shortMessage || error.message}
        </div>
      )}

      <div className="bg-gray-800 p-10 rounded-3xl border border-gray-700 shadow-2xl">
        <div className="mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto flex items-center justify-center mb-6 shadow-lg shadow-purple-500/30">
            <span className="text-4xl">🦄</span>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Introduction to Web3</h3>
          <p className="text-gray-400">Wallet: {address.substring(0, 6)}...{address.substring(38)}</p>
        </div>

        <MintButton 
          isEligible={isEligible} 
          isPending={isPending} 
          onMint={uploadMetadataAndMint} 
        />
      </div>
    </div>
  );
}
