"use client";

import React from 'react';
import { ArrowRight, CheckCircle2, Zap, TrendingUp, Users, Shield } from 'lucide-react';

export default function StakeHabitLanding() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-semibold text-slate-900">StakeHabit</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="text-slate-600 hover:text-slate-900 transition-colors">How it Works</a>
              <a href="#pricing" className="text-slate-600 hover:text-slate-900 transition-colors">Pricing</a>
              <button className="px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-medium hover:shadow-lg hover:scale-105 transition-all">
                Connect
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">
            🔗 Base & Farcaster Native
          </div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 px-4">
            <span className="text-slate-900">Commit With</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-500 to-blue-500 bg-clip-text text-transparent">Real Stakes</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-600 mb-4 max-w-2xl mx-auto px-4">
            Put your money where your habits are.
          </p>
          <p className="text-lg sm:text-xl text-slate-600 mb-10 max-w-2xl mx-auto px-4">
            Stake tokens. Build consistency. Get rewarded.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 rounded-full border-2 border-slate-200 text-slate-900 font-semibold hover:border-slate-300 hover:bg-slate-50 transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* App Preview */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* App Header */}
            <div className="bg-slate-50 px-8 py-6 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900">My Challenges</h2>
              <button className="px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold text-sm hover:shadow-lg transition-all">
                + New
              </button>
            </div>
            
            {/* Challenge Cards */}
            <div className="p-8 space-y-4">
              {/* Challenge 1 */}
              <div className="bg-yellow-50 border-2 border-yellow-400 rounded-2xl p-6 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-yellow-400/20 flex items-center justify-center text-3xl">
                      🏃
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">5K Morning Run</h3>
                      <p className="text-slate-600">21 days • Group Challenge</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl px-6 py-4 text-center min-w-[140px]">
                    <div className="text-2xl font-bold text-cyan-500">50 USDC</div>
                    <div className="text-xs text-slate-500 mt-1">Staked Amount</div>
                  </div>
                </div>
              </div>

              {/* Challenge 2 */}
              <div className="bg-green-50 border-2 border-green-500 rounded-2xl p-6 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-green-500/20 flex items-center justify-center text-3xl">
                      📖
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">Read Daily</h3>
                      <p className="text-slate-600">30 days • Solo Challenge</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl px-6 py-4 text-center min-w-[140px]">
                    <div className="text-2xl font-bold text-green-500">25 USDC</div>
                    <div className="text-xs text-slate-500 mt-1">Staked Amount</div>
                  </div>
                </div>
              </div>

              {/* Challenge 3 */}
              <div className="bg-red-50 border-2 border-red-400 rounded-2xl p-6 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-full bg-red-400/20 flex items-center justify-center text-3xl">
                      🧘
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">Meditate 10min</h3>
                      <p className="text-slate-600">14 days • Group Challenge</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl px-6 py-4 text-center min-w-[140px]">
                    <div className="text-2xl font-bold text-red-400">15 USDC</div>
                    <div className="text-xs text-slate-500 mt-1">Staked Amount</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-slate-900 mb-16">
            Simple. Transparent. Effective.
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 bg-opacity-10 flex items-center justify-center mb-6 mx-auto">
                <span className="text-sm font-bold text-cyan-600">STEP 1</span>
              </div>
              <div className="text-5xl text-center mb-6">💎</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 text-center">Stake Tokens</h3>
              <p className="text-slate-600 text-center">
                Choose a habit and lock your commitment on-chain
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 bg-opacity-10 flex items-center justify-center mb-6 mx-auto">
                <span className="text-sm font-bold text-purple-600">STEP 2</span>
              </div>
              <div className="text-5xl text-center mb-6">📸</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 text-center">Submit Proof</h3>
              <p className="text-slate-600 text-center">
                Track progress daily with photos & peer verification
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all">
              <div className="w-20 h-20 rounded-full bg-green-500 bg-opacity-10 flex items-center justify-center mb-6 mx-auto">
                <span className="text-sm font-bold text-green-600">STEP 3</span>
              </div>
              <div className="text-5xl text-center mb-6">🎉</div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 text-center">Get Rewarded</h3>
              <p className="text-slate-600 text-center">
                Complete your challenge and recover your stake
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl p-12 shadow-2xl">
            <div className="grid md:grid-cols-3 gap-8 text-center text-white">
              <div>
                <div className="text-5xl font-bold mb-2">3.2K</div>
                <div className="text-cyan-100">Active Members</div>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">89%</div>
                <div className="text-cyan-100">Success Rate</div>
              </div>
              <div>
                <div className="text-5xl font-bold mb-2">$240K</div>
                <div className="text-cyan-100">Stakes Returned</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center text-slate-900 mb-16">
            Loved by Habit Builders
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <p className="text-slate-600 mb-6">
                "Finally a habit tracker that actually works! The stake keeps me accountable."
              </p>
              <div className="flex items-center gap-3">
                <img src="https://randomuser.me/api/portraits/women/64.jpg" 
                alt="Profile picture"
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"/>
                <div>
                  <div className="font-bold text-slate-900">Sarah K.</div>
                  <div className="text-sm text-slate-500">Fitness Enthusiast</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <p className="text-slate-600 mb-6">
                "The blockchain verification removes all doubt. Love the transparency!"
              </p>
              <div className="flex items-center gap-3">
                <img src="https://randomuser.me/api/portraits/men/60.jpg" 
                alt="Profile picture"
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"/>
                <div>
                  <div className="font-bold text-slate-900">Mike D.</div>
                  <div className="text-sm text-slate-500">Developer</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
              <p className="text-slate-600 mb-6">
                "Group challenges are amazing. We keep each other motivated daily!"
              </p>
              <div className="flex items-center gap-3">
                <img src="https://randomuser.me/api/portraits/men/63.jpg" 
                alt="Profile picture"
                className="w-10 h-10 rounded-full object-cover flex-shrink-0"/>
                <div>
                  <div className="font-bold text-slate-900">Alex P.</div>
                  <div className="text-sm text-slate-500">Entrepreneur</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-slate-900 mb-6">
            Start Your Journey Today
          </h2>
          <button className="px-10 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2 mx-auto">
            Connect Wallet
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto text-center text-slate-500 text-sm">
          Built on Base • Powered by Farcaster
        </div>
      </footer>
    </div>
  );
}