"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Menu, X } from 'lucide-react';

export default function Header({ currentPage = 'Dashboard', showBackButton = false, onBack = null }) {
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const handleNavigation = (path) => {
    router.push(path);
    setMobileMenuOpen(false);
  };

  const isActive = (page) => currentPage === page;

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {showBackButton && onBack && (
              <button 
                onClick={onBack}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors md:hidden"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>
            )}
            <div 
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => handleNavigation('/Dashboard')}
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-slate-900">StakeHabit</span>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => handleNavigation('/Dashboard')}
              className={isActive('dashboard') ? 'text-slate-900 font-medium border-b-2 border-cyan-500' : 'text-slate-600 hover:text-slate-900 transition-colors'}
            >
              Dashboard
            </button>
            <button 
              onClick={() => handleNavigation('/Browse')}
              className={isActive('browse') ? 'text-slate-900 font-medium border-b-2 border-cyan-500' : 'text-slate-600 hover:text-slate-900 transition-colors'}
            >
              Browse
            </button>
            <button 
              onClick={() => handleNavigation('/Profile')}
              className={isActive('profile') ? 'text-slate-900 font-medium border-b-2 border-cyan-500' : 'text-slate-600 hover:text-slate-900 transition-colors'}
            >
              Profile
            </button>
            
            <div className="flex items-center gap-3 ml-4 pl-4 border-l border-slate-200">
              <div className="text-right">
                <div className="text-xs text-slate-500">Connected</div>
                <div className="text-sm font-medium text-slate-900">0x1234...5678</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500"></div>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-slate-600" />
            ) : (
              <Menu className="w-6 h-6 text-slate-600" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-slate-200 pt-4 animate-in slide-in-from-top">
            <nav className="flex flex-col gap-3">
              <button
                onClick={() => handleNavigation('/dashboard')}
                className={`text-left px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive('dashboard')
                    ? 'bg-cyan-50 text-cyan-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => handleNavigation('/Browse')}
                className={`text-left px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive('browse')
                    ? 'bg-cyan-50 text-cyan-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Browse Challenges
              </button>
              <button
                onClick={() => handleNavigation('/Profile')}
                className={`text-left px-4 py-3 rounded-xl font-medium transition-colors ${
                  isActive('profile')
                    ? 'bg-cyan-50 text-cyan-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Profile
              </button>
              
              <div className="mt-2 pt-3 border-t border-slate-200">
                <div className="flex items-center gap-3 px-4 py-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500"></div>
                  <div>
                    <div className="text-xs text-slate-500">Connected Wallet</div>
                    <div className="text-sm font-medium text-slate-900">0x1234...5678</div>
                  </div>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}