import React from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../hooks/useProgress';

export default function Home() {
  const { totalCompleted, totalModules, isCourseCompleted } = useProgress();
  const progressPercentage = (totalCompleted / totalModules) * 100;

  return (
    <div className="max-w-5xl mx-auto px-4 py-20 text-center">
      <div className="mb-8">
        <span className="bg-blue-900 text-blue-300 py-1 px-3 rounded-full text-sm font-bold tracking-wider uppercase border border-blue-700">
          Learn to Earn
        </span>
      </div>
      
      <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
        Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Web3 Defaults</span>
      </h1>
      
      <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-16 leading-relaxed">
        Complete the interactive modules to learn the fundamentals of Blockchain, Ethereum, Arbitrum, and NFTs. Pass the quizzes to mint your permanent on-chain certificate.
      </p>

      <div className="bg-gray-800 border border-gray-700 rounded-3xl p-10 max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-10 -mr-20 -mt-20"></div>
        
        <h2 className="text-2xl font-bold text-white mb-4">Your Progress</h2>
        
        <div className="flex justify-between text-gray-400 mb-2 font-semibold">
          <span>{totalCompleted} of {totalModules} Modules</span>
          <span>{progressPercentage}%</span>
        </div>
        
        <div className="w-full bg-gray-700 rounded-full h-4 mb-10 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full transition-all duration-1000 ease-out" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>

        {!isCourseCompleted ? (
          <Link 
            to="/learn" 
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-xl text-lg shadow-lg shadow-blue-900/50 transition-transform hover:scale-105 active:scale-95"
          >
            {totalCompleted === 0 ? 'Start Learning' : 'Continue Learning'}
          </Link>
        ) : (
          <Link 
            to="/certificate" 
            className="inline-block bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold py-4 px-12 rounded-xl text-lg shadow-lg shadow-green-900/50 transition-transform hover:scale-105 active:scale-95 animate-pulse"
          >
            Claim Your Certificate →
          </Link>
        )}
      </div>
    </div>
  );
}
