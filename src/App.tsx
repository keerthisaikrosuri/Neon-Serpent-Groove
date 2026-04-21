import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="flex flex-col h-screen w-full bg-[#050505] text-[#e0e0e0] font-sans selection:bg-cyan-500/30 border-[12px] border-[#0a0a0a]">
      <header className="flex items-center justify-between px-8 h-16 border-b border-white/10 bg-[#080808] shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] flex items-center justify-center shrink-0">
            <div className="w-4 h-4 border-2 border-black rotate-45 animate-pulse"></div>
          </div>
          <h1 className="text-lg font-bold tracking-[0.2em] text-white uppercase whitespace-nowrap">Synth-Snake <span className="text-cyan-400">v2.4</span></h1>
        </div>
        <div className="hidden lg:flex items-center gap-6 font-mono text-xs text-white/40">
          <span>SYSTEM_STATUS: <span className="text-emerald-400">STABLE</span></span>
          <span>SYNC_CLOCK: 144Hz</span>
          <span className="px-2 py-1 border border-white/20 rounded">NODE_ID: 0x8FA2</span>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden p-6 gap-6 flex-col xl:flex-row">
        {/* Left Sidebar */}
        <section className="w-full xl:w-72 flex flex-col gap-4 shrink-0 overflow-y-auto">
          <MusicPlayer />
          
          <div className="hidden xl:flex h-48 bg-[#0a0a0a] border border-white/5 rounded-xl p-4 flex-col items-center justify-center relative overflow-hidden shrink-0 mt-auto">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-500 via-transparent to-transparent animate-pulse"></div>
            <div className="w-24 h-24 border-4 border-white/5 rounded-full flex items-center justify-center mb-2">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                <div className="w-2 h-12 bg-cyan-500/40 rounded-full animate-bounce" style={{animationDelay: "0.1s"}}></div>
                <div className="w-2 h-8 bg-cyan-400/40 rounded-full animate-bounce mx-1" style={{animationDelay: "0.2s"}}></div>
                <div className="w-2 h-14 bg-cyan-600/40 rounded-full animate-bounce" style={{animationDelay: "0.3s"}}></div>
              </div>
            </div>
            <p className="text-[10px] text-white/40 uppercase tracking-widest font-mono">Visualizer Feed</p>
          </div>
        </section>
        
        {/* Center / Right Content */}
        <section className="flex-1 bg-[#020202] border border-white/10 rounded-2xl relative shadow-2xl overflow-hidden group flex items-center justify-center min-h-0">
          <div className="absolute inset-0 grid grid-cols-[repeat(20,minmax(0,1fr))] grid-rows-[repeat(20,minmax(0,1fr))] opacity-[0.03] pointer-events-none">
            <div className="col-span-full row-span-full border border-white/20"></div>
          </div>
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center overflow-auto p-4 lg:p-8">
            <SnakeGame />
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] text-white/20 font-mono tracking-widest uppercase pointer-events-none hidden md:block">Sector 4-G Interface</div>
        </section>
      </main>
    </div>
  );
}
