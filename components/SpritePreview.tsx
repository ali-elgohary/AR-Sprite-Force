
import React, { useState } from 'react';
import { GeneratedImage } from '../types';

interface SpritePreviewProps {
  image: GeneratedImage | null;
  loading: boolean;
}

const SpritePreview: React.FC<SpritePreviewProps> = ({ image, loading }) => {
  const [zoom, setZoom] = useState(false);

  if (loading) {
    return (
      <div className="w-full aspect-square bg-white/5 rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-900/10 to-transparent animate-pulse"></div>
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin mb-4"></div>
          <p className="text-cyan-400 font-mono animate-pulse">RENDERING ASSETS...</p>
        </div>
      </div>
    );
  }

  if (!image) {
    return (
      <div className="w-full aspect-square bg-white/5 rounded-2xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center p-12 text-center opacity-60">
        <i className="fas fa-image text-5xl mb-4 text-gray-600"></i>
        <h3 className="text-xl font-semibold mb-2">No Generation Found</h3>
        <p className="text-gray-400 max-w-xs">
          Enter a prompt on the left to generate your AR icon sprite sheet.
        </p>
      </div>
    );
  }

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `ar-spritesheet-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="space-y-4">
      <div className="relative w-full aspect-square bg-black rounded-2xl border border-white/10 overflow-hidden shadow-2xl group">
        <img 
          src={image.url} 
          alt="Generated Sprite Sheet" 
          className={`w-full h-full object-contain transition-transform duration-500 cursor-zoom-in ${zoom ? 'scale-150' : 'scale-100'}`}
          onClick={() => setZoom(!zoom)}
        />
        
        <div className="absolute inset-0 pointer-events-none border border-cyan-500/20 rounded-2xl"></div>
        
        {/* Alpha transparency indicator */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-md text-[10px] font-mono text-cyan-400 border border-cyan-500/30">
          CHANNELS: RGBA (BLACK BG)
        </div>

        <div className="absolute bottom-4 right-4 flex space-x-2">
           <button 
            onClick={handleDownload}
            className="p-3 bg-cyan-500 hover:bg-cyan-400 text-black rounded-xl shadow-lg transition-all active:scale-95"
          >
            <i className="fas fa-download"></i>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="aspect-square bg-white/5 border border-white/10 rounded-lg flex items-center justify-center">
            <span className="text-[10px] font-mono text-gray-500 uppercase">ICON {i}</span>
          </div>
        ))}
      </div>

      <div className="bg-white/5 rounded-xl p-4 border border-white/10">
        <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Metadata</h4>
        <div className="space-y-1 text-xs font-mono">
          <p><span className="text-cyan-500/70">RESOLUTION:</span> 1024x1024</p>
          <p><span className="text-cyan-500/70">FORMAT:</span> PNG</p>
          <p><span className="text-cyan-500/70">MODEL:</span> gemini-2.5-flash-image</p>
        </div>
      </div>
    </div>
  );
};

export default SpritePreview;
