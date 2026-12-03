import React, { useState } from 'react';
import { Menu, X, Sliders } from 'lucide-react';
import { COURSE_INFO } from '../data/golfData';
import { DailyConditions } from '../types';
import { CreativeTechLogo } from './CreativeTechLogo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  conditions: DailyConditions;
  setConditions: React.Dispatch<React.SetStateAction<DailyConditions>>;
  onOpenAgencyModal?: () => void;
  onOpenPitchDeck?: () => void;
  onOpenProposalDocs?: () => void;
  onOpenExecutiveBrief?: () => void;
  onDownloadExecutiveBrief?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  activeTab, 
  setActiveTab, 
  conditions,
  setConditions,
  onOpenAgencyModal,
  onOpenPitchDeck: _onOpenPitchDeck,
  onOpenProposalDocs: _onOpenProposalDocs,
  onOpenExecutiveBrief: _onOpenExecutiveBrief,
  onDownloadExecutiveBrief: _onDownloadExecutiveBrief
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isStaffPanelOpen, setIsStaffPanelOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Clubhouse Overview' },
    { id: 'teetimes', label: 'Tee Times & Rates' },
    { id: 'course', label: '18-Hole Tactical Tour' },
    { id: 'simulator', label: 'TrackMan 4 Winter Studio' },
    { id: 'dining', label: '19th Hole Grille' },
    { id: 'leagues', label: 'Leagues & Majors' },
    { id: 'proshop', label: 'Pro Shop & Lessons' },
    { id: 'outings', label: 'Outings & Sponsorships' },
  ];

  return (
    <>
      {/* Top Announcement Strip • High Priority Notice (Per Style Guide Section 4) */}
      <aside aria-label="Course Conditions & Priority Notice" className="bg-[#3C505C] text-white border-b border-[#2E3F49] text-[11px] sm:text-[13px] py-1.5 sm:py-2 px-3 sm:px-4 select-none font-sans font-bold tracking-wider">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 sm:gap-2">
          {/* Status & Live Ticker */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-4">
            <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px] sm:text-xs">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              {conditions.status}
            </span>
            <span className="text-white/40" aria-hidden="true">•</span>
            <span className="uppercase text-[11px] sm:text-xs font-semibold text-white/95">
              Greens: <strong className="font-mono font-bold text-white">{conditions.stimp}</strong>
            </span>
            <span className="text-white/40 hidden xs:inline" aria-hidden="true">•</span>
            <span className="uppercase text-[10px] sm:text-xs font-semibold text-white/90 hidden xs:inline">
              Carts: {conditions.cartRule}
            </span>
          </div>

          {/* Direct CTA & Staff Trigger */}
          <div className="flex items-center gap-2 sm:gap-3 text-xs">
            <button
              onClick={() => setActiveTab('teetimes')}
              className="text-white hover:text-white/80 hover:underline uppercase font-extrabold tracking-widest text-[11px] sm:text-xs flex items-center gap-1 cursor-pointer transition-colors py-0.5"
            >
              <span>Book Tee Time</span>
              <span aria-hidden="true">&rarr;</span>
            </button>

            <span className="text-white/40" aria-hidden="true">|</span>

            {/* Live Staff update trigger */}
            <button
              onClick={() => setIsStaffPanelOpen(!isStaffPanelOpen)}
              className="border border-white/60 hover:bg-white/15 text-white px-2 py-0.5 rounded-[4px] text-[10px] sm:text-[11px] uppercase font-bold tracking-wider flex items-center gap-1 transition cursor-pointer"
            >
              <Sliders className="w-3 h-3 text-white" />
              {isStaffPanelOpen ? 'Hide' : 'Staff Controls'}
            </button>
          </div>
        </div>
      </aside>

      {/* Staff Quick Update Drawer */}
      {isStaffPanelOpen && (
        <section aria-label="Staff Daily Conditions Management" className="bg-[#FAF5E8] border-b border-[#6C844C] text-[#1A1A1A] px-3 sm:px-4 py-3 shadow-md animate-in fade-in slide-in-from-top-1 duration-200">
          <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
              <span className="font-bold text-[#3C505C] uppercase tracking-wider text-[11px] sm:text-xs">Pro Shop Instant Daily Controls:</span>
              <span className="text-[#5F5933] text-[10px] sm:text-[11px]">(Simulate 15-second phone updates for Matt &amp; Kelley)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 md:flex md:flex-wrap items-center gap-2">
              <label className="flex items-center justify-between sm:justify-start gap-1.5 text-[11px] text-gray-700 font-medium">
                <span className="font-bold">Status:</span>
                <select
                  value={conditions.status}
                  onChange={(e) => setConditions({ ...conditions, status: e.target.value })}
                  className="bg-white border border-[#9CACA7] rounded-[4px] px-2 py-1.5 text-[#1A1A1A] text-xs focus:outline-none focus:border-[#3C505C] flex-1 sm:flex-none min-h-[36px]"
                >
                  <option>Course Open &amp; Pristine</option>
                  <option>Frost Delay (30 Min)</option>
                  <option>Cart Path Only Today</option>
                  <option>Closed Due to Weather</option>
                </select>
              </label>

              <label className="flex items-center justify-between sm:justify-start gap-1.5 text-[11px] text-gray-700 font-medium">
                <span className="font-bold">Stimp:</span>
                <input
                  type="text"
                  value={conditions.stimp}
                  onChange={(e) => setConditions({ ...conditions, stimp: e.target.value })}
                  className="bg-white border border-[#9CACA7] rounded-[4px] px-2 py-1.5 text-[#1A1A1A] text-xs w-20 text-center font-mono focus:outline-none focus:border-[#3C505C] min-h-[36px]"
                />
              </label>

              <label className="flex items-center justify-between sm:justify-start gap-1.5 text-[11px] text-gray-700 font-medium">
                <span className="font-bold">Cart:</span>
                <select
                  value={conditions.cartRule}
                  onChange={(e) => setConditions({ ...conditions, cartRule: e.target.value })}
                  className="bg-white border border-[#9CACA7] rounded-[4px] px-2 py-1.5 text-[#1A1A1A] text-xs focus:outline-none focus:border-[#3C505C] flex-1 sm:flex-none min-h-[36px]"
                >
                  <option>90-Degree Rule on Fairways</option>
                  <option>Cart Path Only</option>
                  <option>Fairways Clear</option>
                </select>
              </label>

              <button
                onClick={() => setIsStaffPanelOpen(false)}
                className="w-full sm:w-auto bg-[#3C505C] text-white font-bold px-3 py-2 rounded-[4px] text-xs hover:bg-[#2E3F49] transition cursor-pointer shadow-xs min-h-[36px]"
              >
                Save Conditions
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Main Navigation - Crisp, Bright, Clean Clubhouse Luxury (Light Surface) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#9CACA7]/30 text-[#1A1A1A] shadow-sm">
        <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
          {/* Zone 1: Single text wordmark in display face + Agency Co-Branding */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setActiveTab('home')}
              className="text-left group flex items-center gap-2.5 sm:gap-3 cursor-pointer min-h-[44px]"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#6C844C] flex items-center justify-center bg-[#FAF5E8] group-hover:bg-[#6C844C] transition shrink-0">
                <span className="text-[#3C505C] group-hover:text-[#000000] font-serif font-bold text-base sm:text-lg">4S</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-2xl tracking-wide text-[#3C505C] group-hover:text-[#6C844C] transition whitespace-nowrap leading-none font-bold">
                  LOFS GOLF CLUB
                </span>
                <span className="text-[9px] sm:text-[10px] font-sans font-bold uppercase tracking-widest text-[#5F5933] mt-0.5 sm:mt-1">
                  Crown Point, Indiana
                </span>
              </div>
            </button>

            {/* CreativeTech Studio Co-Branding Badge */}
            {onOpenAgencyModal && (
              <div className="hidden lg:flex items-center pl-3 border-l border-[#9CACA7]/40">
                <button
                  onClick={onOpenAgencyModal}
                  className="hover:scale-105 transition flex items-center gap-1.5 cursor-pointer"
                  title="Prototype Architected by CreativeTech Studio"
                >
                  <CreativeTechLogo variant="badge" size="xs" />
                  <span className="text-[10px] text-gray-500 font-sans tracking-wide">
                    Digital Architect
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav className="hidden xl:flex items-center space-x-6 text-sm font-sans tracking-wide">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`transition-colors whitespace-nowrap text-xs font-semibold uppercase tracking-wider py-2 min-h-[48px] flex items-center cursor-pointer ${
                  activeTab === item.id
                    ? 'text-[#3C505C] border-b-2 border-[#6C844C] font-bold'
                    : 'text-[#1A1A1A] hover:text-[#6C844C]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Primary CTA Button & Mobile Menu Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={() => setActiveTab('teetimes')}
              className="btn-primary-green whitespace-nowrap text-xs sm:text-[13px] px-3 sm:px-6 py-2 sm:py-3 min-h-[40px] sm:min-h-[48px]"
            >
              <span className="hidden sm:inline">Book Tee Time Online</span>
              <span className="sm:hidden inline">Book Tee Time</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-[#1A1A1A] hover:text-[#3C505C] rounded-[4px] hover:bg-[#FAF5E8] min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer transition border border-transparent hover:border-[#9CACA7]/40"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#3C505C]" /> : <Menu className="w-6 h-6 text-[#3C505C]" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-[#9CACA7]/30 px-4 py-4 space-y-3 shadow-2xl max-h-[calc(100vh-6rem)] overflow-y-auto">
            {/* Mobile Agency Banner */}
            {onOpenAgencyModal && (
              <div 
                onClick={() => {
                  onOpenAgencyModal();
                  setMobileMenuOpen(false);
                }}
                className="bg-[#FAF5E8] border border-[#6C844C] p-3 rounded-[6px] flex items-center justify-between cursor-pointer hover:border-[#3C505C] transition"
              >
                <div className="flex items-center gap-2">
                  <CreativeTechLogo variant="badge" size="xs" />
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-[#3C505C] leading-tight">CreativeTech Studio</span>
                    <span className="text-[9px] text-[#5F5933]">Digital Architecture &amp; Case Study</span>
                  </div>
                </div>
                <span className="text-[10px] uppercase font-bold text-[#3C505C]">Profile &rarr;</span>
              </div>
            )}

            {/* Navigation links in 1 or 2 responsive columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pb-3 border-b border-[#9CACA7]/30">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`p-3 text-left rounded-[4px] text-xs font-semibold uppercase tracking-wider transition min-h-[44px] flex items-center justify-between cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-[#FAF5E8] text-[#3C505C] font-bold border-l-4 border-[#3C505C]'
                      : 'text-[#1A1A1A] hover:bg-[#FAF5E8] hover:text-[#3C505C]'
                  }`}
                >
                  <span>{item.label}</span>
                  {activeTab === item.id && (
                    <span className="w-2 h-2 rounded-full bg-[#3C505C]"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Fast Action Buttons */}
            <div className="space-y-2 pt-1">
              <button
                onClick={() => {
                  setActiveTab('teetimes');
                  setMobileMenuOpen(false);
                }}
                className="w-full btn-primary-green"
              >
                Book Tee Time Online &rarr;
              </button>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href={`tel:${COURSE_INFO.phoneProShop}`}
                  className="bg-[#FAF5E8] border border-[#9CACA7] hover:border-[#3C505C] text-[#3C505C] font-bold p-2.5 rounded-[4px] text-center flex items-center justify-center gap-1.5 min-h-[44px]"
                >
                  <span>📞 Call Pro Shop</span>
                </a>
                <a
                  href={`tel:${COURSE_INFO.phoneGrille}`}
                  className="bg-[#FAF5E8] border border-[#9CACA7] hover:border-[#3C505C] text-[#3C505C] font-bold p-2.5 rounded-[4px] text-center flex items-center justify-center gap-1.5 min-h-[44px]"
                >
                  <span>🍔 Call Grille</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
