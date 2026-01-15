
import React, { useState } from 'react';
import Header from './components/Header';
import SpritePreview from './components/SpritePreview';
import { GeminiService } from './services/geminiService';
import { AppState, GeneratedImage } from './types';

const DEFAULT_PROMPT = "High-quality sprite sheet containing 4 separate minimalist UI icons for an AR app: (Rug, 3D Cube, Scanner, Settings). Style: Hyper-realistic frosted glass, glowing cyan borders, 4K resolution, cinematic lighting, isolated on a solid black background for easy alpha-cutting.";

const App: React.FC = () => {
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [currentImage, setCurrentImage] = useState<GeneratedImage | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setAppState(AppState.GENERATING);
    setError(null);

    try {
      const gemini = GeminiService.getInstance();
      const imageUrl = await gemini.generateIconSpriteSheet(prompt);
      
      if (imageUrl) {
        setCurrentImage({
          url: imageUrl,
          prompt: prompt,
          timestamp: Date.now()
        });
        setAppState(AppState.SUCCESS);
      } else {
        throw new Error("The generation process completed but did not return an image URL.");
      }
    } catch (err: any) {
      console.error("Application Error:", err);
      // Ensure we display a readable error message
      const errorMessage = err instanceof Error ? err.message : "An unexpected generation error occurred.";
      setError(errorMessage);
      setAppState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setPrompt(DEFAULT_PROMPT);
    setError(null);
    setAppState(AppState.IDLE);
  };

  return (
    <div className="min-h-screen flex flex-col bg-neutral-950 text-white selection:bg-cyan-500/30">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tight">
                Craft Your <span className="text-cyan-400">AR Icons</span>
              </h2>
              <p className="text-gray-400 leading-relaxed">
                Enter your vision for a UI sprite sheet. Describe the style, materials, and specific icons you need for your augmented reality project.
              </p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest px-1">
                  Creative Prompt
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe your sprite sheet..."
                  className="w-full h-48 bg-white/5 border border-white/10 rounded-2xl p-4 text-sm focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 outline-none transition-all resize-none font-sans leading-relaxed"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleGenerate}
                  disabled={appState === AppState.GENERATING}
                  className={`flex-1 relative group overflow-hidden px-8 py-4 rounded-xl font-bold transition-all ${
                    appState === AppState.GENERATING 
                      ? 'bg-neutral-800 cursor-not-allowed text-gray-500' 
                      : 'bg-cyan-600 hover:bg-cyan-500 text-black shadow-[0_0_20px_rgba(6,182,212,0.3)] active:scale-[0.98]'
                  }`}
                >
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    {appState === AppState.GENERATING ? (
                      <>
                        <i className="fas fa-circle-notch animate-spin"></i>
                        <span>GENERATING...</span>
                      </>
                    ) : (
                      <>
                        <i className="fas fa-wand-magic-sparkles"></i>
                        <span>FORGE ASSETS</span>
                      </>
                    )}
                  </span>
                </button>

                <button
                  onClick={handleReset}
                  className="px-6 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
                >
                  <i className="fas fa-undo mr-2"></i>
                  Reset
                </button>
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-start space-x-3">
                  <i className="fas fa-triangle-exclamation text-red-500 mt-1"></i>
                  <div className="text-sm">
                    <p className="font-bold text-red-500">Generation Issue</p>
                    <p className="text-red-400/80 leading-snug">{error}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Presets */}
            <div className="space-y-4">
               <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                  Quick Styles
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["Frosted Glass", "Neon Wireframe", "Brushed Metal", "Claymorphism", "Holographic"].map(style => (
                    <button 
                      key={style}
                      onClick={() => {
                        setPrompt(`High-quality sprite sheet of 4 icons for AR. Style: ${style}, minimalist, isolated on black background.`);
                        setError(null);
                      }}
                      className="px-3 py-1.5 text-xs bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-gray-300 transition-all"
                    >
                      {style}
                    </button>
                  ))}
                </div>
            </div>
          </div>

          {/* Preview Column */}
          <div className="lg:col-span-7">
            <SpritePreview 
              image={currentImage} 
              loading={appState === AppState.GENERATING} 
            />
            
            {/* Feature Highlights */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <i className="fas fa-layer-group text-cyan-400 mb-2"></i>
                <h4 className="font-bold mb-1">Alpha-Ready</h4>
                <p className="text-xs text-gray-500">Solid black backgrounds designed for easy removal in Photoshop or game engines.</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <i className="fas fa-microchip text-cyan-400 mb-2"></i>
                <h4 className="font-bold mb-1">Gemini AI Enhanced</h4>
                <p className="text-xs text-gray-500">Powered by Gemini's advanced image generation for consistent artistic quality.</p>
              </div>
            </div>
          </div>

        </div>
      </main>

      <footer className="w-full border-t border-white/10 p-8 text-center text-sm text-gray-500">
        <p>&copy; 2024 AR Sprite Forge — Professional Asset Workflow</p>
      </footer>
    </div>
  );
};

export default App;
