'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, HelpCircle, Eye, Sliders, Layers, Monitor, Rotate3d, Copy, Check } from 'lucide-react';

interface MaterialOption {
  id: string;
  name: string;
  colorClass: string;
  depthColor: string;
  textStyle: React.CSSProperties;
  description: string;
}

interface LedColorOption {
  id: string;
  name: string;
  colorCode: string; // hex or rgb for custom CSS shadow variables
  tailwindColor: string;
  description: string;
}

interface BackdropOption {
  id: string;
  name: string;
  bgClass: string;
  overlayClass: string;
  description: string;
}

export default function SignSimulator() {
  const [inputText, setInputText] = useState('KING BARBER');
  const [selectedMaterial, setSelectedMaterial] = useState('gold');
  const [selectedLed, setSelectedLed] = useState('warm-gold');
  const [selectedBackdrop, setSelectedBackdrop] = useState('charcoal-brick');
  const [lightingMode, setLightingMode] = useState<'halo' | 'face' | 'dual'>('halo');
  const [rotation, setRotation] = useState({ x: 12, y: -15 });
  const [isRotating, setIsRotating] = useState(false);
  const [glowIntensity, setGlowIntensity] = useState(75);
  const [letterSpacing, setLetterSpacing] = useState(15);
  const [copied, setCopied] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  // Material details
  const materials: MaterialOption[] = [
    {
      id: 'gold',
      name: 'Polished Gold',
      colorClass: 'from-amber-200 via-yellow-400 to-amber-600',
      depthColor: '#78350f',
      description: 'Mirror-polished metallic 24K gold finish. Pure prestige.',
      textStyle: {
        background: 'linear-gradient(135deg, #fef08a 0%, #eab308 40%, #ca8a04 80%, #854d0e 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      }
    },
    {
      id: 'chrome',
      name: 'Raw Chrome',
      colorClass: 'from-slate-100 via-neutral-300 to-slate-400',
      depthColor: '#334155',
      description: 'Sleek mirrored silver chrome. Perfect for modern, clean looks.',
      textStyle: {
        background: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 50%, #64748b 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      }
    },
    {
      id: 'bronze',
      name: 'Hand-Burnished Bronze',
      colorClass: 'from-orange-200 via-amber-700 to-amber-955',
      depthColor: '#451a03',
      description: 'Warm distressed bronze. Gives an elite, rustic barbershop charm.',
      textStyle: {
        background: 'linear-gradient(135deg, #fed7aa 0%, #b45309 60%, #451a03 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      }
    },
    {
      id: 'obsidian',
      name: 'Matte Obsidian',
      colorClass: 'from-neutral-700 via-neutral-800 to-neutral-900',
      depthColor: '#0a0a0a',
      description: 'Stealth matte black acrylic. Ultra high contrast with LED glow.',
      textStyle: {
        background: 'linear-gradient(135deg, #737373 0%, #262626 50%, #0a0a0a 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        color: 'transparent',
      }
    }
  ];

  // LED backlighting glow colors
  const ledColors: LedColorOption[] = [
    {
      id: 'warm-gold',
      name: 'Regal Warm Gold (3000K)',
      colorCode: 'rgba(234, 179, 8, 0.95)',
      tailwindColor: 'bg-yellow-500',
      description: 'Ultra luxurious, welcoming, and historic glow.'
    },
    {
      id: 'ice-white',
      name: 'Nordic Ice White (6000K)',
      colorCode: 'rgba(248, 250, 252, 0.98)',
      tailwindColor: 'bg-slate-100',
      description: 'Crisp, high-luminosity, piercing white light.'
    },
    {
      id: 'crimson',
      name: 'Electric Crimson',
      colorCode: 'rgba(239, 68, 68, 0.95)',
      tailwindColor: 'bg-red-500',
      description: 'Daring and energetic, guaranteed to capture eyes.'
    },
    {
      id: 'cobalt',
      name: 'Royal Cobalt Blue',
      colorCode: 'rgba(37, 99, 235, 0.95)',
      tailwindColor: 'bg-blue-600',
      description: 'Deep electric high-tech blue outline glow.'
    },
    {
      id: 'turquoise',
      name: 'Cyber Turquoise',
      colorCode: 'rgba(20, 184, 166, 0.95)',
      tailwindColor: 'bg-teal-500',
      description: 'Vibrant neon green-blue for retro-modern premium aesthetics.'
    }
  ];

  // Backdrop walls
  const backdrops: BackdropOption[] = [
    {
      id: 'charcoal-brick',
      name: 'Charcoal Brick Wall',
      bgClass: 'bg-neutral-900',
      overlayClass: 'opacity-85 mix-blend-multiply bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:16px_16px]',
      description: 'Trendy brick masonry, optimized for street-level shopfronts.'
    },
    {
      id: 'fluted-concrete',
      name: 'Raw Architectural Concrete',
      bgClass: 'bg-stone-800',
      overlayClass: 'opacity-40 mix-blend-overlay bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-stone-600 via-neutral-900 to-black',
      description: 'Fluted minimalist grey styling typical in high-end salons and malls.'
    },
    {
      id: 'black-oak',
      name: 'Obsidian Oak Slats',
      bgClass: 'bg-black',
      overlayClass: 'opacity-70 bg-[linear-gradient(to_right,#000_12px,transparent_12px,transparent_20px)] [background-size:24px_100%] border-l border-neutral-900',
      description: 'Contemporary wood cladding providing rich linear vertical shadows.'
    },
    {
      id: 'showroom-marble',
      name: 'Polished Noir Marble',
      bgClass: 'bg-neutral-950',
      overlayClass: 'opacity-5 bg-[radial-gradient(circle_at_top_left,#ffffff,transparent)] border-t border-neutral-900',
      description: 'Ultra luxury marble pattern with ambient mirror highlights.'
    }
  ];

  // Handle manual rotation via mouse move for tactile 3D control
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Calculate cursor position percentage relative to center
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Convert to target degrees (limit max rotation to keep text readable)
    const targetY = (x / (rect.width / 2)) * 30; // pitch
    const targetX = -(y / (rect.height / 2)) * 25; // yaw
    
    setRotation({ x: targetX, y: targetY });
  };

  const handleMouseLeave = () => {
    // Smooth reset back to a nice aesthetic angle
    setRotation({ x: 12, y: -15 });
  };

  const activeMaterial = materials.find(m => m.id === selectedMaterial) || materials[0];
  const activeLed = ledColors.find(l => l.id === selectedLed) || ledColors[0];
  const activeBackdrop = backdrops.find(b => b.id === selectedBackdrop) || backdrops[0];

  // Helper code to create custom illuminated shadows based on config
  const getSimulatedShadows = () => {
    const intensity = glowIntensity / 100;
    const color = activeLed.colorCode;

    if (lightingMode === 'halo') {
      // Diffused light behind
      return {
        filter: `drop-shadow(0 0 ${4 * intensity}px ${color}) drop-shadow(0 0 ${16 * intensity}px ${color}) drop-shadow(0 0 ${40 * intensity}px ${activeLed.colorCode.replace('0.95', '0.4').replace('0.98', '0.4')})`,
      };
    } else if (lightingMode === 'face') {
      // Vibrant forward illumination
      return {
        textShadow: `0 0 ${2 * intensity}px #ffffff, 0 0 ${10 * intensity}px ${color}, 0 0 ${25 * intensity}px ${color}`,
      };
    } else {
      // Dual glow profile
      return {
        textShadow: `0 0 ${3 * intensity}px #ffffff, 0 0 ${8 * intensity}px ${color}`,
        filter: `drop-shadow(0 0 ${8 * intensity}px ${color}) drop-shadow(0 0 ${24 * intensity}px ${color})`,
      };
    }
  };

  // Generate 3D extrusion layer effect
  const render3DExtrudedText = () => {
    const depthColor = activeMaterial.depthColor;
    const items = [];
    const depthSteps = 10; // Number of offsets to simulate high-end physical depth

    // Create the depth layers
    for (let i = depthSteps; i > 0; i--) {
      // Calculate realistic parallax step offsets
      const offset = i * 0.9;
      items.push(
        <span
          key={`depth-${i}`}
          className="absolute select-none transition-all duration-300 font-display font-extrabold uppercase whitespace-nowrap"
          style={{
            color: depthColor,
            WebkitTextStroke: `1px ${depthColor}`,
            opacity: 1 - i * 0.06,
            left: '50%',
            top: '50%',
            transformOrigin: 'center center',
            transform: `translate(-50%, -50%) translateZ(${-offset}px)`,
            letterSpacing: `${letterSpacing}px`,
            fontSize: 'calc(2.5rem + 2.5vw)',
            textShadow: `1px 1px 0px ${depthColor}, ${offset}px ${offset}px ${offset * 1.5}px rgba(0,0,0,0.85)`,
          }}
        >
          {inputText}
        </span>
      );
    }

    // Return all stacked together with primary top face layer
    return (
      <div className="relative w-full h-48 flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
        {/* Render stacked deep extrusion blocks */}
        {items}

        {/* LED Backlight Halo Diffuser Plate */}
        {(lightingMode === 'halo' || lightingMode === 'dual') && (
          <span
            className="absolute select-none pointer-events-none font-display font-bold uppercase transition-all duration-1000"
            style={{
              left: '50%',
              top: '50%',
              transform: `translate(-50%, -50%) translateZ(${-11}px)`,
              letterSpacing: `${letterSpacing}px`,
              fontSize: 'calc(2.52rem + 2.5vw)',
              color: activeLed.colorCode,
              opacity: (glowIntensity / 100) * 0.85,
              filter: `blur(20px) saturate(2)`,
            }}
          >
            {inputText}
          </span>
        )}

        {/* Separated Glow Shadow Layer (Prevents Safari backgroundClip text-shadow/filter bugs) */}
        <span
          className="absolute font-display font-extrabold uppercase transition-all duration-300 text-center select-none pointer-events-none whitespace-nowrap"
          style={{
            ...getSimulatedShadows(),
            left: '50%',
            top: '50%',
            transform: `translate(-50%, -50%) translateZ(0.1px)`,
            letterSpacing: `${letterSpacing}px`,
            fontSize: 'calc(2.5rem + 2.5vw)',
            lineHeight: 1.2,
            color: activeLed.colorCode,
            opacity: 0.15, // Extremely subtle glow footprint layer
          }}
        >
          {inputText}
        </span>

        {/* Crisp Top Premium Gloss Face Layer (Pure SVG to circumvent Safari 3D background-clip bugs) */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{
            transform: `translate3d(0, 0, 0.2px)`,
          }}
        >
          <svg className="w-full h-full" style={{ overflow: 'visible' }}>
            <defs>
              <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="40%" stopColor="#eab308" />
                <stop offset="80%" stopColor="#ca8a04" />
                <stop offset="100%" stopColor="#854d0e" />
              </linearGradient>
              <linearGradient id="chrome-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="50%" stopColor="#cbd5e1" />
                <stop offset="100%" stopColor="#64748b" />
              </linearGradient>
              <linearGradient id="bronze-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fed7aa" />
                <stop offset="60%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#451a03" />
              </linearGradient>
              <linearGradient id="obsidian-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#737373" />
                <stop offset="50%" stopColor="#262626" />
                <stop offset="100%" stopColor="#0a0a0a" />
              </linearGradient>
            </defs>
            <text
              x="50%"
              y="50%"
              dominantBaseline="central"
              textAnchor="middle"
              fill={`url(#${activeMaterial.id}-grad)`}
              className="font-display font-extrabold uppercase"
              style={{
                fontSize: 'calc(2.5rem + 2.5vw)',
                letterSpacing: `${letterSpacing}px`,
                transform: `translateX(${letterSpacing / 2}px)`,
              }}
            >
              {inputText}
            </text>
          </svg>
        </div>
      </div>
    );
  };

  const handleCopyConfig = () => {
    const configStr = `Everest Sign Blueprint: Text: "${inputText}", Material: "${activeMaterial.name}", Glow: "${activeLed.name}", Mode: "${lightingMode === 'halo' ? 'Diffused Halo' : lightingMode === 'face' ? 'Front-Lit Glow' : 'Double Illuminated'}"`;
    navigator.clipboard.writeText(configStr);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="sign-simulator-section" className="bg-neutral-900/40 rounded-3xl border border-neutral-800 p-6 md:p-8 backdrop-blur-md overflow-hidden shadow-2xl relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full filter blur-[100px] pointer-events-none -mr-48 -mt-48" />
      
      <div className="flex flex-col lg:flex-row gap-8 items-stretch relative">
        
        {/* LEFT: Live Interactive Preview Stage */}
        <div className="flex-1 flex flex-col justify-between rounded-2xl border border-neutral-800 overflow-hidden relative min-h-[380px] md:min-h-[460px] bg-neutral-950 transition-all duration-300">
          
          {/* Simulation Header */}
          <div className="p-4 bg-neutral-950/80 border-b border-neutral-900 backdrop-blur-md flex justify-between items-center z-10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs uppercase font-mono tracking-widest text-neutral-400">Everest Active 3D Engine V4</span>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={handleCopyConfig}
                title="Copy Configuration Blueprint"
                className="p-1 px-3 bg-neutral-900 hover:bg-neutral-800 text-gold-300 rounded-md border border-neutral-800 hover:border-gold-400/40 transition text-xs flex items-center gap-1.5"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Blueprint Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Design Specs</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Core Interactive Backdrop Stage Wall (3D Container) */}
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={`flex-1 flex items-center justify-center p-6 relative cursor-pointer overflow-hidden transition-all duration-500 ${activeBackdrop.bgClass}`}
            style={{ 
              perspective: '1200px',
            }}
          >
            {/* Texture Matrix overlay */}
            <div className={`absolute inset-0 pointer-events-none ${activeBackdrop.overlayClass}`} />

            {/* Simulated Sign Glow Reflection Ambient lighting onto the wall backdrop */}
            <div 
              className="absolute pointer-events-none w-[60%] h-[40%] rounded-full opacity-60 filter blur-[60px] transition-all duration-1000"
              style={{
                backgroundColor: activeLed.colorCode,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />

            {/* Outer Sign Frame with customizable 3D Pitch and Yaw Tilt */}
            <div
              className="w-full transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {render3DExtrudedText()}
            </div>

            {/* Instruction Banner overlay */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none flex items-center gap-2 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-neutral-800">
              <Rotate3d className="w-3.5 h-3.5 text-gold-400 animate-spin-slow" />
              <span className="text-[10px] uppercase tracking-wider font-mono text-neutral-400">Hover & drag cursor over sign to tilt in 3D</span>
            </div>
          </div>

          {/* Live Specification Stats footer */}
          <div className="grid grid-cols-4 border-t border-neutral-900 bg-neutral-950 px-4 py-3 text-[10px] md:text-xs font-mono text-neutral-400 divide-x divide-neutral-900">
            <div className="text-center pb-0.5">
              <span className="block text-[8px] text-neutral-500 uppercase">Material Face</span>
              <span className="text-gold-200 mt-0.5 block font-semibold">{activeMaterial.name}</span>
            </div>
            <div className="text-center pb-0.5">
              <span className="block text-[8px] text-neutral-500 uppercase">Lighting</span>
              <span className="text-sky-300 mt-0.5 block font-semibold">
                {lightingMode === 'halo' ? 'Halo Backlit' : lightingMode === 'face' ? 'Front Illuminated' : 'Dual Glowing'}
              </span>
            </div>
            <div className="text-center pb-0.5">
              <span className="block text-[8px] text-neutral-500 uppercase">LED Accent</span>
              <span className="text-amber-400 mt-0.5 block font-semibold">{activeLed.name.split(' (')[0]}</span>
            </div>
            <div className="text-center pb-0.5">
              <span className="block text-[8px] text-neutral-500 uppercase">Est. Stature</span>
              <span className="text-emerald-400 mt-0.5 block font-semibold font-bold">Premium Luxury</span>
            </div>
          </div>

        </div>

        {/* RIGHT: Active Controls Dashboard */}
        <div className="w-full lg:w-[350px] flex flex-col justify-between bg-neutral-950/20 rounded-2xl p-4 md:p-6 border border-neutral-800/60">
          <div className="space-y-5">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-gold-200 uppercase tracking-widest font-display mb-1.5">
                <Sliders className="w-4 h-4 text-gold-400" />
                <span>Sign customizer</span>
              </div>
              <p className="text-[11px] text-neutral-400">Configure your physical shopfront signage in real time and see how it transforms the store environment.</p>
            </div>

            {/* Input Character text box */}
            <div className="space-y-1.5">
              <label className="block text-[11px] font-mono uppercase text-neutral-400 font-semibold tracking-wider">Business Name / Text</label>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value.toUpperCase().slice(0, 18))}
                className="w-full px-3 py-2 text-sm bg-neutral-900 border border-neutral-800 rounded-lg text-white focus:outline-none focus:border-gold-400 font-display tracking-widest uppercase transition"
                placeholder="ENTER BUSINESS NAME"
              />
              <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                <span>Maximum 18 characters</span>
                <span>{inputText.length}/18 letters</span>
              </div>
            </div>

            {/* Material selector */}
            <div className="space-y-2">
              <label className="block text-[11px] font-mono uppercase text-neutral-400 font-semibold tracking-wider flex items-center gap-1">
                <Layers className="w-3 h-3 text-gold-400" />
                <span>3D Letter Material</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {materials.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMaterial(m.id)}
                    className={`p-2 rounded-lg border text-left transition relative ${
                      selectedMaterial === m.id
                        ? 'border-gold-400 bg-gold-400/10 text-white'
                        : 'border-neutral-800/80 bg-neutral-900/60 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${m.colorClass} shadow-md border border-black/40`} />
                      <span className="text-[11px] font-semibold">{m.name.split(' ')[1] || m.name}</span>
                    </div>
                  </button>
                ))}
              </div>
              <p className="text-[9px] text-neutral-500 leading-tight italic">{activeMaterial.description}</p>
            </div>

            {/* LED Luminary Light Selection */}
            <div className="space-y-2">
              <label className="block text-[11px] font-mono uppercase text-neutral-400 font-semibold tracking-wider">LED Accent Glow</label>
              <div className="flex flex-wrap gap-1.5">
                {ledColors.map((l) => (
                  <button
                    key={l.id}
                    onClick={() => setSelectedLed(l.id)}
                    title={l.description}
                    className={`p-1.5 px-2.5 rounded-full border text-xs flex items-center gap-1.5 transition ${
                      selectedLed === l.id
                        ? 'border-gold-400 bg-gold-400/5 text-gold-100 ring-1 ring-gold-400/30'
                        : 'border-neutral-800 bg-neutral-900/30 text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${l.tailwindColor} ring-2 ring-black/40`} />
                    <span className="text-[10px]">{l.name.split(' (')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Lighting Mode toggle design options */}
            <div className="space-y-2">
              <label className="block text-[11px] font-mono uppercase text-neutral-400 font-semibold tracking-wider">Lighting Profile</label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['halo', 'face', 'dual'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setLightingMode(mode)}
                    className={`p-1.5 px-2 rounded-lg border text-center text-[10px] font-medium uppercase tracking-wider transition ${
                      lightingMode === mode
                        ? 'border-gold-400 bg-gold-400/5 text-gold-100'
                        : 'border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    {mode === 'halo' ? 'Halo Halo' : mode === 'face' ? 'Front-Lit' : 'Double Lit'}
                  </button>
                ))}
              </div>
            </div>

            {/* Wall Background selector */}
            <div className="space-y-2">
              <label className="block text-[11px] font-mono uppercase text-neutral-400 font-semibold tracking-wider flex items-center gap-1">
                <Monitor className="w-3 h-3 text-gold-400" />
                <span>Shopfront Wall Surface</span>
              </label>
              <select
                value={selectedBackdrop}
                onChange={(e) => setSelectedBackdrop(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs rounded-lg p-2 focus:outline-none focus:border-gold-400 transition"
              >
                {backdrops.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Letter spacing and illumination adjustment sliders */}
            <div className="space-y-3.5 pt-1.5 border-t border-neutral-900">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                  <span>LED Glow Power</span>
                  <span className="text-gold-300">{glowIntensity}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="120"
                  value={glowIntensity}
                  onChange={(e) => setGlowIntensity(parseInt(e.target.value))}
                  className="w-full h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer accent-gold-400"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                  <span>Letter Expansion</span>
                  <span className="text-gold-300">{letterSpacing}px</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="40"
                  value={letterSpacing}
                  onChange={(e) => setLetterSpacing(parseInt(e.target.value))}
                  className="w-full h-1 bg-neutral-850 rounded-lg appearance-none cursor-pointer accent-gold-400"
                />
              </div>
            </div>
          </div>

          {/* Quick Consultation CTA */}
          <div className="mt-5 pt-3 border-t border-neutral-900">
            <a
              href={`https://wa.me/447479338787?text=Hi%20Everest%20Print,%20I%20just%20designed%20a%20shop%20sign%20on%20your%20interactive%20builder:%20Text:%20"${inputText}",%20Material:%20"${activeMaterial.name}",%20LED:%20"${activeLed.name}".%20I%20would%20love%2520a%2520quote!`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-stone-950 font-bold text-center text-xs rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-lg hover:shadow-yellow-500/10 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instantly Request Blueprint Quote</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
