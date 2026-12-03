import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, ChevronDown, Shield, Calendar, Users, Home, Compass, Sparkles, Flag, Phone, CreditCard, Lock, Car, Sliders, HelpCircle } from 'lucide-react';
import { DailyConditions } from '../types';
import { COURSE_INFO } from '../data/golfData';
import { MemberPortalModal } from './MemberPortalModal';
import { LofsOfficialLogo } from './LofsOfficialLogo';

export interface MasterHeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  conditions?: DailyConditions;
  setConditions?: React.Dispatch<React.SetStateAction<DailyConditions>>;
  onOpenMemberPortal?: () => void;
  onOpenAgencyModal?: () => void;
  onOpenPitchDeck?: () => void;
  onOpenExecutiveBrief?: () => void;
}

export default function MasterHeader({ 
  activeTab, 
  setActiveTab,
  conditions,
  setConditions,
  onOpenMemberPortal,
  onOpenAgencyModal: _onOpenAgencyModal,
  onOpenPitchDeck: _onOpenPitchDeck,
  onOpenExecutiveBrief: _onOpenExecutiveBrief
}: MasterHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [governanceDropdown, setGovernanceDropdown] = useState(false);
  const [golfDropdown, setGolfDropdown] = useState(false);
  const [isMemberPortalOpen, setIsMemberPortalOpen] = useState(false);
  const [isStaffPanelOpen, setIsStaffPanelOpen] = useState(false);

  const governanceRef = useRef<HTMLDivElement>(null);
  const golfRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (governanceRef.current && !governanceRef.current.contains(event.target as Node)) {
        setGovernanceDropdown(false);
      }
      if (golfRef.current && !golfRef.current.contains(event.target as Node)) {
        setGolfDropdown(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setGovernanceDropdown(false);
        setGolfDropdown(false);
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleOpenMemberPortal = () => {
    if (onOpenMemberPortal) {
      onOpenMemberPortal();
    } else {
      setIsMemberPortalOpen(true);
    }
  };

  const isGolfActive = ['golf', 'course', 'teetimes', 'simulator', 'proshop', 'leagues', 'outings'].includes(activeTab);
  const isGrilleActive = ['grille', 'dining'].includes(activeTab);
  const isGovernanceActive = ['poa', 'security'].includes(activeTab);

  return (
    <>
      {/* Optional Course Conditions Ticker if conditions prop is provided */}
      {conditions && (
        <aside aria-label="Course Conditions & Priority Notice" className="top-announcement-strip bg-[#6C844C] text-white border-b border-[#5D7340] text-[11px] sm:text-[13px] py-1.5 sm:py-2 px-3 sm:px-6 select-none font-sans font-bold uppercase tracking-wider">
          <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 sm:gap-2 text-white">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-4 text-white">
              <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px] sm:text-xs font-bold text-white">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                {conditions.status}
              </span>
              <span className="text-white/60 hidden xs:inline">•</span>
              <span className="text-white font-bold hidden xs:inline">
                Greens: <strong className="font-mono font-black text-white">{conditions.stimp}</strong>
              </span>
              <span className="text-white/60 hidden sm:inline">•</span>
              <span className="text-white font-bold hidden sm:inline">
                Carts: {conditions.cartRule}
              </span>
            </div>

            <div className="flex items-center gap-2.5 text-xs text-white">
              <button
                onClick={() => setActiveTab('teetimes')}
                className="text-white hover:text-white/80 hover:underline uppercase font-bold text-[11px] sm:text-xs flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Book Tee Time</span>
                <span aria-hidden="true">&rarr;</span>
              </button>

              {setConditions && (
                <>
                  <span className="text-white/40">|</span>
                  <button
                    onClick={() => setIsStaffPanelOpen(!isStaffPanelOpen)}
                    className="border border-white/60 hover:bg-white/10 text-white px-2 py-0.5 rounded-[4px] text-[10px] uppercase font-bold tracking-wider flex items-center gap-1 transition cursor-pointer"
                  >
                    <Sliders className="w-3 h-3 text-white" />
                    <span>{isStaffPanelOpen ? 'Hide' : 'Staff Controls'}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </aside>
      )}

      {/* Staff Quick Drawer */}
      {isStaffPanelOpen && conditions && setConditions && (
        <section aria-label="Staff Daily Conditions Management" className="bg-[#FAF5E8] border-b border-[#6C844C] text-[#1A1A1A] px-3 sm:px-4 py-2.5 shadow-md">
          <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#3C505C] uppercase tracking-wider text-[11px]">Pro Shop Instant Controls:</span>
              <span className="text-[#5F5933] text-[11px]">(Update live course conditions)</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1.5 text-[11px] font-medium text-[#1A1A1A]">
                <span>Status:</span>
                <select
                  value={conditions.status}
                  onChange={(e) => setConditions({ ...conditions, status: e.target.value })}
                  className="bg-white border border-[#9CACA7] rounded-[4px] px-2 py-1 text-xs"
                >
                  <option>Course Open &amp; Pristine</option>
                  <option>Frost Delay (30 Min)</option>
                  <option>Cart Path Only Today</option>
                  <option>Closed Due to Weather</option>
                </select>
              </label>

              <label className="flex items-center gap-1.5 text-[11px] font-medium text-[#1A1A1A]">
                <span>Stimp:</span>
                <input
                  type="text"
                  value={conditions.stimp}
                  onChange={(e) => setConditions({ ...conditions, stimp: e.target.value })}
                  className="bg-white border border-[#9CACA7] rounded-[4px] px-2 py-1 text-xs w-16 text-center font-mono"
                />
              </label>

              <button
                onClick={() => setIsStaffPanelOpen(false)}
                className="bg-[#3C505C] hover:bg-[#2E3F49] text-white font-bold px-3 py-1 rounded-[4px] text-xs transition cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Master Sticky Header (Official PDF Style Guide: Deep Slate Lake #3C505C + Sand Cream #F9E6BF) */}
      <header className="sticky top-0 z-50 bg-[#3C505C] text-[#FFFFFF] border-b border-[#2E3F49] shadow-md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Brand Logo & Lockup */}
            <div 
              className="flex items-center space-x-3.5 cursor-pointer group select-none" 
              onClick={() => setActiveTab('home')}
            >
              <div className="h-12 w-auto flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105" title="Lakes of the Four Seasons Official Logo">
                <LofsOfficialLogo className="h-10 sm:h-11 w-auto text-white filter drop-shadow-sm" />
              </div>
              <div>
                <span className="block font-serif font-bold text-lg sm:text-xl tracking-wide uppercase group-hover:text-[#F9E6BF] transition-colors leading-tight text-white">
                  Lakes of the Four Seasons
                </span>
                <span className="block font-sans text-xs text-[#F9E6BF] font-bold tracking-widest mt-0.5">
                  COMMUNITY &amp; GOLF PORTAL
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 font-sans text-sm font-medium">
              {/* Community Home */}
              <button 
                onClick={() => setActiveTab('home')}
                className={`transition-colors cursor-pointer py-1 text-xs sm:text-sm font-bold uppercase tracking-wider ${
                  activeTab === 'home' 
                    ? 'text-[#F9E6BF] border-b-2 border-[#F9E6BF] pb-1' 
                    : 'text-white hover:text-[#F9E6BF]'
                }`}
              >
                Community Home
              </button>

              {/* Golf & Recreation with Dropdown & Direct Click */}
              <div className="relative" ref={golfRef}>
                <div className="flex items-center">
                  <button 
                    onClick={() => setActiveTab('golf')}
                    className={`transition-colors cursor-pointer py-1 text-xs sm:text-sm font-bold uppercase tracking-wider ${
                      isGolfActive 
                        ? 'text-[#F9E6BF] border-b-2 border-[#F9E6BF] pb-1' 
                        : 'text-white hover:text-[#F9E6BF]'
                    }`}
                  >
                    Golf &amp; Recreation
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setGolfDropdown(!golfDropdown);
                      setGovernanceDropdown(false);
                    }}
                    className="p-1 text-white/80 hover:text-[#F9E6BF] transition-colors ml-0.5 focus:outline-none cursor-pointer"
                    aria-label="Toggle Golf Submenu"
                  >
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${golfDropdown ? 'rotate-180 text-[#F9E6BF]' : ''}`} />
                  </button>
                </div>

                {golfDropdown && (
                  <div className="absolute left-0 mt-2 w-64 bg-white text-[#1A1A1A] rounded-[14px] shadow-2xl py-2 z-50 border border-[#9CACA7] animate-in fade-in slide-in-from-top-1 duration-150">
                    <button 
                      onClick={() => { setActiveTab('golf'); setGolfDropdown(false); }}
                      className="w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#3C505C] hover:bg-[#FAF5E8] flex items-center justify-between border-b border-[#9CACA7]/40"
                    >
                      <span>Golf Central Hub &rarr;</span>
                    </button>
                    <button 
                      onClick={() => { setActiveTab('teetimes'); setGolfDropdown(false); }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-[#FAF5E8] flex items-center space-x-2 text-[#1A1A1A]"
                    >
                      <Calendar className="w-4 h-4 text-[#3C505C]" />
                      <div>
                        <span className="block font-medium">Tee Times &amp; Rates</span>
                        <span className="block text-[10px] text-[#5F5933]">Public &amp; Resident booking</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => { setActiveTab('course'); setGolfDropdown(false); }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-[#FAF5E8] flex items-center space-x-2 text-[#1A1A1A]"
                    >
                      <Flag className="w-4 h-4 text-[#3C505C]" />
                      <div>
                        <span className="block font-medium">18-Hole Tactical Tour</span>
                        <span className="block text-[10px] text-[#5F5933]">Aerial layout &amp; pro tips</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => { setActiveTab('simulator'); setGolfDropdown(false); }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-[#FAF5E8] flex items-center space-x-2 text-[#1A1A1A]"
                    >
                      <Sparkles className="w-4 h-4 text-[#3C505C]" />
                      <div>
                        <span className="block font-medium">TrackMan 4 Simulators</span>
                        <span className="block text-[10px] text-[#5F5933]">Winter &amp; year-round indoor bays</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => { setActiveTab('leagues'); setGolfDropdown(false); }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-[#FAF5E8] flex items-center space-x-2 text-[#1A1A1A]"
                    >
                      <Users className="w-4 h-4 text-[#3C505C]" />
                      <div>
                        <span className="block font-medium">Leagues &amp; Tournaments</span>
                        <span className="block text-[10px] text-[#5F5933]">Men’s, ladies’ &amp; senior flights</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => { setActiveTab('proshop'); setGolfDropdown(false); }} 
                      className="w-full text-left px-4 py-2 text-sm hover:bg-[#FAF5E8] flex items-center space-x-2 text-[#1A1A1A]"
                    >
                      <Compass className="w-4 h-4 text-[#3C505C]" />
                      <div>
                        <span className="block font-medium">Pro Shop &amp; PGA Instruction</span>
                        <span className="block text-[10px] text-[#5F5933]">Matt Meneghetti, PGA</span>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              {/* 19th Hole Grille */}
              <button 
                onClick={() => setActiveTab('grille')}
                className={`transition-colors cursor-pointer py-1 text-xs sm:text-sm font-bold uppercase tracking-wider ${
                  isGrilleActive 
                    ? 'text-[#F9E6BF] border-b-2 border-[#F9E6BF] pb-1' 
                    : 'text-white hover:text-[#F9E6BF]'
                }`}
              >
                19th Hole Grille
              </button>

              {/* Governance & Safety Dropdown */}
              <div className="relative" ref={governanceRef}>
                <button 
                  onClick={() => {
                    setGovernanceDropdown(!governanceDropdown);
                    setGolfDropdown(false);
                  }}
                  className={`flex items-center space-x-1 transition-colors focus:outline-none cursor-pointer py-1 text-xs sm:text-sm font-bold uppercase tracking-wider ${
                    isGovernanceActive 
                      ? 'text-[#F9E6BF] border-b-2 border-[#F9E6BF] pb-1' 
                      : 'text-white hover:text-[#F9E6BF]'
                  }`}
                >
                  <span>Governance &amp; Safety</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${governanceDropdown ? 'rotate-180 text-[#F9E6BF]' : ''}`} />
                </button>

                {governanceDropdown && (
                  <div className="absolute right-0 mt-2 w-64 bg-white text-[#1A1A1A] rounded-[14px] shadow-2xl py-2 z-50 border border-[#9CACA7] animate-in fade-in slide-in-from-top-1 duration-150">
                    <button 
                      onClick={() => { setActiveTab('poa'); setGovernanceDropdown(false); }} 
                      className="w-full text-left px-4 py-2.5 text-sm hover:bg-[#FAF5E8] flex items-center space-x-3 text-[#1A1A1A] transition-colors"
                    >
                      <div className="w-7 h-7 rounded-full bg-[#FAF5E8] flex items-center justify-center shrink-0 border border-[#9CACA7]/40">
                        <Shield className="w-4 h-4 text-[#3C505C]" />
                      </div>
                      <div>
                        <span className="block font-semibold">POA Board &amp; News</span>
                        <span className="block text-[11px] text-[#5F5933]">Agendas, bylaws &amp; publications</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => { setActiveTab('security'); setGovernanceDropdown(false); }} 
                      className="w-full text-left px-4 py-2.5 text-sm hover:bg-[#FAF5E8] flex items-center space-x-3 text-[#1A1A1A] transition-colors"
                    >
                      <div className="w-7 h-7 rounded-full bg-[#FAF5E8] flex items-center justify-center shrink-0 border border-[#9CACA7]/40">
                        <Calendar className="w-4 h-4 text-[#3C505C]" />
                      </div>
                      <div>
                        <span className="block font-semibold">Security Statistics</span>
                        <span className="block text-[11px] text-[#5F5933]">24/7 patrol &amp; gate records</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => { setActiveTab('faq'); setGovernanceDropdown(false); }} 
                      className="w-full text-left px-4 py-2.5 text-sm hover:bg-[#FAF5E8] flex items-center space-x-3 text-[#1A1A1A] transition-colors border-t border-[#9CACA7]/30"
                    >
                      <div className="w-7 h-7 rounded-full bg-[#FAF5E8] flex items-center justify-center shrink-0 border border-[#9CACA7]/40">
                        <HelpCircle className="w-4 h-4 text-[#6C844C]" />
                      </div>
                      <div>
                        <span className="block font-semibold">Safety &amp; Rules FAQ</span>
                        <span className="block text-[11px] text-[#5F5933]">E-bikes, gates, and 911 dispatch</span>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            </nav>

            {/* Action CTA: Primary Green CTA Button (Official Style Guide Rule: Fairway Green #6C844C + Dark #000000 text) */}
            <div className="hidden lg:flex items-center">
              <button 
                onClick={handleOpenMemberPortal}
                className="btn-primary-green whitespace-nowrap min-h-[48px] px-5 py-2.5 rounded-[4px] font-bold text-[13px] uppercase tracking-wider text-[#000000] cursor-pointer"
              >
                <Lock className="w-4 h-4 text-[#000000] mr-1.5" />
                <span>Member Portal</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white hover:text-[#F9E6BF] p-2 focus:outline-none cursor-pointer"
                aria-label="Toggle Mobile Menu"
              >
                {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7 text-white" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#3C505C] border-t border-[#2E3F49] px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-in slide-in-from-top-2 duration-200">
            <button 
              onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} 
              className={`block w-full text-left py-2.5 px-3 rounded-[4px] font-bold text-xs uppercase tracking-wider ${activeTab === 'home' ? 'bg-[#2E3F49] text-[#F9E6BF]' : 'text-white hover:bg-[#2E3F49]'}`}
            >
              Community Home
            </button>
            
            <button 
              onClick={() => { setActiveTab('golf'); setMobileMenuOpen(false); }} 
              className={`block w-full text-left py-2.5 px-3 rounded-[4px] font-bold text-xs uppercase tracking-wider ${isGolfActive ? 'bg-[#2E3F49] text-[#F9E6BF]' : 'text-white hover:bg-[#2E3F49]'}`}
            >
              Golf &amp; Recreation Central
            </button>

            {/* Sub-links for golf on mobile for quick access */}
            <div className="pl-4 pr-1 py-1 space-y-1 border-l-2 border-[#6C844C] ml-3">
              <button onClick={() => { setActiveTab('teetimes'); setMobileMenuOpen(false); }} className="block w-full text-left py-1 text-xs text-white/90 hover:text-[#F9E6BF]">
                • Tee Times &amp; Daily Rates
              </button>
              <button onClick={() => { setActiveTab('course'); setMobileMenuOpen(false); }} className="block w-full text-left py-1 text-xs text-white/90 hover:text-[#F9E6BF]">
                • 18-Hole Tactical Tour
              </button>
              <button onClick={() => { setActiveTab('simulator'); setMobileMenuOpen(false); }} className="block w-full text-left py-1 text-xs text-white/90 hover:text-[#F9E6BF]">
                • TrackMan 4 Simulator Studio
              </button>
              <button onClick={() => { setActiveTab('leagues'); setMobileMenuOpen(false); }} className="block w-full text-left py-1 text-xs text-white/90 hover:text-[#F9E6BF]">
                • Leagues &amp; Tournaments
              </button>
            </div>

            <button 
              onClick={() => { setActiveTab('grille'); setMobileMenuOpen(false); }} 
              className={`block w-full text-left py-2.5 px-3 rounded-[4px] font-bold text-xs uppercase tracking-wider ${isGrilleActive ? 'bg-[#2E3F49] text-[#F9E6BF]' : 'text-white hover:bg-[#2E3F49]'}`}
            >
              19th Hole Grille
            </button>
            
            <button 
              onClick={() => { setActiveTab('poa'); setMobileMenuOpen(false); }} 
              className={`block w-full text-left py-2.5 px-3 rounded-[4px] font-bold text-xs uppercase tracking-wider ${activeTab === 'poa' ? 'bg-[#2E3F49] text-[#F9E6BF]' : 'text-white hover:bg-[#2E3F49]'}`}
            >
              POA Governance &amp; News
            </button>
            
            <button 
              onClick={() => { setActiveTab('security'); setMobileMenuOpen(false); }} 
              className={`block w-full text-left py-2.5 px-3 rounded-[4px] font-bold text-xs uppercase tracking-wider ${activeTab === 'security' ? 'bg-[#2E3F49] text-[#F9E6BF]' : 'text-white hover:bg-[#2E3F49]'}`}
            >
              Security Statistics &amp; Patrol
            </button>

            <button 
              onClick={() => { setActiveTab('faq'); setMobileMenuOpen(false); }} 
              className={`block w-full text-left py-2.5 px-3 rounded-[4px] font-bold text-xs uppercase tracking-wider ${activeTab === 'faq' ? 'bg-[#2E3F49] text-[#F9E6BF]' : 'text-white hover:bg-[#2E3F49]'}`}
            >
              Safety &amp; Rules FAQ
            </button>

            <div className="pt-3 border-t border-[#2E3F49] space-y-2">
              <button 
                onClick={() => { 
                  setMobileMenuOpen(false); 
                  handleOpenMemberPortal(); 
                }} 
                className="w-full btn-primary-green min-h-[48px]"
              >
                <Lock className="w-4 h-4 text-[#000000] mr-1.5" />
                <span>Member Portal Login</span>
              </button>

              <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                <a
                  href={`tel:${COURSE_INFO.phoneProShop}`}
                  className="bg-[#2E3F49] text-white p-2 rounded-[4px] text-center block font-bold text-xs uppercase"
                >
                  📞 Pro Shop
                </a>
                <a
                  href="tel:2199882111"
                  className="bg-[#2E3F49] text-white p-2 rounded-[4px] text-center block font-bold text-xs uppercase"
                >
                  🛡️ Security Line
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Interactive Resident & Member Portal Modal */}
      <MemberPortalModal
        isOpen={isMemberPortalOpen}
        onClose={() => setIsMemberPortalOpen(false)}
        onNavigateTab={(tab) => {
          setActiveTab(tab);
          setIsMemberPortalOpen(false);
        }}
      />
    </>
  );
}
