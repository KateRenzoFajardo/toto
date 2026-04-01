'use client';

import React, { useState, useEffect } from 'react';
import { Wallet, ArrowRightLeft, Zap, TrendingDown, ChevronRight, Shield } from 'lucide-react';

const TotoHero = () => {
  const [currentCard, setCurrentCard] = useState(0);

  const cardConfigs = [
    {
      bgColor: 'bg-emerald-400',
      type: 'overview',
    },
    {
      bgColor: 'bg-violet-400',
      type: 'breakdown',
    },
    {
      bgColor: 'bg-sky-400',
      type: 'budget',
    },
    {
      bgColor: 'bg-amber-300',
      type: 'ai',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCard((prev) => (prev + 1) % cardConfigs.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentConfig = cardConfigs[currentCard];

  const renderCardContent = () => {
    switch (currentConfig.type) {
      case 'overview':
        return (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-black/90">Portfolio Overview</h3>
              <span className="text-xs text-black/60 bg-white/40 px-2 py-1 rounded-full">Live</span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-white/25 rounded-xl p-3">
                <div className="text-xs text-black/60 mb-1">Total spent (30d)</div>
                <div className="text-xl font-bold text-black/90">$284.52</div>
                <div className="text-xs text-red-600 mt-1">↑ 12% vs last month</div>
              </div>
              <div className="bg-white/25 rounded-xl p-3">
                <div className="text-xs text-black/60 mb-1">Gas fees</div>
                <div className="text-xl font-bold text-black/90">$91.30</div>
                <div className="text-xs text-black/50 mt-1">across 4 chains</div>
              </div>
            </div>
            <div className="space-y-2">
              {[
                { label: 'Swaps', amount: '$124.80', pct: 44 },
                { label: 'Bridges', amount: '$68.42', pct: 24 },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="text-xs text-black/70 w-14">{item.label}</span>
                  <div className="flex-1 h-1.5 bg-white/30 rounded-full">
                    <div className="h-1.5 bg-black/40 rounded-full" style={{ width: `${item.pct}%` }} />
                  </div>
                  <span className="text-xs font-medium text-black/80">{item.amount}</span>
                </div>
              ))}
            </div>
          </>
        );

      case 'breakdown':
        return (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-black/90">Spend Breakdown</h3>
              <div className="w-10 h-1 bg-white/50 rounded-full" />
            </div>
            <div className="space-y-2.5">
              {[
                { chain: 'Ethereum', icon: '⟠', amount: '$112.40', color: 'bg-indigo-500' },
                { chain: 'Solana', icon: '◎', amount: '$67.20', color: 'bg-purple-500' },
                { chain: 'BNB Chain', icon: '⬡', amount: '$58.90', color: 'bg-yellow-500' },
                { chain: 'Base', icon: '⬤', amount: '$46.02', color: 'bg-blue-600' },
              ].map((c) => (
                <div key={c.chain} className="flex items-center gap-3 p-2.5 bg-white/25 rounded-xl">
                  <div className={`w-8 h-8 ${c.color} rounded-lg flex items-center justify-center text-white text-sm`}>{c.icon}</div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-black/90">{c.chain}</div>
                  </div>
                  <div className="text-sm font-semibold text-black/90">{c.amount}</div>
                </div>
              ))}
            </div>
          </>
        );

      case 'budget':
        return (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-black/90">Monthly Budget</h3>
              <span className="text-xs bg-white/40 px-2 py-1 rounded-full text-black/70">April</span>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Gas fees', used: 91, limit: 100, status: 'warning' },
                { label: 'Swaps', used: 124, limit: 200, status: 'ok' },
                { label: 'Bridges', used: 68, limit: 80, status: 'warning' },
                { label: 'Transfers', used: 20, limit: 100, status: 'ok' },
              ].map((b) => {
                const pct = Math.round((b.used / b.limit) * 100);
                return (
                  <div key={b.label}>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-medium text-black/80">{b.label}</span>
                      <span className="text-xs text-black/60">${b.used} / ${b.limit}</span>
                    </div>
                    <div className="w-full h-2 bg-white/30 rounded-full">
                      <div
                        className={`h-2 rounded-full ${pct >= 85 ? 'bg-red-500' : 'bg-black/50'}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        );

      case 'ai':
        return (
          <>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-black/90">Toto AI</h3>
              <span className="text-xs bg-white/40 px-2 py-1 rounded-full text-black/70">Ask anything</span>
            </div>
            <div className="space-y-3">
              <div className="bg-white/30 rounded-xl p-3">
                <div className="text-xs text-black/60 mb-1">You asked</div>
                <div className="text-sm text-black/90">"Where did most of my gas fees go this week?"</div>
              </div>
              <div className="bg-black/10 rounded-xl p-3">
                <div className="text-xs text-black/60 mb-1">Toto</div>
                <div className="text-sm text-black/90">You spent <strong>$48.20</strong> on Ethereum gas — mostly from 3 Uniswap swaps on Tuesday. Consider batching swaps during low-fee windows.</div>
              </div>
              <div className="flex gap-2">
                {['Reduce gas spend', 'Show bridges'].map((s) => (
                  <div key={s} className="text-xs bg-white/30 px-2.5 py-1.5 rounded-full text-black/80 cursor-pointer hover:bg-white/50 transition-colors">{s}</div>
                ))}
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white w-full overflow-hidden max-w-screen relative">

      {/* Nav */}
      <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-2xl px-4">
        <nav className="bg-white/80 backdrop-blur-md rounded-2xl px-6 py-3 shadow-sm border border-black/8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-emerald-500 rounded-full" />
              <span className="text-base font-semibold text-gray-900 tracking-tight">toto<span className="text-emerald-500">.</span></span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              {['Features', 'How it works', 'Chains'].map((l) => (
                <a key={l} href={`#${l.toLowerCase().replace(/ /g, '-')}`} className="text-sm text-gray-500 hover:text-gray-900 transition-colors">{l}</a>
              ))}
            </div>
            <button className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-1">
              Join waitlist <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </nav>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center justify-center px-6 pt-40 pb-16 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1.5 rounded-full mb-6 border border-emerald-100">
            Powered by Nansen CLI + AI
          </div>
          <h1 className="text-6xl md:text-7xl font-light text-gray-900 leading-tight mb-6 tracking-tight">
            Your Web3 spending,<br />
            <em className="not-italic text-emerald-500 font-normal">finally visible.</em>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto leading-relaxed">
            Toto tracks every gas fee, swap, bridge, and transfer across all chains — so you always know where your money went.
          </p>
        </div>

        <div className="flex gap-3 mb-16 flex-wrap justify-center">
          <button className="bg-black text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-gray-800 transition-all hover:scale-105 flex items-center gap-2 group">
            Join the waitlist <Zap className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button className="bg-white text-gray-800 px-6 py-3 rounded-xl text-sm font-medium border border-gray-200 hover:border-gray-400 transition-all">
            See how it works
          </button>
        </div>

        {/* Animated card stack */}
        <div className="relative w-full max-w-2xl mx-auto">
          <div className="absolute inset-0 transform rotate-3 scale-95">
            <div className={`w-full h-72 bg-orange-300 rounded-3xl shadow-xl opacity-40 transition-all duration-1000 ${currentCard === 1 ? 'scale-105 opacity-60' : ''}`} />
          </div>
          <div className="absolute inset-0 transform -rotate-2 scale-96">
            <div className={`w-full h-72 bg-violet-300 rounded-3xl shadow-xl opacity-50 transition-all duration-1000 ${currentCard === 2 ? 'scale-105 opacity-70' : ''}`} />
          </div>
          <div className="absolute inset-0 transform rotate-1 scale-97">
            <div className={`w-full h-72 bg-sky-300 rounded-3xl shadow-xl opacity-40 transition-all duration-1000 ${currentCard === 3 ? 'scale-105 opacity-60' : ''}`} />
          </div>

          {/* Main card */}
          <div className={`relative z-10 w-full ${currentConfig.bgColor} rounded-3xl shadow-2xl p-6 transition-all duration-1000 hover:scale-[1.01]`}>
            <div className="bg-white/25 backdrop-blur-sm rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 bg-red-400 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                </div>
                <span className="text-xs text-black/60 font-medium bg-white/30 px-2 py-1 rounded-full">Toto Dashboard</span>
              </div>
              {renderCardContent()}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {cardConfigs.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentCard(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${currentCard === i ? 'bg-gray-800 scale-125' : 'bg-gray-300 hover:bg-gray-500'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Chains */}
      <div id="chains" className="py-16 px-6 max-w-3xl mx-auto">
        <div className="text-xs uppercase tracking-widest text-gray-400 mb-2">Supported networks & wallets</div>
        <h2 className="text-2xl font-light text-gray-900 mb-8">Multi-chain. Multi-wallet.</h2>
        <div className="flex flex-wrap gap-3 mb-4">
          {[
            { name: 'Ethereum', color: '#627EEA' },
            { name: 'Solana', color: '#9945FF' },
            { name: 'BNB Chain', color: '#F0B90B' },
            { name: 'Polygon', color: '#8247E5' },
            { name: 'Base', color: '#0052FF' },
            { name: '+ more', color: '#9CA3AF' },
          ].map((c) => (
            <div key={c.name} className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm text-gray-700">
              <div className="w-2 h-2 rounded-full" style={{ background: c.color }} />
              {c.name}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {['MetaMask', 'Phantom', 'Google sign-in', 'Paste address'].map((w) => (
            <div key={w} className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 text-sm text-gray-700">
              <Wallet className="w-3.5 h-3.5 text-gray-400" />
              {w}
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div id="features" className="py-16 px-6 max-w-3xl mx-auto">
        <div className="text-xs uppercase tracking-widest text-gray-400 mb-2">Key features</div>
        <h2 className="text-2xl font-light text-gray-900 mb-8">Built for how Web3 users actually spend.</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: <TrendingDown className="w-4 h-4 text-emerald-600" />, title: 'Spend breakdown', desc: 'See totals by gas, swaps, bridges, and transfers across all chains in one view.' },
            { icon: <ArrowRightLeft className="w-4 h-4 text-emerald-600" />, title: 'Budget limits', desc: 'Set weekly or monthly limits per category. Get alerted before you overspend.' },
            { icon: <Zap className="w-4 h-4 text-emerald-600" />, title: 'AI insights', desc: 'Ask Toto anything about your portfolio — trends, anomalies, and suggestions.' },
            { icon: <Shield className="w-4 h-4 text-emerald-600" />, title: 'Read-only safety', desc: 'Toto only observes — never executes. Your keys, your control. Always.' },
          ].map((f) => (
            <div key={f.title} className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-gray-200 transition-colors">
              <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center mb-4">{f.icon}</div>
              <div className="text-sm font-semibold text-gray-900 mb-2">{f.title}</div>
              <div className="text-sm text-gray-500 leading-relaxed">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <div id="how-it-works" className="py-16 px-6 max-w-3xl mx-auto">
        <div className="text-xs uppercase tracking-widest text-gray-400 mb-2">How it works</div>
        <h2 className="text-2xl font-light text-gray-900 mb-8">Up and running in minutes.</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { n: '01', title: 'Connect your wallet', desc: 'Link MetaMask, Phantom, or paste your address. No signing or permissions needed.' },
            { n: '02', title: 'Toto syncs your history', desc: 'We fetch your on-chain activity via Nansen CLI — gas, swaps, bridges, transfers.' },
            { n: '03', title: 'Set your budget', desc: 'Define limits by category, chain, or time period. Get notified before you blow past them.' },
            { n: '04', title: 'Ask your AI agent', desc: 'Chat with Toto to understand your spending, spot patterns, and plan smarter moves.' },
          ].map((s) => (
            <div key={s.n} className="bg-gray-50 rounded-2xl p-5">
              <div className="text-xs font-semibold text-emerald-600 mb-3">Step {s.n}</div>
              <div className="text-sm font-semibold text-gray-900 mb-2">{s.title}</div>
              <div className="text-sm text-gray-500 leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Waitlist */}
      <div className="py-16 px-6 max-w-md mx-auto text-center">
        <div className="bg-gray-50 border border-gray-100 rounded-3xl p-10">
          <h2 className="text-2xl font-light text-gray-900 mb-3">Be the first to know.</h2>
          <p className="text-sm text-gray-500 mb-6">Toto is launching soon. Join the waitlist and get early access.</p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:border-gray-400 transition-colors"
            />
            <button className="bg-black text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors whitespace-nowrap">
              Join waitlist
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 px-6 py-6 flex items-center justify-between flex-wrap gap-4 max-w-5xl mx-auto">
        <span className="text-sm font-semibold text-gray-900">toto<span className="text-emerald-500">.</span></span>
        <div className="flex gap-6">
          {['Privacy', 'Terms', 'Twitter'].map((l) => (
            <a key={l} href="#" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">{l}</a>
          ))}
        </div>
        <span className="text-xs text-gray-400">© 2025 Toto. All rights reserved.</span>
      </footer>
    </div>
  );
};

export default TotoHero;
