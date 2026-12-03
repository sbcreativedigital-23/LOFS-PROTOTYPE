import React, { useState } from 'react';
import { Flag, Calendar, Sparkles, Users, Compass, Utensils, Award, Sliders, ChevronRight } from 'lucide-react';
import { GolfHubView } from './GolfHubView';
import { TeeTimesView } from './TeeTimesView';
import { CourseTourView } from './CourseTourView';
import { SimulatorView } from './SimulatorView';
import { ProShopView } from './ProShopView';
import { DiningView } from './DiningView';
import { LeaguesView } from './LeaguesView';
import { OutingsView } from './OutingsView';
import { HomeHero } from './HomeHero';
import { INITIAL_CONDITIONS } from '../data/golfData';
import { DailyConditions } from '../types';

export interface GolfAppViewProps {
  initialSubTab?: string;
  onOpenPitchDeck?: () => void;
  onOpenExecutiveBrief?: () => void;
  onDownloadExecutiveBrief?: () => void;
  onOpenAgencyModal?: () => void;
}

export default function GolfAppView({
  initialSubTab = 'overview',
  onOpenPitchDeck,
  onOpenExecutiveBrief,
  onDownloadExecutiveBrief,
  onOpenAgencyModal
}: GolfAppViewProps) {
  const [subTab, setSubTab] = useState<string>(initialSubTab);
  const [conditions, setConditions] = useState<DailyConditions>(INITIAL_CONDITIONS);
  const [isStaffPanelOpen, setIsStaffPanelOpen] = useState(false);

  const golfTabs = [
    { id: 'overview', label: 'Golf Hub', icon: Flag },
    { id: 'teetimes', label: 'Tee Times & Rates', icon: Calendar },
    { id: 'course', label: '18-Hole Course Tour', icon: Compass },
    { id: 'simulator', label: 'TrackMan 4 Studio', icon: Sparkles },
    { id: 'leagues', label: 'Leagues & Majors', icon: Users },
    { id: 'proshop', label: 'Pro Shop & Fitting', icon: Award },
    { id: 'grille', label: '19th Hole Grille', icon: Utensils },
    { id: 'outings', label: 'Outings & Events', icon: Award },
    { id: 'clubhouse', label: 'Clubhouse Story', icon: Flag }
  ];

  return (
    <div className="bg-[#FAF5E8] min-h-screen text-[#1A1A1A] flex flex-col font-sans">
      {/* Golf Operations Secondary Bar & Daily Conditions */}
      <section className="bg-[#003B23] text-white border-b border-[#002817] py-2 px-3 sm:px-6 text-xs select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <span className="flex items-center gap-1.5 uppercase tracking-wider font-bold text-[#E1B132]">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              {conditions.status}
            </span>
            <span className="text-white/40 hidden xs:inline">•</span>
            <span className="text-white/90 hidden xs:inline">
              Greens Stimp: <strong className="font-mono text-white">{conditions.stimp}</strong>
            </span>
            <span className="text-white/40 hidden sm:inline">•</span>
            <span className="text-white/80 hidden sm:inline">
              Rule: {conditions.cartRule}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setSubTab('teetimes')}
              className="text-[#E1B132] hover:text-white uppercase font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>Quick Reserve</span>
              <span>&rarr;</span>
            </button>
            <span className="text-white/30">|</span>
            <button
              onClick={() => setIsStaffPanelOpen(!isStaffPanelOpen)}
              className="border border-white/30 hover:bg-white/10 text-white/90 px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider flex items-center gap-1 transition cursor-pointer"
            >
              <Sliders className="w-3 h-3 text-[#E1B132]" />
              <span>{isStaffPanelOpen ? 'Hide' : 'Staff Controls'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Staff Control Drawer */}
      {isStaffPanelOpen && (
        <section className="bg-[#FAF5E8] border-b border-[#006B3F] text-[#021812] px-4 py-2.5 shadow-md">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#006B3F] uppercase tracking-wider text-[11px]">Pro Shop Live Status Controls:</span>
              <span className="text-gray-600 text-[11px]">(Simulate fast Pro Shop phone updates)</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-1.5 text-[11px] font-medium">
                <span>Status:</span>
                <select
                  value={conditions.status}
                  onChange={(e) => setConditions({ ...conditions, status: e.target.value })}
                  className="bg-white border border-gray-300 rounded px-2 py-1 text-xs"
                >
                  <option>Course Open &amp; Pristine</option>
                  <option>Frost Delay (30 Min)</option>
                  <option>Cart Path Only Today</option>
                  <option>Closed Due to Weather</option>
                </select>
              </label>

              <label className="flex items-center gap-1.5 text-[11px] font-medium">
                <span>Stimp:</span>
                <input
                  type="text"
                  value={conditions.stimp}
                  onChange={(e) => setConditions({ ...conditions, stimp: e.target.value })}
                  className="bg-white border border-gray-300 rounded px-2 py-1 text-xs w-16 text-center font-mono"
                />
              </label>

              <button
                onClick={() => setIsStaffPanelOpen(false)}
                className="bg-[#006B3F] text-white font-bold px-3 py-1 rounded text-xs hover:bg-[#005431] transition cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Golf Sub-Navigation Bar */}
      <nav aria-label="Golf Club Navigation" className="bg-white border-b border-[#9CACA7]/40 sticky top-20 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-1 sm:space-x-2 overflow-x-auto py-2 scrollbar-none">
            {golfTabs.map((item) => {
              const Icon = item.icon;
              const isActive = subTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSubTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-[#003B23] text-white shadow-xs font-bold'
                      : 'text-gray-700 hover:bg-[#FAF5E8] hover:text-[#003B23]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#E1B132]' : 'text-gray-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Render Sub-View */}
      <div className="flex-1">
        {subTab === 'overview' && <GolfHubView setActiveTab={(tab) => setSubTab(tab)} />}
        {subTab === 'teetimes' && <TeeTimesView />}
        {subTab === 'course' && <CourseTourView />}
        {subTab === 'simulator' && <SimulatorView />}
        {subTab === 'leagues' && <LeaguesView />}
        {subTab === 'proshop' && <ProShopView />}
        {subTab === 'grille' && <DiningView />}
        {subTab === 'outings' && <OutingsView />}
        {subTab === 'clubhouse' && (
          <HomeHero
            setActiveTab={(tab) => setSubTab(tab)}
            onOpenPitchDeck={onOpenPitchDeck || (() => {})}
            onOpenExecutiveBrief={onOpenExecutiveBrief}
            onDownloadExecutiveBrief={onDownloadExecutiveBrief}
            onOpenAgencyModal={onOpenAgencyModal}
          />
        )}
      </div>
    </div>
  );
}
