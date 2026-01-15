
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)]">
          <i className="fas fa-cubes text-black text-xl"></i>
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white uppercase">AR Sprite Forge</h1>
          <p className="text-xs text-cyan-400/80 font-mono">UI/UX PRODUCTION TOOL</p>
        </div>
      </div>
      
      <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-400">
        <span className="hover:text-cyan-400 cursor-pointer transition-colors">Documentation</span>
        <span className="hover:text-cyan-400 cursor-pointer transition-colors">Presets</span>
        <a 
          href="https://ai.google.dev/gemini-api/docs/billing" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bg-white/5 border border-white/10 px-4 py-2 rounded-full hover:bg-white/10 transition-all text-white"
        >
          Billing Info
        </a>
      </div>
    </header>
  );
};

export default Header;
