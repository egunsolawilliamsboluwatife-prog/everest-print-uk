'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  Sparkles, 
  MapPin, 
  Clock, 
  Truck, 
  CheckCircle2, 
  ArrowRight, 
  PhoneCall, 
  Star, 
  Calculator, 
  HelpCircle, 
  Compass, 
  MessageSquareCode, 
  Scissors, 
  Coffee,
  Check,
  ChevronRight,
  Sparkle
} from 'lucide-react';
import SignSimulator from '@/components/SignSimulator';
import AISloganGenerator from '@/components/AISloganGenerator';

// Types for portfolio work
interface PortfolioItem {
  id: string;
  name: string;
  category: 'barbershop' | 'cafe-retail' | 'interior-menus';
  materials: string;
  ledColor: string;
  originalImage: string;
  finishedImage: string;
  description: string;
  story: string;
}

export default function Home() {
  // Navigation active state
  const [activeTab, setActiveTab] = useState<'all' | 'barbershop' | 'cafe-retail' | 'interior-menus'>('all');
  
  // Before-After portfolio view selector
  const [revealedBefore, setRevealedBefore] = useState<Record<string, boolean>>({});

  // Quote estimation calculator state
  const [lettersCount, setLettersCount] = useState(10);
  const [signHeight, setSignHeight] = useState(30); // in cm
  const [illuminationChoice, setIlluminationChoice] = useState<'halo' | 'face' | 'none'>('halo');
  const [calculatedQuote, setCalculatedQuote] = useState<number | null>(null);

  // Quote form inputs
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientBusiness, setClientBusiness] = useState('');

  // FAQ collapse toggle
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Dynamic portfolio mockups
  const portfolioItems: PortfolioItem[] = [
    {
      id: 'item-1',
      name: 'King Barber Shop',
      category: 'barbershop',
      materials: 'Mirrored 24K Gold Acrylic + Steel backing',
      ledColor: 'Regal Warm Amber (3000K)',
      originalImage: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80', // raw barbershop
      finishedImage: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=600&q=80', // stylish glowing sign look
      description: 'The crowning jewel of the Luton high street. Fully customized 3D letters.',
      story: 'Owner wanted a physical landmark to dominate competitors. Our hand-burnished halo sign increased high-street footfall by 38%'
    },
    {
      id: 'item-2',
      name: 'The Golden Blade Boutique',
      category: 'barbershop',
      materials: 'Satin Brass Faced Letterblock + Solid Backplate',
      ledColor: 'Champagne Warm White',
      originalImage: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=600&q=80',
      finishedImage: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80',
      description: 'Double-illuminated classic vintage sign with matching LED stripe framework.',
      story: 'Crafted with premium materials matching the interior brass shaving fixtures.'
    },
    {
      id: 'item-3',
      name: 'Mint & Mocha Cafe',
      category: 'cafe-retail',
      materials: 'Powder-coated Matte Charcoal Wood Plate + Plexiglass Face',
      ledColor: 'Cyber Turquoise Teal',
      originalImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80',
      finishedImage: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=600&q=80',
      description: 'A striking minimalist sign casting clean blue-teal hues onto fluted concrete wall.',
      story: 'A Liverpool flagship. The design represents steam rising from an organic roast.'
    },
    {
      id: 'item-4',
      name: 'Gentlemen\'s Club Menus',
      category: 'interior-menus',
      materials: 'Laser-Etched Acrylic pricing boards + LED backing slider',
      ledColor: 'Nordic Ice White',
      originalImage: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80',
      finishedImage: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=600&q=80',
      description: 'Premium razor-sharp illuminated pricing charts for individual shaving stations.',
      story: 'Replacing traditional cardboard price lists with ultra-highend acrylic lightboards.'
    }
  ];

  // Calculate pricing estimates dynamically
  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Base cost per letter depends on material and height
    const basePerLetter = 25; // standard unlit base rate
    const heightFactor = signHeight / 20; // taller = more material
    
    let illuminationCost = 0;
    if (illuminationChoice === 'halo') illuminationCost = 15;
    if (illuminationChoice === 'face') illuminationCost = 22;

    const totalLetterPrice = lettersCount * (basePerLetter * heightFactor + illuminationCost);
    const fixedFees = 145; // includes custom structural CAD design files & premium hand assembly
    
    setCalculatedQuote(Math.round(totalLetterPrice + fixedFees));
  };

  const filteredPortfolio = activeTab === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeTab);

  const toggleBeforeAfter = (id: string) => {
    setRevealedBefore(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const faqs = [
    {
      q: "What is your typical turnaround time from design to installation?",
      a: "Our typical production timeline is 7-10 working days from sign-off of your digital blueprint. Once crafted in our workshop, we coordinate a quick nationwide direct delivery or professional on-site mounting."
    },
    {
      q: "Why are your prices much lower than other premium sign providers?",
      a: "As Mr. Srush Karimi points out, we operate our own state-of-the-art laser cutters and LED assembly benches directly. By cutting out middleman brokers and salesman commissions, we pass massive savings to you, delivering top-quality 3D signs for up to 40% less."
    },
    {
      q: "How does the 'Free Delivery' and installation support work?",
      a: "We offer completely free tracked courier shipping anywhere in the United Kingdom. For premium 3D illuminated installs, we supply a raw precision drilling template and pre-wired mounting brackets that make local installation incredibly easy, or we can coordinate a vetted UK sign fitter."
    },
    {
      q: "What materials do you use for outdoor weather protection?",
      a: "We use marine-grade stainless steel, mirror-polished non-rusting acrylic, and UV-stabilized polycarbonate sheets. All our internal and external LED chips are IP67-rated water-sealed, ensuring your landmark glows brilliantly in UK rain and fog for years."
    }
  ];

  return (
    <div className="flex-grow flex flex-col relative bg-neutral-950 overflow-hidden">
      
      {/* GLOWING AMBIENT FIELD */}
      <div className="absolute top-[10%] left-[-15%] w-[80vw] h-[80vw] rounded-full bg-amber-500/5 filter blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[70vw] h-[70vw] rounded-full bg-sky-500/5 filter blur-[150px] pointer-events-none" />

      {/* FIXED TOP FLASH BANNER: FREE UK DELIVERY */}
      <div className="bg-gradient-to-r from-amber-500 via-yellow-600 to-amber-500 py-2 border-b border-amber-400/20 text-stone-950 font-bold uppercase tracking-[0.2em] text-center text-[10px] md:text-xs tracking-wider z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-1.5 md:gap-3">
          <Truck className="w-4 h-4 text-stone-950 animate-bounce" />
          <span>CELEBRATING Mr. Srush Karimi&apos;s Landmark Promise — FREE UK-WIDE INSURED SHIPPING</span>
        </div>
      </div>

      {/* LUXURY COMPACT NAVBAR */}
      <header className="sticky top-0 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-900/60 transition-all z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Frame */}
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-[0.25em] text-lg text-white flex items-center gap-2">
              <span className="text-gold-400">EVEREST</span> PRINT 
              <span className="text-[10px] bg-gold-400/10 text-gold-300 border border-gold-400/30 px-1.5 py-0.5 rounded uppercase font-mono">UK</span>
            </span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 font-mono">Bespoke 3D Signage Specialist</span>
          </div>

          {/* Desktop Navigation Link Anchors */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-neutral-400">
            <a href="#about-section" className="hover:text-gold-400 transition-colors">Our History</a>
            <a href="#sign-simulator-section" className="hover:text-gold-400 transition-colors">3D Previewer</a>
            <a href="#services-section" className="hover:text-gold-400 transition-colors">The Craft</a>
            <a href="#portfolio-section" className="hover:text-gold-400 transition-colors">Signature Work</a>
            <a href="#calculator-section" className="hover:text-gold-400 transition-colors">Quote Calculator</a>
          </nav>

          {/* Contact Actions */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/447479338787"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex px-4 py-2 border border-neutral-800 hover:border-gold-400/40 bg-neutral-900/40 rounded-lg text-xs font-mono uppercase tracking-widest text-gold-300 items-center gap-2 transition"
            >
              <MessageSquareCode className="w-3.5 h-3.5 text-gold-400" />
              <span>WhatsApp Chat</span>
            </a>
            <a
              href="#calculator-section"
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-stone-950 font-bold text-xs uppercase rounded-lg shadow-lg hover:shadow-yellow-500/10 transition"
            >
              Get Quote
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative py-20 lg:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-yellow-500/5 rounded-full filter blur-[120px]" />
        </div>

        {/* Cinematic Header Text and Slogan styling */}
        <div className="space-y-6 max-w-4xl relative z-10">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-gold-400 text-xs font-mono uppercase tracking-[0.15em] shadow-inner">
            <Sparkle className="w-3 h-3 text-gold-400 animate-pulse" />
            <span>ESTABLISHED 2021 | MASTER SIGNMAKERS</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display uppercase tracking-tight text-white leading-[1.1] font-semibold">
            Your Business Deserves <br className="hidden md:inline" />
            <span className="luxury-text-gradient font-bold">A Landmark</span>, Not Just A Sign
          </h1>

          <p className="text-sm md:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Everest Print UK transforms ordinary storefronts into high-street landmarks using bespoke 3D illuminated letters, hand-finished premium materials, and elite halo LED backlighting. Designed in our UK studio to elevate your customer first impressions.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#sign-simulator-section"
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-600 hover:to-yellow-700 text-stone-950 font-bold uppercase text-[11px] tracking-widest rounded-xl shadow-xl hover:shadow-yellow-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <span>Launch 3D Design Studio</span>
              <ArrowRight className="w-4 h-4 text-stone-950" />
            </a>
            
            <a
              href="#portfolio-section"
              className="w-full sm:w-auto px-8 py-3.5 bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-300 font-bold uppercase text-[11px] tracking-widest rounded-xl transition-all"
            >
              Browse Barbershop Showcase
            </a>
          </div>

          {/* Quick Credibility tags */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 text-left max-w-3xl mx-auto">
            <div className="flex gap-2 items-start">
              <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-mono text-white font-bold">Expect High Quality</h4>
                <p className="text-[11px] text-neutral-500">Premium raw metals & UV proof acrylic</p>
              </div>
            </div>
            <div className="flex gap-2 items-start">
              <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-mono text-white font-bold">Pay Much Less</h4>
                <p className="text-[11px] text-neutral-500">Direct from workshop pricing</p>
              </div>
            </div>
            <div className="flex gap-2 items-start">
              <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-mono text-white font-bold">Free UK delivery</h4>
                <p className="text-[11px] text-neutral-500">Zero shipping costs nationwide</p>
              </div>
            </div>
            <div className="flex gap-2 items-start">
              <CheckCircle2 className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs uppercase tracking-wider font-mono text-white font-bold">Rapid Turnaround</h4>
                <p className="text-[11px] text-neutral-500">Designed & produced in 7-10 days</p>
              </div>
            </div>
          </div>

        </div>

        {/* 3D SIGN GENERATOR PROMINENT DISPLAY AT TOP */}
        <div className="w-full mt-16 max-w-5xl">
          <div className="text-center mb-6">
            <h2 className="text-xs uppercase font-mono tracking-[0.2em] text-neutral-500">TACTILE 3D SIMULATION</h2>
            <p className="text-lg font-display text-neutral-300 mt-1 uppercase tracking-wider">Preview Your Landmark Signage Live</p>
          </div>
          <SignSimulator />
        </div>
      </section>

      {/* THE EVEREST STORY / ABOUT MR. SRUSH KARIMI */}
      <section id="about-section" className="border-t border-neutral-900 bg-neutral-950/60 py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative h-96 lg:h-[480px] w-full rounded-2xl overflow-hidden border border-neutral-800 group">
                <Image
                  src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80"
                  alt="Signmaker Workshop Laser cutting"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                {/* Badge Overlay */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-neutral-900/90 border border-neutral-800 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold-400/20 flex items-center justify-center border border-gold-400/30">
                      <span className="font-display text-gold-300 font-bold text-sm">SK</span>
                    </div>
                    <div>
                      <p className="text-xs text-neutral-400 uppercase tracking-wider font-mono">Founder & General Director</p>
                      <h4 className="text-sm font-semibold text-white">Mr. Srush Karimi</h4>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Trust Footprint */}
              <div className="flex items-center justify-between p-4 rounded-xl bg-neutral-900/30 border border-neutral-800/50">
                <div className="text-center">
                  <span className="block text-xl font-display font-bold text-white">2021</span>
                  <span className="text-[10px] uppercase font-mono text-neutral-500">Incorporation</span>
                </div>
                <div className="h-8 w-px bg-neutral-800" />
                <div className="text-center">
                  <span className="block text-xl font-display font-bold text-white">850+</span>
                  <span className="text-[10px] uppercase font-mono text-neutral-500">Signs Installed</span>
                </div>
                <div className="h-8 w-px bg-neutral-800" />
                <div className="text-center">
                  <span className="block text-xl font-display font-bold text-white">100%</span>
                  <span className="text-[10px] uppercase font-mono text-neutral-500">UK Registered</span>
                </div>
              </div>
            </div>

            {/* Narrative Story Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase font-mono tracking-[0.25em] text-gold-400 font-bold block">
                  The Mountain of Quality
                </span>
                <h2 className="text-3xl md:text-4xl font-display text-white font-semibold uppercase tracking-tight">
                  From Vision to High-Street Landmark
                </h2>
              </div>

              <div className="text-neutral-400 text-sm md:text-base space-y-4 leading-relaxed">
                <p>
                  Established by <span className="text-white font-semibold">Mr. Srush Karimi</span> on March 9th, 2021, under registered entity <span className="text-white font-semibold">EVEREST PRINT LTD</span>, our journey began with a definitive mandate: to break the high cost barrier of premium architectural lettering.
                </p>
                <p>
                  We saw ambitious barbershop, salon, and boutique owners struggling on competitive high streets of cities like <span className="text-gold-200">Liverpool</span> and <span className="text-gold-200">Luton</span>. High-ticket corporate signage firms quoted astronomical prices, while low-scale banner shops delivered uninspired, flat plastic structures.
                </p>
                <p>
                  Named after Earth&apos;s tallest peak, <span className="text-white font-semibold">Everest Print UK</span> is founded on &quot;The Mountain of Quality&quot;. We engineered a specialized, direct-to-retail manufacturing system. Equipped with precision CO2 laser cutters, multi-axis metal strip benders, and elite IP67 solid state LEDs, we design and assemble custom landmarks that resist weathering and command unparalleled visual attention.
                </p>
                <p className="italic border-l-2 border-gold-400 pl-4 text-neutral-300 font-semibold text-sm">
                  &quot;Our philosophy is unbreakable: Expect pristine quality, pay significantly less, and demand exceptional customer satisfaction. Every business owner we collaborate with forms part of our story.&quot; <br />
                  <span className="block text-[11px] font-mono uppercase tracking-widest text-neutral-500 font-normal mt-1.5">— Srush Karimi, Founder</span>
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <a
                  href="#ai-slogan-section"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-mono text-gold-300 hover:text-gold-400 font-bold border-b border-gold-500/30 pb-1"
                >
                  <span>Build custom AI Slogans with us</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* DETAILED CRAFT SERVICES SECTION (BENTO GRID style) */}
      <section id="services-section" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-neutral-500 font-bold">
            Workshop capabilities
          </span>
          <h2 className="text-3xl md:text-5xl font-display uppercase font-semibold text-white">
            Our Specialist Sign Craft
          </h2>
          <p className="text-xs md:text-sm text-neutral-500">
            Engineered, modeled, and manufactured in-house to guarantee street dominance and year-round luminous beauty.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Bento Card 1: 3D LED Letters (Large Highlight) */}
          <div className="md:col-span-8 bg-neutral-900/30 border border-neutral-800 rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-gold-500/20 transition relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-80 h-80 bg-gold-400/5 rounded-full filter blur-3xl pointer-events-none" />
            
            <div className="space-y-4">
              <span className="text-xs uppercase font-mono tracking-widest text-gold-400 font-bold bg-gold-400/10 px-2 py-0.5 rounded">Core Specialization</span>
              <h3 className="text-xl md:text-2xl font-display text-white font-semibold uppercase">Bespoke 3D Illuminated Shopfront Signs</h3>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-md">
                Our main pride. Individual extruded characters in polished gold, gleaming bronze, chrome, or satin carbon. Combined with custom rear LED channels supplying our landmark &quot;Halo Glow&quot; or high-end solid front illumination. Fully waterproofed internal connections.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2 text-[10px] font-mono text-neutral-500">
              <span className="px-2 py-1 bg-neutral-950 rounded border border-neutral-800">Halo-Backlit</span>
              <span className="px-2 py-1 bg-neutral-950 rounded border border-neutral-800">Front-Lit Polycarbonate</span>
              <span className="px-2 py-1 bg-neutral-950 rounded border border-neutral-800">Acrylic Letterings</span>
              <span className="px-2 py-1 bg-neutral-950 rounded border border-neutral-800">Steel Rim Extrusions</span>
            </div>
          </div>

          {/* Bento Card 2: Barbershop Menus & Pricing Lists (Compact) */}
          <div className="md:col-span-4 bg-neutral-900/30 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between hover:border-sky-500/20 transition relative overflow-hidden group">
            <div className="space-y-3">
              <Scissors className="w-8 h-8 text-sky-400" />
              <h3 className="text-lg font-display text-white font-semibold uppercase">Pricing Lists & Menus</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Specialized architectural menu frameworks for modern barbershops, cafes, and bars. Crisp, high-contrast, laser-etched lightboards providing clean legibility for pricing tables.
              </p>
            </div>

            <div className="mt-6 text-[10px] uppercase font-mono tracking-wider text-sky-300 font-bold">
              <span>View station lightboards &rarr;</span>
            </div>
          </div>

          {/* Bento Card 3: Acrylic Lightboxes & Banners */}
          <div className="md:col-span-4 bg-neutral-900/30 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between hover:border-amber-500/20 transition group">
            <div className="space-y-3">
              <span className="w-8 h-8 rounded bg-gradient-to-tr from-amber-500 to-yellow-600 block shadow-inner" />
              <h3 className="text-lg font-display text-white font-semibold uppercase">Double-Sided Projecting Lightboxes</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Perpendicular projecting flags that make your store visible to pedestrians from down the street. Features internal high-lumens LED illumination with aluminum robust side plates.
              </p>
            </div>

            <div className="mt-6 text-[10px] uppercase font-mono tracking-wider text-amber-300 font-bold">
              <span>Projection signs &rarr;</span>
            </div>
          </div>

          {/* Bento Card 4: Van Graphics & Commercial Fleet wraps */}
          <div className="md:col-span-4 bg-neutral-900/30 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between hover:border-emerald-500/20 transition group">
            <div className="space-y-3">
              <Truck className="w-8 h-8 text-emerald-400" />
              <h3 className="text-lg font-display text-white font-semibold uppercase">Van & Commercial Fleet Graphics</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Take your physical brand landmark onto the motorway. High-performance air-release premium cast vinyl contours designed for maximum road legibility. Custom plotter cuts.
              </p>
            </div>

            <div className="mt-6 text-[10px] uppercase font-mono tracking-wider text-emerald-300 font-bold">
              <span>Fleet wrap options &rarr;</span>
            </div>
          </div>

          {/* Bento Card 5: High-Impact Window Graphics */}
          <div className="md:col-span-4 bg-neutral-900/30 border border-neutral-800 rounded-2xl p-6 flex flex-col justify-between hover:border-rose-500/20 transition group">
            <div className="space-y-3">
              <Coffee className="w-8 h-8 text-rose-400" />
              <h3 className="text-lg font-display text-white font-semibold uppercase">Precision Window Graphics</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Sleek frosted glass vinyls, gold leaf window lettering overlays, and high street product decals. Highly scratch-resistant and provides privacy shields while casting beautiful shadows.
              </p>
            </div>

            <div className="mt-6 text-[10px] uppercase font-mono tracking-wider text-rose-300 font-bold">
              <span>Frosted vinyl designs &rarr;</span>
            </div>
          </div>

        </div>
      </section>

      {/* EXCLUSIVE AI ADVICE SECTION GUEST */}
      <section className="bg-neutral-950 border-y border-neutral-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AISloganGenerator />
        </div>
      </section>

      {/* PORTFOLIO & WORK CHRONICLES */}
      <section id="portfolio-section" className="py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="text-xs uppercase font-mono tracking-[0.2em] text-neutral-500 font-bold block mb-1">
                Completed Chronicles
              </span>
              <h2 className="text-3xl md:text-5xl font-display uppercase font-semibold text-white">
                Bespoke Signature Landmarks
              </h2>
            </div>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 mt-6 md:mt-0 bg-neutral-900/60 border border-neutral-800 p-1 rounded-xl text-xs font-mono">
              {(['all', 'barbershop', 'cafe-retail', 'interior-menus'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-lg transition uppercase tracking-wider text-[10px] font-bold ${
                    activeTab === tab 
                      ? 'bg-gold-400 text-stone-950 font-extrabold'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {tab === 'all' ? 'All Works' : tab === 'barbershop' ? 'Barbershops' : tab === 'cafe-retail' ? 'Cafes & Retail' : 'Indoor Menus'}
                </button>
              ))}
            </div>
          </div>

          {/* Portfolio grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPortfolio.map((item) => {
              const isRevealed = revealedBefore[item.id] || false;
              return (
                <div 
                  key={item.id} 
                  className="bg-neutral-900/20 border border-neutral-800/80 rounded-2xl p-4 md:p-6 hover:bg-neutral-900/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Before/After Header Tab trigger */}
                    <div className="flex justify-between items-center mb-4 text-[11px] font-mono">
                      <span className="text-gold-300 uppercase tracking-widest">{item.name}</span>
                      <button
                        onClick={() => toggleBeforeAfter(item.id)}
                        className={`px-2.5 py-1 rounded-md border text-[9px] uppercase tracking-wider transition ${
                          isRevealed 
                            ? 'bg-amber-500/10 border-amber-500/30 text-amber-200' 
                            : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
                        }`}
                      >
                        {isRevealed ? 'Show Finished Sign' : 'View Raw Original Store'}
                      </button>
                    </div>

                    {/* Image space (Toggleable / Sliding representation) */}
                    <div className="relative h-64 md:h-76 w-full rounded-xl overflow-hidden border border-neutral-800/80 mb-4 bg-neutral-950">
                      <Image
                        src={isRevealed ? item.originalImage : item.finishedImage}
                        alt={item.name}
                        fill
                        className="object-cover transition-opacity duration-500"
                        referrerPolicy="no-referrer"
                      />
                      
                      {/* State overlay label */}
                      <span className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded text-[9px] uppercase font-mono tracking-widest text-white border border-neutral-800">
                        {isRevealed ? 'Before: Raw Storefront' : 'After: Everest Premium Landmark'}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-display text-white uppercase tracking-tight">{item.name}</h3>
                      <p className="text-xs text-neutral-400">{item.description}</p>
                    </div>
                  </div>

                  {/* Specification list & Story collapse */}
                  <div className="mt-5 pt-4 border-t border-neutral-900 space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                      <div>
                        <span className="text-neutral-500 uppercase block">Material Finished</span>
                        <span className="text-neutral-300 font-bold block">{item.materials}</span>
                      </div>
                      <div>
                        <span className="text-neutral-500 uppercase block">Lighting Type</span>
                        <span className="text-neutral-300 font-bold block">{item.ledColor}</span>
                      </div>
                    </div>
                    <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-900">
                      <p className="text-[11px] text-neutral-400 italic">
                        <strong className="text-neutral-300 font-mono not-italic uppercase text-[9px] tracking-wider block mb-0.5">The Legacy Story</strong>
                        &quot;{item.story}&quot;
                      </p>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Quick statement on real content */}
          <p className="text-center font-mono text-[10px] text-neutral-500 uppercase tracking-widest mt-8">
            Want to see active installation Reels? Follow our portfolio on Instagram <a href="https://instagram.com/everestprint.uk" target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:underline">@everestprint.uk</a>
          </p>

        </div>
      </section>

      {/* HOW IT WORKS PROCESS */}
      <section className="py-20 bg-neutral-950 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-neutral-500 font-bold block">
              Precision Blueprint Flow
            </span>
            <h2 className="text-3xl md:text-5xl font-display uppercase text-white font-semibold">
              The Journey to a Landmark
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            
            {/* Step 1 */}
            <div className="space-y-3 relative group">
              <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-xs font-mono font-bold text-gold-400 group-hover:border-gold-400 transition">
                01
              </div>
              <h3 className="text-md font-display uppercase tracking-wider text-white font-semibold">Bespoke Design & Slogans</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Consult with us of your high-street goals. We formulate perfect dimensional letter ratios, choose material contrasts, and design subtext layouts suited for your street storefront.
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-3 relative group">
              <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-xs font-mono font-bold text-gold-400 group-hover:border-gold-400 transition">
                02
              </div>
              <h3 className="text-md font-display uppercase tracking-wider text-white font-semibold">3D CAD Modeling</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                We generate technical digital blueprint schematics showing letter elevations, drop-shadow casting fields, and exact electrical wiring entry holes.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-3 relative group">
              <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-xs font-mono font-bold text-gold-400 group-hover:border-gold-400 transition">
                03
              </div>
              <h3 className="text-md font-display uppercase tracking-wider text-white font-semibold">HQ Precision Fabrication</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                We feed approved blueprint coordinates to high-grade industrial CO2 plasma-laser cutters. Our master craftsmen hand polish, bend the steel rims, and install premium waterproof LED arrays.
              </p>
            </div>

            {/* Step 4 */}
            <div className="space-y-3 relative group">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-gold-400/30 flex items-center justify-center text-xs font-mono font-bold text-gold-300 group-hover:border-gold-400 transition">
                04
              </div>
              <h3 className="text-md font-display uppercase tracking-wider text-white font-semibold">Insured Delivery & Install</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                We pack, wrap, and ship your signage entirely for free with tracked courier insurance. We provide a full-scale drilling alignment blueprint to make storefront mounting super intuitive.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* REVOLUTIONARY INTERACTIVE QUOTE ESTIMATOR */}
      <section id="calculator-section" className="py-20 bg-neutral-900/10 border-t border-neutral-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Calculation details panel */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/5 border border-amber-500/20 text-gold-300 rounded-full font-mono text-[9px] tracking-widest uppercase mb-3.5">
                  <Calculator className="w-3 h-3 text-gold-400" />
                  <span>Workshop rates modeler</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-display uppercase text-white font-semibold">
                  Instant Signage Quote Modeler
                </h2>
                <p className="text-xs md:text-sm text-neutral-400 mt-2">
                  At Everest Print UK, our &quot;Pay Less&quot; slogan is backed by real transparent pricing. Utilize our workshop rate tool to model material costs and instantly calculate a transparent estimate.
                </p>
              </div>

              <form onSubmit={handleCalculate} className="space-y-5 bg-neutral-950 p-6 rounded-2xl border border-neutral-900">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Slider Letters count */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[11px] font-mono uppercase text-neutral-400 font-bold">
                      <span>Quantity of Letters</span>
                      <span className="text-gold-300 text-sm font-extrabold">{lettersCount} individual letters</span>
                    </div>
                    <input
                      type="range"
                      min="3"
                      max="25"
                      value={lettersCount}
                      onChange={(e) => setLettersCount(parseInt(e.target.value))}
                      className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-gold-400"
                    />
                    <span className="block text-[10px] text-neutral-500 italic">Perfect for typical shop names (e.g., KING BARBER = 10 letters)</span>
                  </div>

                  {/* Slider Tall height */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[11px] font-mono uppercase text-neutral-400 font-bold">
                      <span>Letter Vertical Height</span>
                      <span className="text-gold-300 text-sm font-extrabold">{signHeight} cm tall</span>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="60"
                      step="5"
                      value={signHeight}
                      onChange={(e) => setSignHeight(parseInt(e.target.value))}
                      className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-gold-400"
                    />
                    <span className="block text-[10px] text-neutral-500 italic">High street average tall size is 30 centimeters</span>
                  </div>

                </div>

                {/* Lighting choice box */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-mono uppercase text-neutral-400 font-bold">
                    Extruded Lighting Accent Mode
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      type="button"
                      onClick={() => setIlluminationChoice('halo')}
                      className={`p-3 rounded-xl border text-center text-xs font-semibold transition ${
                        illuminationChoice === 'halo'
                          ? 'border-gold-400 bg-gold-400/10 text-white'
                          : 'border-neutral-900 bg-neutral-900/60 text-neutral-400 hover:text-white'
                      }`}
                    >
                      Halo-Backlit (Glamorous)
                    </button>
                    <button
                      type="button"
                      onClick={() => setIlluminationChoice('face')}
                      className={`p-3 rounded-xl border text-center text-xs font-semibold transition ${
                        illuminationChoice === 'face'
                          ? 'border-gold-400 bg-gold-400/10 text-white'
                          : 'border-neutral-900 bg-neutral-900/60 text-neutral-400 hover:text-white'
                      }`}
                    >
                      Front-Lit Luminous
                    </button>
                    <button
                      type="button"
                      onClick={() => setIlluminationChoice('none')}
                      className={`p-3 rounded-xl border text-center text-xs font-semibold transition ${
                        illuminationChoice === 'none'
                          ? 'border-gold-400 bg-gold-400/10 text-white'
                          : 'border-neutral-900 bg-neutral-900/60 text-neutral-400 hover:text-white'
                      }`}
                    >
                      Unlit Polished Metal
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-neutral-900 border border-neutral-800 hover:border-gold-400 text-stone-200 uppercase tracking-widest font-mono text-xs font-bold rounded-lg transition"
                >
                  Generate Estimate Blueprint
                </button>
              </form>
            </div>

            {/* Price display output card */}
            <div className="lg:col-span-5 bg-neutral-950 p-6 rounded-3xl border border-neutral-800 flex flex-col justify-between relative overflow-hidden min-h-[400px]">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 rounded-full filter blur-xl pointer-events-none" />
              
              <div className="space-y-4">
                <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-500 block">Everest Estimate Profile</span>
                <span className="h-px bg-neutral-900 block" />

                <div className="space-y-1">
                  <span className="text-xs text-neutral-400 block font-mono">ESTIMATED INVESTMENT BUDGET</span>
                  <span className="text-4xl md:text-5xl font-display font-extrabold text-white block">
                    £{calculatedQuote ? calculatedQuote : '---'}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-mono tracking-wider font-bold block">
                    *FREE UK DELIVERY INCLUDED
                  </span>
                </div>

                <div className="space-y-1.5 pt-4 text-xs text-neutral-400">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span>Lettering package:</span>
                    <span className="text-white">{lettersCount} characters ({signHeight}cm)</span>
                  </div>
                  <div className="flex justify-between font-mono text-[10px]">
                    <span>Lighting:</span>
                    <span className="text-white">{illuminationChoice === 'halo' ? 'Halo LED Glow' : illuminationChoice === 'face' ? 'Front Glow' : 'Unlit Metallic'}</span>
                  </div>
                  <div className="flex justify-between font-mono text-[10px]">
                    <span>Structural CAD files:</span>
                    <span className="text-emerald-400 font-bold uppercase">100% Free Included</span>
                  </div>
                  <div className="flex justify-between font-mono text-[10px]">
                    <span>Warranty coverage:</span>
                    <span className="text-amber-400 font-semibold">2-Year Structural Warranty</span>
                  </div>
                </div>
              </div>

              {/* Consultation bridge inputs */}
              <div className="space-y-3 mt-6 pt-4 border-t border-neutral-900">
                <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">Lock in this estimate with Srush Karimi:</p>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3 py-1.5 bg-neutral-900 text-xs text-white border border-neutral-850 rounded focus:outline-none focus:border-gold-400"
                />
                <input
                  type="text"
                  placeholder="WhatsApp Mobile (+44 7...)"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  className="w-full px-3 py-1.5 bg-neutral-900 text-xs text-white border border-neutral-850 rounded focus:outline-none focus:border-gold-400"
                />

                <a
                  href={`https://wa.me/447479338787?text=Hi%20Everest%20Print,%20this%20is%20${clientName || 'a%252520client'}.%20I%20modeled%20a%20shopfrontend%20signage%20estimate:%20${lettersCount}%20Letters%20at%20${signHeight}cm%20tall.%20Illumination:%20"${illuminationChoice}".%20Calculated%20workshop%20rate:%20£${calculatedQuote || '345'}.%20Please%20verify!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-stone-950 text-center font-bold text-xs uppercase rounded-lg flex items-center justify-center gap-2 transition"
                >
                  <MessageSquareCode className="w-4 h-4 text-stone-950" />
                  <span>Send Blueprint To Mr. Srush Karimi</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* CLIENT TESTIMONIALS & CASE STUDY */}
      <section className="py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs uppercase font-mono tracking-[0.2em] text-neutral-500 font-bold block">
              High-Street Transformations
            </span>
            <h2 className="text-3xl md:text-5xl font-display uppercase font-semibold text-white">
              Vetted Client Reviews
            </h2>
            <p className="text-xs text-neutral-500">
              Read authentic feedback from barbershop owners and local businesses across the United Kingdom.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Review 1 */}
            <div className="bg-neutral-900/25 border border-neutral-800 p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4 text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-xs leading-relaxed text-neutral-300 italic">
                  &quot;Everest Print transformed our barbershop storefront completely. We ordered 12 letters in polished gold with a warm white halo backlit. The glow at dusk is mental. Highly recommend Mr. Srush Karimi and the shop signage team!&quot;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-900 flex justify-between items-center text-[10px] font-mono text-neutral-500">
                <div>
                  <span className="block text-white font-bold">Mr. Mo</span>
                  <span className="block italic">Proprietor, Mo&apos;s Grooming Room (Luton)</span>
                </div>
                <span className="text-gold-400">Mo&apos;s Grooming</span>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-neutral-900/25 border border-neutral-800 p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4 text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-xs leading-relaxed text-neutral-300 italic">
                  &quot;I was quoted almost double by a London shop signs agency. Everest Print UK created my matte carbon letters with electric blue glow at 40% less. Free delivery was fast and the alignment template worked perfectly!&quot;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-900 flex justify-between items-center text-[10px] font-mono text-neutral-500">
                <div>
                  <span className="block text-white font-bold">James Crawford</span>
                  <span className="block italic">Director, Golden Edge Barbering</span>
                </div>
                <span className="text-gold-400">Croxley, Watford</span>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-neutral-900/25 border border-neutral-800 p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4 text-amber-400">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="text-xs leading-relaxed text-neutral-300 italic">
                  &quot;High quality, superb satisfaction. We also ordered Station Shaving Price lists and a projecting flag lightbox. Our salon on high street Luton now looks like an upscale Soho landmark.&quot;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-900 flex justify-between items-center text-[10px] font-mono text-neutral-500">
                <div>
                  <span className="block text-white font-bold">Zac & Naz</span>
                  <span className="block italic">Co-Founders, Elite Shaves Co.</span>
                </div>
                <span className="text-gold-400">High Street Luton</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* QUICK HIGH STREET FAQ */}
      <section className="py-20 bg-neutral-950 border-t border-neutral-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-2">
            <span className="text-xs uppercase font-mono tracking-[0.2em] text-neutral-500 font-bold block">Common inquiries</span>
            <h2 className="text-3xl font-display uppercase tracking-tight text-white font-semibold">Storefront Sign FAQs</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div 
                  key={index}
                  className="bg-neutral-900/20 border border-neutral-800 rounded-xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full text-left p-5 flex justify-between items-center text-sm font-semibold text-white font-display uppercase tracking-wider"
                  >
                    <span>{faq.q}</span>
                    <span className="text-gold-400 font-mono text-sm">{isOpen ? '—' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div className="p-5 pt-0 border-t border-neutral-900/60 text-xs text-neutral-400 leading-relaxed bg-black/20">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER AREA WITH CREDENTIAL DETAILS */}
      <footer className="bg-neutral-950 border-t border-neutral-900 py-12 text-xs text-neutral-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <span className="font-display font-bold tracking-[0.2em] text-sm text-white block">
              EVEREST PRINT UK
            </span>
            <p className="text-[11px] text-neutral-500 leading-relaxed">
              Bespoke 3D, LED, and illuminated shop signs, barbershop menus, price lists, frosted window films, and commercial graphics.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/everestprint.uk" target="_blank" rel="noopener noreferrer" className="hover:text-gold-400 text-neutral-600 transition">Instagram</a>
              <a href="https://facebook.com/everestprint.uk" target="_blank" rel="noopener noreferrer" className="hover:text-gold-400 text-neutral-600 transition">Facebook</a>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest font-mono text-neutral-300 font-semibold block">Liverpool Workshop HQ</span>
            <p className="text-[11px] font-mono leading-normal">
              EVEREST PRINT LTD <br />
              38 Webster Street, <br />
              Litherland, Liverpool, <br />
              L21 8LF, United Kingdom
            </p>
          </div>

          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest font-mono text-neutral-300 font-semibold block">Direct Contact Channels</span>
            <div className="space-y-1.5 font-mono text-[11px]">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-neutral-400">General Director:</span>
              </div>
              <span className="text-white block pl-3">Mr. Srush Karimi</span>
              
              <div className="flex items-center gap-1.5 pt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-neutral-400">UK Workshop Mobile:</span>
              </div>
              <a href="tel:+447479338787" className="text-gold-300 hover:underline block pl-3">+44 7479 338 787</a>
            </div>
          </div>

          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest font-mono text-neutral-300 font-semibold block">Company Registry credentials</span>
            <p className="text-[10px] leading-relaxed">
              Officially incorporated on <strong className="text-neutral-400">March 9, 2021</strong> in the United Kingdom under Company Number: <strong className="text-neutral-400">13253724</strong> or EVEREST PRINT LTD. All structural blueprints, custom 3D designs, and manufacturing are proudly produced in Britain.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-neutral-900/60 mt-10 pt-6 flex flex-col md:flex-row justify-between text-[11px] text-neutral-600 gap-4">
          <span>&copy; {new Date().getFullYear()} EVEREST PRINT LTD (Everest Print UK). All rights reserved. Registered in England & Wales.</span>
          <div className="flex gap-4 font-mono">
            <span>Expect Quality</span>
            <span>&bull;</span>
            <span>Pay Much Less</span>
            <span>&bull;</span>
            <span>Free UK Delivery</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
