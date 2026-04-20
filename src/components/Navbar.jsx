import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="border-b border-gray-800 bg-gray-900 bg-opacity-80 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-3xl">🎓</span>
              <span className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 tracking-tight">
                Web3 Scholar
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`font-semibold text-lg transition-colors ${isActive('/') ? 'text-white' : 'text-gray-400 hover:text-gray-200'}`}
            >
              Home
            </Link>
            <Link 
              to="/learn" 
              className={`font-semibold text-lg transition-colors ${isActive('/learn') ? 'text-white' : 'text-gray-400 hover:text-gray-200'}`}
            >
              Learn
            </Link>
            <Link 
              to="/certificate" 
              className={`font-semibold text-lg transition-colors ${isActive('/certificate') ? 'text-white' : 'text-gray-400 hover:text-gray-200'}`}
            >
              Certificate
            </Link>
          </div>

          <div className="flex items-center">
            <ConnectButton showBalance={false} />
          </div>
        </div>
      </div>
    </nav>
  );
}
