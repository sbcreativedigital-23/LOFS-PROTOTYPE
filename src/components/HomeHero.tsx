import React from 'react';
import { Sparkles, Download, FileText, Waves, Compass, Sun, ShieldCheck } from 'lucide-react';
import { COURSE_INFO, TEES_DATA, PRO_SHOP_STAFF, STUDIO_INFO } from '../data/golfData';

interface HomeHeroProps {
  setActiveTab: (tab: string) => void;
  onOpenPitchDeck: () => void;
  onOpenExecutiveBrief?: () => void;
  onDownloadExecutiveBrief?: () => void;
  onOpenAgencyModal?: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ 
  setActiveTab, 
  onOpenPitchDeck,
  onOpenExecutiveBrief,
  onDownloadExecutiveBrief: _onDownloadExecutiveBrief,
  onOpenAgencyModal: _onOpenAgencyModal
}) => {
  return (
    <div className="space-y-0">
      {/* Light Editorial Pitch Notification Bar - Warm Sand Cream (#FAF5E8) with Fairway Green CTA */}
      <aside aria-label="Proposal Notice" className="bg-[#FAF5E8] text-[#1A1A1A] px-4 py-2.5 text-center text-xs font-sans font-medium border-b border-[#9CACA7]/40 shadow-xs">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <span className="font-bold uppercase tracking-wider text-[#3C505C] flex items-center gap-1.5 text-[11px] sm:text-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#6C844C]" />
            Executive Redesign Proposal:
          </span>
          <span className="text-gray-700">
            Engineered by <strong className="text-[#3C505C]">CreativeTech Studio</strong> (<a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="underline font-bold text-[#3C505C] hover:text-[#6C844C]">creativetech.studio</a>) for Matt Meneghetti &amp; Kelley.
          </span>
          
          <div className="flex flex-wrap items-center gap-2 ml-1">
            {onOpenExecutiveBrief && (
              <button
                onClick={onOpenExecutiveBrief}
                className="bg-[#3C505C] text-white hover:bg-[#2E3F49] px-3 py-1 rounded-[4px] font-bold transition text-[11px] uppercase tracking-wider flex items-center gap-1 min-h-[36px] cursor-pointer shadow-xs"
                title="1-Click Executive PDF Brief"
              >
                <Download className="w-3 h-3 text-white" />
                1-Click PDF Brief
              </button>
            )}
            <button
              onClick={onOpenPitchDeck}
              className="bg-white border border-[#9CACA7] text-[#3C505C] hover:bg-[#FAF5E8] hover:border-[#6C844C] px-2.5 py-1 rounded-[4px] font-bold transition text-[11px] uppercase tracking-wider min-h-[36px] cursor-pointer"
            >
              Pitch Deck &rarr;
            </button>
          </div>
        </div>
      </aside>

      {/* Luminous Sunlit Hero Section — Powered by Aerial Photo of Lakes of the Four Seasons */}
      <section className="relative min-h-[620px] lg:min-h-[680px] flex items-center overflow-hidden border-b border-[#9CACA7]/30 bg-[#F4F8FA]">
        {/* Real Aerial Lake and Fairway Photograph Backdrop */}
        <div className="absolute inset-0 z-0">
          <img
            src="./images/lofs_aerial_lake_1791472835261.jpg"
            alt="Lakes of the Four Seasons Community & Championship Golf Club Aerial View"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = './images/lofs_aerial_lake_1791472835261.jpg';
            }}
            className="w-full h-full object-cover object-center transform scale-100"
          />
          {/* Lighter, high-key ambient gradient scrim allowing sunny blue waters and fairways to shine */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/20 sm:to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-black/10"></div>
        </div>

        {/* Content Box - Max 1200px Fluid Grid Container */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-10 sm:py-20 lg:py-24 w-full">
          <div className="max-w-2xl bg-white/95 backdrop-blur-md p-5 sm:p-8 md:p-12 rounded-[14px] sm:rounded-[16px] border border-white/80 shadow-2xl space-y-5 sm:space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#6C844C] animate-pulse"></span>
              <span className="eyebrow-light text-[#5F5933] text-[11px] sm:text-xs">
                Private Lakeside Parkland Sanctuary · Four Seasons Community
              </span>
            </div>

            {/* Hero Heading (H1): Editorial Serif (Cinzel), 32px – 54px */}
            <h1 className="text-[32px] sm:text-[44px] lg:text-[54px] font-serif font-normal text-[#3C505C] leading-[1.12] text-balance">
              Play where you live.<br />
              <span className="italic text-[#6C844C]">Live where you play.</span>
            </h1>

            {/* Brand Positioning Copy */}
            <p className="text-sm sm:text-base md:text-lg text-[#1A1A1A] font-sans leading-relaxed font-light">
              Chicagoland’s hidden jewel—a sunlit, gated Northwest Indiana sanctuary offering four shimmering lakes, an all-inclusive resort lifestyle, and year-round championship golf.
            </p>

            {/* Component Rules: Primary Green CTA Button + High-Contrast Tour CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={() => setActiveTab('teetimes')}
                className="btn-primary-green w-full sm:w-auto"
              >
                Book Tee Time Online
              </button>
              <button
                onClick={() => setActiveTab('course')}
                className="bg-white text-[#3C505C] border-2 border-[#3C505C] hover:bg-[#3C505C] hover:text-white min-h-[48px] px-6 py-3 rounded-[4px] font-bold text-[13px] uppercase tracking-wider inline-flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md w-full sm:w-auto"
              >
                18-Hole Tactical Tour
              </button>
            </div>

            {/* Executive Redesign Brief Badge for Board & Pro Shop */}
            {onOpenExecutiveBrief && (
              <div className="pt-2 border-t border-[#9CACA7]/30">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[#3C505C] font-bold uppercase tracking-wider flex items-center gap-1.5 text-[11px]">
                    <FileText className="w-3.5 h-3.5 text-[#6C844C]" />
                    Executive Brief:
                  </span>
                  <span className="text-gray-700 text-xs">Modernizing LOFS Golf Operations</span>
                  <button
                    onClick={onOpenExecutiveBrief}
                    className="text-[#6C844C] hover:text-[#5B723E] underline font-bold transition ml-1 flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3 h-3 text-[#6C844C]" />
                    1-Click PDF Brief &rarr;
                  </button>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-gray-600 font-sans pt-1">
              <span>Pro Shop Leadership: <strong>{COURSE_INFO.headPro}</strong> &amp; <strong>{COURSE_INFO.assistantPro}</strong></span>
            </div>
          </div>
        </div>
      </section>

      {/* LOFS Sociocultural Mantras Banner — Clean & Crisp Light Canvas */}
      <section className="bg-white border-b border-[#9CACA7]/30 py-5 px-4 shadow-xs">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[#3C505C] font-semibold uppercase tracking-wider">
            {COURSE_INFO.mantras.map((mantra, idx) => (
              <span key={idx} className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6C844C]"></span>
                {mantra}
              </span>
            ))}
          </div>
          <span className="text-[#5F5933] italic font-medium flex items-center gap-1.5">
            <Sun className="w-3.5 h-3.5 text-[#6C844C]" />
            Tone: Warm · Neighborly · Proud · Forward-Looking
          </span>
        </div>
      </section>

      {/* Course Vital Metrics Strip — Clean, Bright, Daylight Clubhouse Ribbon */}
      <section className="bg-[#FAF5E8] text-[#1A1A1A] border-b border-[#9CACA7]/30 py-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="border-r border-[#9CACA7]/30 last:border-none px-2">
            <span className="block font-serif text-3xl sm:text-4xl text-[#3C505C] tabular-nums font-bold">18</span>
            <span className="text-xs font-sans uppercase tracking-widest text-[#5F5933] font-bold mt-1 block">Championship Holes</span>
          </div>
          <div className="border-r border-[#9CACA7]/30 last:border-none px-2">
            <span className="block font-serif text-3xl sm:text-4xl text-[#3C505C] tabular-nums font-bold">72</span>
            <span className="text-xs font-sans uppercase tracking-widest text-[#5F5933] font-bold mt-1 block">USGA Par</span>
          </div>
          <div className="border-r border-[#9CACA7]/30 last:border-none px-2">
            <span className="block font-serif text-3xl sm:text-4xl text-[#3C505C] tabular-nums font-bold">6,450</span>
            <span className="text-xs font-sans uppercase tracking-widest text-[#5F5933] font-bold mt-1 block">Yards (Championship Blue)</span>
          </div>
          <div className="px-2">
            <span className="block font-serif text-3xl sm:text-4xl text-[#6C844C] font-bold">TrackMan 4</span>
            <span className="text-xs font-sans uppercase tracking-widest text-[#5F5933] font-bold mt-1 block">Indoor Winter Studio</span>
          </div>
        </div>
      </section>

      {/* Special Feature: Four Lakes Community & Aerial Landscape Showcase */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-[16px] border border-[#9CACA7]/40 p-8 sm:p-12 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2">
                <Waves className="w-4 h-4 text-[#6C844C]" />
                <span className="eyebrow-light text-[#5F5933]">The Lakes of the Four Seasons Community</span>
              </div>
              <h2 className="text-[28px] sm:text-[34px] lg:text-[38px] font-serif font-normal text-[#3C505C] leading-tight">
                Where Four Sparkling Lakes Meet Championship Parkland
              </h2>
              <p className="text-sm font-sans text-[#1A1A1A] leading-relaxed">
                Spanning over 2,500 peaceful acres in Crown Point and Winfield, Indiana, Lakes of the Four Seasons is crowned by four private freshwater lakes—<strong>Lake Holiday, Big Bass Lake, Lake Seasons, and Four Seasons Lake</strong>.
              </p>
              <p className="text-sm font-sans text-gray-700 leading-relaxed">
                Our manicured fairways weave gently between scenic shorelines, bentgrass greens, and mature oak stands. With 24/7 security, lakeside dining at the 19th Hole Grille, and private beaches, LOFS delivers an unparalleled Midwest resort lifestyle.
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 text-xs">
                <div className="p-3 bg-[#FAF5E8] rounded-[6px] border border-[#9CACA7]/30">
                  <span className="font-bold text-[#3C505C] block text-base font-serif">4 Lakes</span>
                  <span className="text-gray-600">Freshwater Recreation</span>
                </div>
                <div className="p-3 bg-[#FAF5E8] rounded-[6px] border border-[#9CACA7]/30">
                  <span className="font-bold text-[#3C505C] block text-base font-serif">2,500+ Acres</span>
                  <span className="text-gray-600">Private Gated Enclave</span>
                </div>
                <div className="p-3 bg-[#FAF5E8] rounded-[6px] border border-[#9CACA7]/30">
                  <span className="font-bold text-[#3C505C] block text-base font-serif">22,000+</span>
                  <span className="text-gray-600">Annual Golf Rounds</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 relative rounded-[14px] overflow-hidden border border-[#9CACA7] shadow-lg group">
              <img
                src="./images/lofs_aerial_lake_1791472835261.jpg"
                alt="Aerial Panoramic View of Lakes of the Four Seasons"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = './images/lofs_aerial_lake_1791472835261.jpg';
                }}
                className="w-full h-[360px] object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#F9E6BF] bg-black/40 px-2 py-0.5 rounded-[2px] backdrop-blur-xs">
                  Drone Aerial Perspective
                </span>
                <p className="font-serif text-lg font-normal mt-1 text-white">Lakeside Fairways &amp; Clubhouse Beach</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 Pillars of LOFS - High Converting Bento Showcase with Light Feature Card Containers */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-3xl mb-12">
          <div className="eyebrow-light">Resort Lifestyle &amp; Recreation</div>
          {/* Section Title (H2): Editorial Serif */}
          <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-serif font-normal text-[#3C505C] mt-1">
            The Rhythm of LOFS Golf &amp; Hospitality
          </h2>
          <div className="w-16 h-1 bg-[#6C844C] mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1: 18-Hole Strategy & Tactical Guide (Light Feature Card Container) */}
          <div className="card-light-feature flex flex-col justify-between group overflow-hidden">
            {/* Standardized 16:9 Aspect Ratio */}
            <div className="image-aspect-16-9 bg-[#FAF5E8] mb-4">
              <img
                src="./images/lofs_hero_course_1791121314202.jpg"
                alt="18-Hole Course Tour"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = './images/lofs_hero_course_1791121314202.jpg';
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-4 text-white">
                <span className="text-[11px] font-sans uppercase tracking-widest text-[#F9E6BF] font-bold">Interactive Guide</span>
                <h3 className="text-[19px] font-sans font-bold text-white">18-Hole Tactical Tour</h3>
              </div>
            </div>
            <div className="flex-1 flex flex-col justify-between space-y-4">
              <p className="text-sm font-sans text-[#1A1A1A] leading-relaxed">
                Study tee yardages, green slopes, and strategic local secrets from Matt and Kelley for every single hole at LOFS.
              </p>
              <button
                onClick={() => setActiveTab('course')}
                className="w-full btn-primary-green"
              >
                Launch Course Guide
              </button>
            </div>
          </div>

          {/* Card 2: TrackMan Winter Studio (Light Feature Card Container) */}
          <div className="card-light-feature flex flex-col justify-between group overflow-hidden">
            <div className="image-aspect-16-9 bg-[#FAF5E8] mb-4">
              <img
                src="./images/lofs_indoor_simulator_1791121335489.jpg"
                alt="TrackMan 4 Simulator Suites"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = './images/lofs_indoor_simulator_1791121335489.jpg';
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-4 text-white">
                <span className="text-[11px] font-sans uppercase tracking-widest text-[#F9E6BF] font-bold">Year-Round Play</span>
                <h3 className="text-[19px] font-sans font-bold text-white">TrackMan 4 Studio</h3>
              </div>
            </div>
            <div className="flex-1 flex flex-col justify-between space-y-4">
              <p className="text-sm font-sans text-[#1A1A1A] leading-relaxed">
                Play Pebble Beach and St Andrews all winter in our heated, high-definition simulator bays with dual radar flight tracking.
              </p>
              <button
                onClick={() => setActiveTab('simulator')}
                className="w-full btn-primary-green"
              >
                Reserve Simulator Bay
              </button>
            </div>
          </div>

          {/* Card 3: 19th Hole Grille (Light Feature Card Container) */}
          <div className="card-light-feature flex flex-col justify-between group overflow-hidden">
            <div className="image-aspect-16-9 bg-[#FAF5E8] mb-4">
              <img
                src="./images/lofs_grille_burger_1791121357105.jpg"
                alt="19th Hole Grille Dining"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = './images/lofs_grille_burger_1791121357105.jpg';
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-4 text-white">
                <span className="text-[11px] font-sans uppercase tracking-widest text-[#F9E6BF] font-bold">Clubhouse Dining</span>
                <h3 className="text-[19px] font-sans font-bold text-white">The 19th Hole Grille</h3>
              </div>
            </div>
            <div className="flex-1 flex flex-col justify-between space-y-4">
              <p className="text-sm font-sans text-[#1A1A1A] leading-relaxed">
                Cold local taps, signature Double Smash burgers, and scenic patio dining overlooking the drama of the 18th green.
              </p>
              <button
                onClick={() => setActiveTab('dining')}
                className="w-full btn-primary-green"
              >
                Explore Dining Menu
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LOFS Commitment Highlight Banner */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="lofs-callout border-l-4 border-[#6C844C] bg-white shadow-sm p-6 rounded-[8px]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="eyebrow-light text-[#5F5933]">Master Brand Commitment</span>
              <p className="text-sm sm:text-base text-[#1A1A1A] font-medium mt-1">
                “LOFS is a vibrant lake community where tradition, volunteerism, and family life create belonging, stability, and shared identity.”
              </p>
            </div>
            <button
              onClick={onOpenPitchDeck}
              className="btn-primary-green whitespace-nowrap shrink-0"
            >
              Review Board Proposal &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Pro Shop Spotlight — Light, Elegant, Welcoming Clubhouse Presentation */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="card-light-feature border-2 border-[#6C844C] p-8 sm:p-12 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="eyebrow-light text-[#5F5933]">Pro Shop Leadership</div>
              <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-serif font-normal text-[#3C505C] leading-tight">
                Trusted Guidance From Matt Meneghetti &amp; Kelley
              </h2>
              <p className="text-sm font-sans text-[#1A1A1A] leading-relaxed">
                Whether you're tuning your swing with TrackMan video flight analysis, joining one of our active leagues, or planning a 100-player corporate outing, our golf professionals bring unmatched dedication to the LOFS community.
              </p>
              <div className="space-y-3 text-xs font-sans text-gray-700">
                <p className="flex items-center gap-2">
                  <span className="text-[#6C844C] font-bold text-base">✓</span>
                  <span>PGA Head Professional instruction &amp; junior clinics</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-[#6C844C] font-bold text-base">✓</span>
                  <span>Titleist, Callaway &amp; PING custom club fitting</span>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-[#6C844C] font-bold text-base">✓</span>
                  <span>Turn-key corporate scrambles and charity tournaments</span>
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setActiveTab('proshop')}
                  className="btn-primary-green w-full sm:w-auto"
                >
                  Book Lessons &amp; Fittings
                </button>
                <button
                  onClick={onOpenPitchDeck}
                  className="bg-white text-[#3C505C] border-2 border-[#3C505C] hover:bg-[#3C505C] hover:text-white px-5 py-3 rounded-[4px] font-bold text-xs uppercase tracking-wider transition cursor-pointer min-h-[48px] flex items-center justify-center w-full sm:w-auto shadow-xs"
                >
                  View Pitch Deck
                </button>
              </div>
            </div>

            {/* Staff Profile Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {PRO_SHOP_STAFF.map((staff, idx) => (
                <div key={idx} className="bg-[#FAF5E8] border border-[#9CACA7]/50 rounded-[12px] p-6 flex flex-col justify-between shadow-xs">
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-full border border-[#6C844C] bg-white flex items-center justify-center text-[#3C505C] font-serif font-bold text-lg shadow-xs">
                      {staff.name.slice(0, 1)}
                    </div>
                    <div>
                      <h3 className="font-serif text-xl text-[#3C505C]">{staff.name}</h3>
                      <p className="text-xs font-sans font-bold text-[#5F5933] uppercase tracking-wider">{staff.title}</p>
                    </div>
                    <p className="text-xs font-sans text-gray-600 leading-relaxed">
                      {staff.bio}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#9CACA7]/30 text-[11px] font-sans text-gray-700">
                    <p>
                      <strong className="text-[#3C505C]">Phone:</strong>{' '}
                      <a href={`tel:${staff.phone}`} className="text-[#3C505C] hover:text-[#6C844C] underline font-bold">
                        {staff.phone}
                      </a>
                    </p>
                    <p className="text-[#3C505C] font-semibold mt-1">{staff.rates}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clubhouse Patio & Heritage Section - 1200px max container */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 relative rounded-[14px] overflow-hidden border border-[#9CACA7] shadow-md aspect-video sm:aspect-auto sm:h-[400px]">
            <img
              src="./images/lofs_clubhouse_patio_1791121325531.jpg"
              alt="Clubhouse Patio Overlooking 18th Green"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = './images/lofs_clubhouse_patio_1791121325531.jpg';
              }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-6 text-white">
              <p className="font-serif text-lg font-bold">The 18th Green Flagstone Terrace</p>
              <p className="text-xs font-sans text-gray-200">Panoramic views of final approach shots</p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="eyebrow-light">Lakeside Tradition</div>
            <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-serif font-normal text-[#3C505C]">
              Crown Point's Parkland Gathering Place
            </h2>
            <p className="text-sm font-sans text-[#1A1A1A] leading-relaxed">
              Nestled inside the gated community of Lakes of the Four Seasons, our 18-hole championship course welcomes members, property owners, and public guests alike. Designed to challenge scratch players from the championship tees while welcoming recreational golfers from our forward tees.
            </p>

            {/* Course Tees Table (Light Feature Card with horizontal scroll container) */}
            <div className="card-light-feature p-5">
              <h3 className="text-[18px] font-sans font-bold text-[#3C505C] mb-3">Tee Specifications</h3>
              <div className="overflow-x-auto">
                <div className="min-w-[320px] space-y-2 text-xs font-sans">
                  {TEES_DATA.map((t, i) => (
                    <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-none">
                      <span className="font-semibold text-[#1A1A1A] flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.colorHex }}></span>
                        {t.name}
                      </span>
                      <span className="font-mono tabular-nums text-gray-600">{t.yards} Yards</span>
                      <span className="text-[#3C505C] font-semibold">Rating {t.rating} / Slope {t.slope}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
