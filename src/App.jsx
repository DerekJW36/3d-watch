import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TrendingUp, Box, Zap, BarChart3, ChevronRight, ArrowRight, ShieldCheck, Cpu } from 'lucide-react'
import ProfitDashboard from './components/ProfitDashboard'
import WatchConfigurator from './components/WatchConfigurator'

function App() {
  const [activeView, setActiveView] = useState('home') // 'home' or 'configurator'

  return (
    <div className="min-h-screen text-white selection:bg-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism h-20 px-6 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setActiveView('home')}>
          <div className="w-10 h-10 bg-accent flex items-center justify-center rounded-sm rotate-45 group-hover:rotate-180 transition-transform duration-500">
            <Zap className="-rotate-45 group-hover:-rotate-180 transition-transform duration-500 text-white" fill="white" size={20} />
          </div>
          <span className="font-header text-2xl tracking-tighter">ANTIGRAVITY</span>
        </div>

        <div className="flex items-center gap-4 md:gap-8 font-header text-[10px] md:text-xs tracking-widest uppercase text-white">
          <button onClick={() => setActiveView('home')} className={`hover:text-accent transition-colors ${activeView === 'home' ? 'text-accent border-b border-accent' : ''}`}>Strategy</button>
          <button onClick={() => setActiveView('configurator')} className={`hover:text-accent transition-colors ${activeView === 'configurator' ? 'text-accent border-b border-accent' : ''}`}>3D Engine</button>
          <a href="#" className="hidden sm:block hover:text-accent transition-colors">Docs</a>
          <button className="bg-accent px-4 md:px-6 py-2 text-white font-bold skew-x-[-15deg] hover:bg-accent-hover transition-all shadow-red-glow">
            <span className="inline-block skew-x-[15deg]">GO ELITE</span>
          </button>
          <span className="text-[8px] text-accent/50">V1.0.1</span>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {activeView === 'home' ? (
          <motion.main
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="pt-32 pb-20 px-6 max-w-7xl mx-auto"
          >
            {/* Hero Section */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-32">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 px-4 py-1 rounded-full text-accent font-header text-xs tracking-widest mb-6"
                >
                  <TrendingUp size={14} />
                  2026 PROFIT PROBABILITY ALPHA
                </motion.div>
                <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
                  BUILD FOR <span className="text-accent italic">OUTCOMES</span>, NOT TOOLS.
                </h1>
                <p className="text-xl text-muted mb-10 leading-relaxed max-w-xl">
                  Stop chasing features. The 2026 market demands <span className="text-white font-bold">Autonomous Results</span> and <span className="text-white font-bold">Immersive Commerce</span>. We build the digital assets that dominate the ROI curve.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => setActiveView('configurator')}
                    className="bg-white text-black px-8 py-4 font-header text-sm font-black flex items-center gap-3 hover:bg-accent hover:text-white transition-all group"
                  >
                    LAUNCH 3D ENGINE <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="border border-white/20 px-8 py-4 font-header text-sm font-black hover:bg-white/10 transition-all">
                    VIEW DATA REPORT
                  </button>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -inset-4 bg-accent/20 blur-3xl rounded-full group-hover:bg-accent/30 transition-all duration-1000"></div>
                <div className="relative aspect-square glass-morphism rounded-2xl p-8 flex flex-col justify-between border-white/5 overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 -rotate-45 translate-x-16 -translate-y-16"></div>
                  <div>
                    <div className="flex justify-between items-start mb-12">
                      <div className="w-16 h-16 bg-secondary flex items-center justify-center rounded-xl border border-white/10">
                        <Cpu className="text-accent" size={32} />
                      </div>
                      <div className="text-right">
                        <div className="text-accent font-header text-4xl font-black italic">+94%</div>
                        <div className="text-[10px] text-muted tracking-widest uppercase font-header">Conversion Uplift</div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-2xl font-header tracking-tight">CHRONOS ELITE</h3>
                      <p className="text-muted text-sm leading-relaxed">
                        Industry-ready 3D watch configurator with integrated AI Sales Agent. Built for the luxury market.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-8 h-8 rounded-full bg-secondary border-2 border-primary overflow-hidden flex items-center justify-center text-[10px] font-bold">AD</div>
                      ))}
                      <div className="w-8 h-8 rounded-full bg-accent border-2 border-primary flex items-center justify-center text-[10px] font-bold">+12</div>
                    </div>
                    <div className="text-xs text-muted flex items-center gap-2">
                      <ShieldCheck size={14} className="text-accent" />
                      SECURE V3 CORE
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Profit Dashboard Component */}
            <section id="strategy">
              <div className="mb-12">
                <h2 className="text-4xl font-header mb-4">PROFIT PROBABILITY DASHBOARD</h2>
                <p className="text-muted">Real-time market analysis for digital asset classes in 2026.</p>
              </div>
              <ProfitDashboard />
            </section>
          </motion.main>
        ) : (
          <motion.div
            key="configurator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-20 min-h-screen"
          >
            <WatchConfigurator onBack={() => setActiveView('home')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
