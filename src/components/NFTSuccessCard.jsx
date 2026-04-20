import React from 'react';

export default function NFTSuccessCard({ txHash }) {
  const openseaLink = `https://testnets.opensea.io/account`; 
  const explorerLink = `https://sepolia.arbiscan.io/tx/${txHash}`;
  const tweetText = encodeURIComponent("I just completed the Introduction to Web3 course and minted my NFT certificate on Arbitrum! 🎓🚀 #Web3 #Arbitrum #NFT");
  const tweetUrl = `https://twitter.com/intent/tweet?text=${tweetText}`;

  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-green-500 rounded-3xl p-8 max-w-lg mx-auto text-center shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
         {/* Confetti placeholder or simple CSS background effect */}
         <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-300 via-transparent to-transparent"></div>
      </div>

      <div className="relative z-10">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl font-extrabold text-white mb-2">Certificate Minted!</h2>
        <p className="text-green-400 font-semibold mb-8">Your achievement is now permanently on-chain.</p>
        
        <div className="bg-black/40 rounded-xl p-6 mb-8 backdrop-blur-sm border border-gray-700">
          <img 
            src="https://gateway.pinata.cloud/ipfs/QmTestMockCIDForCertificateImage123" 
            alt="Certificate" 
            className="w-full rounded-lg mb-4 object-cover h-48 bg-gray-800"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          <div className="hidden h-48 rounded-lg bg-gray-800 items-center justify-center mb-4 flex-col text-gray-500">
            <span className="text-4xl mb-2">📜</span>
            <span>Certificate NFT</span>
          </div>

          <div className="text-left space-y-2 text-sm text-gray-300">
            <p><strong className="text-gray-500 w-24 inline-block">Course:</strong> Introduction to Web3</p>
            <p><strong className="text-gray-500 w-24 inline-block">Issuer:</strong> Arbitrum Builder Pods</p>
            <p><strong className="text-gray-500 w-24 inline-block">Network:</strong> Arbitrum Sepolia</p>
          </div>
        </div>

        <div className="flex flex-col space-y-3">
          <a filter="noopener noreferrer"
             href={explorerLink} 
             target="_blank" 
             className="bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors">
            View on Arbiscan ↗
          </a>
          <a filter="noopener noreferrer"
             href={openseaLink} 
             target="_blank" 
             className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors">
            View on OpenSea Testnet 🌊
          </a>
          <a filter="noopener noreferrer"
             href={tweetUrl} 
             target="_blank" 
             className="bg-black hover:bg-gray-900 border border-gray-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center space-x-2">
            <span>Share on X</span>
          </a>
        </div>
      </div>
    </div>
  );
}
