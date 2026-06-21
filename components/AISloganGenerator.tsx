'use client';

import React, { useState } from 'react';
import { Sparkles, Brain, Landmark, Quote, Compass, ArrowRight, Loader } from 'lucide-react';

interface SloganOption {
  text: string;
  rationale: string;
}

interface GeminiResponse {
  slogans: SloganOption[];
  recommendations: string[];
}

export default function AISloganGenerator() {
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('Barbershop');
  const [styleTheme, setStyleTheme] = useState('Classic Luxury');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeminiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const businessCategories = [
    'Barbershop',
    'Chop & Shave Salon',
    'Specialty Espresso Cafe',
    'Bespoke Fine Dining',
    'Gourmet Patisserie',
    'Premium Fashion Boutique',
    'Luxury Grooming Lounge',
    'Aesthetic Spa & Clinic',
    'Specialist Retail Store'
  ];

  const styleThemes = [
    'Classic Luxury (Gold on Charcoal)',
    'Ultra Modern (Ice White Halo Edge)',
    'Cyberpunk Retro (Electrified Neon Hue)',
    'Vintage Prestige (Distressed Bronze Backlit)',
    'Nordic Minimalist (Sleek Matte Obsidian)'
  ];

  const handleGenerateAdvice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/gemini/slogan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          businessName,
          businessType,
          style: styleTheme,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate results from our brand design module.');
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred during brand consultation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-slogan-section" className="bg-neutral-900/30 border border-neutral-800 rounded-3xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden">
      <div className="absolute -top-10 -left-10 w-48 h-48 bg-amber-500/5 rounded-full filter blur-[60px] pointer-events-none" />
      
      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* LEFT PANEL: Interactive form configuration */}
        <div className="flex-1 space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-neutral-300 rounded-full font-mono text-[10px] tracking-widest uppercase mb-3">
              <Brain className="w-3.5 h-3.5 text-gold-400 animate-pulse-slow" />
              <span>Everest Signage Strategy Engine</span>
            </div>
            <h3 className="text-xl md:text-2xl font-display font-medium text-white tracking-tight">
              Bespoke AI Sign Slogan & Slogan Copy Generator
            </h3>
            <p className="text-xs text-neutral-400 mt-2">
              Every shop sign deserves tailored, powerful, physical subtext copy. Input your details to let our AI design copywriter formulate high-impact slogans paired with custom technical element proposals.
            </p>
          </div>

          <form onSubmit={handleGenerateAdvice} className="space-y-4">
            {/* Business name input */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-widest font-semibold">
                Your Business Name
              </label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-4 py-2.5 bg-neutral-950 border border-neutral-800 focus:border-gold-400 text-sm text-white rounded-xl focus:outline-none transition tracking-wide"
                placeholder="e.g. CLIFF SHAVERS, THE COFFEE DEPOT"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Category selections */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-widest font-semibold">
                  Business Genre
                </label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-300 text-xs rounded-xl p-3 focus:outline-none focus:border-gold-400 transition"
                >
                  {businessCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Theme selection */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono text-neutral-400 uppercase tracking-widest font-semibold">
                  Aesthetic Mood Theme
                </label>
                <select
                  value={styleTheme}
                  onChange={(e) => setStyleTheme(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 text-neutral-300 text-xs rounded-xl p-3 focus:outline-none focus:border-gold-400 transition"
                >
                  {styleThemes.map((theme) => (
                    <option key={theme} value={theme}>
                      {theme}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-neutral-950 hover:bg-neutral-900 border border-gold-500/30 hover:border-gold-400 text-gold-300 text-xs uppercase tracking-widest font-mono font-bold rounded-xl flex items-center justify-center gap-2 transition duration-300 shadow-lg disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader className="w-4 h-4 text-gold-400 animate-spin" />
                  <span>Analyzing High-Street Layout...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-gold-400" />
                  <span>Formulate Landmark Identity</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* RIGHT PANEL: Glowing Results */}
        <div className="flex-1 rounded-2xl bg-neutral-950 border border-neutral-800 p-5 md:p-6 flex flex-col justify-center relative min-h-[300px]">
          {loading && (
            <div className="absolute inset-0 bg-neutral-950/80 rounded-2xl flex flex-col items-center justify-center p-6 space-y-4 z-10">
              <div className="relative">
                <div className="w-12 h-12 rounded-full border-t border-r border-gold-400 animate-spin" />
                <Landmark className="w-5 h-5 text-gold-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              </div>
              <div className="text-center">
                <p className="text-xs text-white font-mono uppercase tracking-widest">Generating Digital Blueprints</p>
                <p className="text-[10px] text-neutral-500 mt-1">Our brand strategist AI is mapping visual hierarchies for your shopfront...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="text-center p-6 space-y-3">
              <p className="text-red-400 text-sm font-semibold">{error}</p>
              <p className="text-[11px] text-neutral-500">Please verify your credentials or network and try again.</p>
            </div>
          )}

          {!result && !loading && !error && (
            <div className="text-center p-6 space-y-4">
              <Compass className="w-10 h-10 text-neutral-700 mx-auto" />
              <div>
                <p className="text-xs text-neutral-400 uppercase tracking-widest font-semibold">Your Strategy Output Will Appear Here</p>
                <p className="text-[11px] text-neutral-600 mt-1 max-w-xs mx-auto">
                  Submit the form to generate custom secondary text blueprints and fine craft recommendations directly tailored to physical manufacturing standards.
                </p>
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-5 animate-fade-in">
              <div className="flex justify-between items-center border-b border-neutral-900 pb-3">
                <h4 className="text-[11px] font-mono text-gold-300 uppercase tracking-widest font-bold">Recommended Branding Subtexts</h4>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-mono uppercase font-bold">100% Manufactured Fit</span>
              </div>

              {/* Slogans grid layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {result.slogans.map((slog, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-neutral-900/55 rounded-xl border border-neutral-800 hover:border-gold-500/20 hover:bg-neutral-900 transition flex items-start gap-2.5"
                    style={{ '--led-color': 'rgba(217, 119, 6, 0.4)' } as React.CSSProperties}
                  >
                    <Quote className="w-3.5 h-3.5 text-gold-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-white tracking-wide font-display italic">
                        {slog.text}
                      </p>
                      <p className="text-[10px] text-neutral-500 mt-1 leading-normal">
                        {slog.rationale}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Architecture & LED fabrication suggestions */}
              <div className="space-y-2 pt-3 border-t border-neutral-900">
                <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5 text-gold-400" />
                  <span>Physical Installation Guidelines & Fabrications</span>
                </span>
                <ul className="space-y-2">
                  {result.recommendations.map((rec, rIdx) => (
                    <li key={rIdx} className="text-xs text-neutral-300 flex items-start gap-2 leading-relaxed">
                      <span className="text-gold-400 font-mono mt-0.5 text-[10px]">0{rIdx + 1}.</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Instant WhatsApp bridge with selected advice */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/447479338787?text=Hi%20Everest%20Print,%20I'd%20like%20to%20discuss%20my%20landmark%20shopfrontend%20signage.%20My%20business%20name%20is%20"${businessName}".%20We%20generated%20the%20slogan%20"${result.slogans[0]?.text}"%20with%20your%20design%20engine!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 text-center text-[11px] rounded-lg flex items-center justify-center gap-1.5 transition uppercase tracking-widest font-mono"
                >
                  <span>Consult with Srush Karimi via WhatsApp</span>
                  <ArrowRight className="w-3 h-3 text-gold-400" />
                </a>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
