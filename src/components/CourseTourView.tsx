import React, { useState } from 'react';
import { Flag, Compass, AlertCircle, Sparkles, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { HOLES_DATA } from '../data/golfData';
import { HoleData } from '../types';

export const CourseTourView: React.FC = () => {
  const [selectedHoleNum, setSelectedHoleNum] = useState<number>(1);
  const [nineFilter, setNineFilter] = useState<'all' | 'front' | 'back'>('all');
  
  // Interactive scorecard state for players to test scoring
  const [scorecard, setScorecard] = useState<{ [holeNum: number]: { strokes: number; putts: number } }>({
    1: { strokes: 4, putts: 2 },
    2: { strokes: 3, putts: 1 }
  });

  const currentHole = HOLES_DATA.find((h) => h.num === selectedHoleNum) || HOLES_DATA[0];

  const filteredHoles = HOLES_DATA.filter((h) => {
    if (nineFilter === 'front') return h.num <= 9;
    if (nineFilter === 'back') return h.num >= 10;
    return true;
  });

  const handleScoreChange = (holeNum: number, field: 'strokes' | 'putts', value: number) => {
    setScorecard((prev) => ({
      ...prev,
      [holeNum]: {
        strokes: field === 'strokes' ? value : (prev[holeNum]?.strokes || currentHole.par),
        putts: field === 'putts' ? value : (prev[holeNum]?.putts || 2)
      }
    }));
  };

  const holeScore = scorecard[currentHole.num]?.strokes || currentHole.par;
  const scoreDiff = holeScore - currentHole.par;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Title & Introduction */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="eyebrow-light mb-1">Championship Blueprint</div>
        <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-serif font-normal text-[#3C505C] mt-1">Interactive 18-Hole Strategy Tour</h2>
        <p className="text-sm font-sans text-[#1A1A1A] mt-2">
          Study official yardages, handicap indices, hazard notes, and course secrets curated by Matt Meneghetti and Kelley.
        </p>
        <div className="w-16 h-1 bg-[#6C844C] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Filter Tabs: All, Front 9, Back 9 */}
      <div className="flex justify-center mb-6 overflow-x-auto px-2">
        <div className="inline-flex p-1 bg-[#FAF5E8] border border-[#9CACA7]/40 rounded-[6px] text-xs font-sans font-bold max-w-full">
          <button
            onClick={() => setNineFilter('all')}
            className={`px-3 sm:px-4 py-2 rounded-[4px] transition min-h-[40px] whitespace-nowrap text-xs ${nineFilter === 'all' ? 'bg-[#3C505C] text-[#F9E6BF] shadow' : 'text-gray-700 hover:text-black'}`}
          >
            All 18 Holes
          </button>
          <button
            onClick={() => setNineFilter('front')}
            className={`px-3 sm:px-4 py-2 rounded-[4px] transition min-h-[40px] whitespace-nowrap text-xs ${nineFilter === 'front' ? 'bg-[#3C505C] text-[#F9E6BF] shadow' : 'text-gray-700 hover:text-black'}`}
          >
            Front 9 (Out)
          </button>
          <button
            onClick={() => setNineFilter('back')}
            className={`px-3 sm:px-4 py-2 rounded-[4px] transition min-h-[40px] whitespace-nowrap text-xs ${nineFilter === 'back' ? 'bg-[#3C505C] text-[#F9E6BF] shadow' : 'text-gray-700 hover:text-black'}`}
          >
            Back 9 (In)
          </button>
        </div>
      </div>

      {/* Hole Horizontal Button Carousel */}
      <div className="flex overflow-x-auto space-x-2 pb-4 mb-8 scrollbar-thin">
        {filteredHoles.map((h) => {
          const isSelected = h.num === selectedHoleNum;
          return (
            <button
              key={h.num}
              onClick={() => setSelectedHoleNum(h.num)}
              className={`px-4 py-2.5 rounded-[6px] text-xs font-sans font-semibold shrink-0 transition flex flex-col items-center min-w-[76px] min-h-[48px] ${
                isSelected
                  ? 'bg-[#3C505C] text-[#F9E6BF] border-2 border-[#6C844C] shadow-md'
                  : 'bg-white border border-[#9CACA7]/40 text-gray-700 hover:bg-[#FAF5E8]'
              }`}
            >
              <span className="text-[10px] uppercase text-gray-400">Hole</span>
              <span className="font-serif text-lg font-bold leading-none my-0.5">{h.num}</span>
              <span className="text-[10px] text-gray-500 font-mono">Par {h.par}</span>
            </button>
          );
        })}
      </div>

      {/* Main Hole Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Hole Visualizer & Yardages (Bright & Sunlit Clubhouse Feature) */}
        <div className="lg:col-span-7 bg-white border-2 border-[#6C844C] rounded-[14px] p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#5F5933] font-bold">
                <span>Parkland Blueprint</span>
                <span aria-hidden="true">·</span>
                <span>Handicap #{currentHole.handicap}</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#3C505C] mt-1">
                Hole #{currentHole.num} — Par {currentHole.par}
              </h3>
            </div>

            {/* Quick Next/Prev Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSelectedHoleNum(currentHole.num === 1 ? 18 : currentHole.num - 1)}
                className="w-10 h-10 rounded-[4px] bg-[#FAF5E8] border border-[#9CACA7] flex items-center justify-center hover:bg-[#3C505C] hover:text-white transition text-[#3C505C] min-h-[48px] min-w-[48px] cursor-pointer"
                aria-label="Previous Hole"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setSelectedHoleNum(currentHole.num === 18 ? 1 : currentHole.num + 1)}
                className="w-10 h-10 rounded-[4px] bg-[#FAF5E8] border border-[#9CACA7] flex items-center justify-center hover:bg-[#3C505C] hover:text-white transition text-[#3C505C] min-h-[48px] min-w-[48px] cursor-pointer"
                aria-label="Next Hole"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Stylized SVG Schematic Diagram of the Hole */}
          <div className="bg-[#F3F8F2] rounded-xl p-6 border border-[#9CACA7]/50 relative my-6 shadow-inner">
            <div className="flex justify-between text-xs text-[#3C505C] mb-2 font-mono font-semibold">
              <span>Tee Elevation: Level</span>
              <span>Green Contour: {currentHole.greenSlope || 'Multi-Tier'}</span>
            </div>

            <svg viewBox="0 0 500 240" className="w-full h-56 select-none">
              {/* Outer rough pattern */}
              <rect width="500" height="240" rx="12" fill="#E2EBE0" />
              
              {/* Trees silhouette */}
              <circle cx="80" cy="50" r="24" fill="#A6BE9B" opacity="0.8" />
              <circle cx="120" cy="40" r="28" fill="#A6BE9B" opacity="0.9" />
              <circle cx="280" cy="45" r="30" fill="#A6BE9B" opacity="0.7" />
              <circle cx="340" cy="50" r="26" fill="#A6BE9B" opacity="0.9" />
              <circle cx="90" cy="190" r="24" fill="#A6BE9B" opacity="0.8" />
              <circle cx="220" cy="195" r="28" fill="#A6BE9B" opacity="0.8" />
              <circle cx="360" cy="190" r="25" fill="#A6BE9B" opacity="0.8" />

              {/* Fairway path */}
              <path
                d={
                  currentHole.num % 2 === 0
                    ? "M 60 140 Q 180 160, 260 120 T 430 90"
                    : "M 60 150 Q 200 90, 300 130 T 430 80"
                }
                fill="none"
                stroke="#6C844C"
                strokeWidth="54"
                strokeLinecap="round"
                opacity="0.9"
              />

              {/* Sand Bunkers */}
              <ellipse cx="270" cy={currentHole.num % 2 === 0 ? 150 : 80} rx="18" ry="12" fill="#F3DE9C" stroke="#D1B872" strokeWidth="1" />
              <text x="256" y={currentHole.num % 2 === 0 ? 154 : 84} fill="#5F5933" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Sand</text>

              <ellipse cx="400" cy="115" rx="14" ry="10" fill="#F3DE9C" stroke="#D1B872" strokeWidth="1" />

              {/* Water Hazard if applicable */}
              {(currentHole.num === 7 || currentHole.num === 15) && (
                <path d="M 220 50 Q 240 120 230 190" stroke="#38BDF8" strokeWidth="14" fill="none" opacity="0.9" />
              )}

              {/* Tee Box */}
              <rect x="42" y={currentHole.num % 2 === 0 ? 130 : 140} width="32" height="20" rx="4" fill="#FAF5E8" stroke="#6C844C" strokeWidth="1.5" />
              <text x="47" y={currentHole.num % 2 === 0 ? 144 : 154} fill="#3C505C" fontSize="10" fontWeight="bold" fontFamily="sans-serif">TEES</text>

              {/* Green complex */}
              <ellipse cx="430" cy={currentHole.num % 2 === 0 ? 90 : 80} rx="28" ry="22" fill="#587A3E" />
              <ellipse cx="430" cy={currentHole.num % 2 === 0 ? 90 : 80} rx="20" ry="14" fill="#759850" />
              
              {/* Flag pin */}
              <line x1="432" y1={currentHole.num % 2 === 0 ? 90 : 80} x2="432" y2={currentHole.num % 2 === 0 ? 68 : 58} stroke="#1A1A1A" strokeWidth="2" />
              <polygon points={`432,${currentHole.num % 2 === 0 ? 68 : 58} 444,${currentHole.num % 2 === 0 ? 73 : 63} 432,${currentHole.num % 2 === 0 ? 78 : 68}`} fill="#DC2626" />
              <circle cx="432" cy={currentHole.num % 2 === 0 ? 90 : 80} r="3" fill="#1A1A1A" />

              {/* Distance marker labels */}
              <text x="210" y="215" fill="#3C505C" fontSize="11" fontWeight="bold" fontFamily="sans-serif">◄ 150 YDS TO GREEN</text>
            </svg>

            <p className="text-[11px] text-[#5F5933] text-center italic mt-2 font-medium">
              Tactical aerial map showing fairways, sand hazards, and green slopes on Hole #{currentHole.num}
            </p>
          </div>

          {/* 4 Tee Yardage Matrix (2x2 on mobile, 4 columns on desktop) */}
          <div className="pb-1">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 bg-[#FAF5E8] p-3 sm:p-4 rounded-[10px] border border-[#9CACA7]/40 text-center font-sans">
              <div className="p-2 sm:p-2.5 rounded-[6px] bg-white border-t-4 border-blue-600 shadow-xs">
                <span className="text-[10px] uppercase text-gray-600 block font-bold leading-tight">Championship (Blue)</span>
                <span className="font-serif text-xl sm:text-2xl text-[#3C505C] font-bold tabular-nums mt-0.5 block">{currentHole.blue}</span>
                <span className="text-[10px] text-gray-500 block font-mono">Yards</span>
              </div>

              <div className="p-2 sm:p-2.5 rounded-[6px] bg-white border-t-4 border-slate-400 shadow-xs">
                <span className="text-[10px] uppercase text-gray-600 block font-bold leading-tight">Member (White)</span>
                <span className="font-serif text-xl sm:text-2xl text-[#3C505C] font-bold tabular-nums mt-0.5 block">{currentHole.white}</span>
                <span className="text-[10px] text-gray-500 block font-mono">Yards</span>
              </div>

              <div className="p-2 sm:p-2.5 rounded-[6px] bg-white border-t-4 border-amber-500 shadow-xs">
                <span className="text-[10px] uppercase text-gray-600 block font-bold leading-tight">Senior (Gold)</span>
                <span className="font-serif text-xl sm:text-2xl text-amber-800 font-bold tabular-nums mt-0.5 block">{currentHole.gold}</span>
                <span className="text-[10px] text-gray-500 block font-mono">Yards</span>
              </div>

              <div className="p-2 sm:p-2.5 rounded-[6px] bg-white border-t-4 border-red-500 shadow-xs">
                <span className="text-[10px] uppercase text-gray-600 block font-bold leading-tight">Forward (Red)</span>
                <span className="font-serif text-xl sm:text-2xl text-red-700 font-bold tabular-nums mt-0.5 block">{currentHole.red}</span>
                <span className="text-[10px] text-gray-500 block font-mono">Yards</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Tactical Breakdown & Pro's Secret (Light Feature Card Container) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card-light-feature p-6 sm:p-8">
            <div className="eyebrow-light">Pro Strategy</div>
            <h4 className="text-[22px] font-sans font-bold text-[#3C505C] mt-1 mb-4">Hole #{currentHole.num} Course Guide</h4>
            
            <p className="text-sm font-sans text-[#1A1A1A] leading-relaxed mb-6">
              {currentHole.desc}
            </p>

            {/* Matt & Kelley's Pro Secret Tip */}
            <div className="lofs-callout space-y-1 mb-6">
              <span className="text-xs font-sans uppercase tracking-wider text-[#3C505C] font-bold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#6C844C]" />
                Matt &amp; Kelley's Pro Advice:
              </span>
              <p className="text-xs font-sans text-[#1A1A1A] italic leading-relaxed">
                "{currentHole.tip}"
              </p>
            </div>

            {/* Hazard Alert */}
            {currentHole.hazardNote && (
              <div className="p-3 bg-amber-50 border border-amber-300 rounded-[6px] text-xs font-sans text-amber-900 flex items-center gap-2 mb-6">
                <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                <span><strong>Hazard Alert:</strong> {currentHole.hazardNote}</span>
              </div>
            )}

            {/* Interactive Digital Scorecard Calculator for this Hole */}
            <div className="border-t border-[#9CACA7]/30 pt-6 font-sans">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]">Test Score on Hole #{currentHole.num}</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-[4px] font-mono ${scoreDiff < 0 ? 'bg-emerald-100 text-emerald-800' : scoreDiff > 0 ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                  {scoreDiff < 0 ? `${scoreDiff} Birdie!` : scoreDiff === 0 ? 'Even (Par)' : `+${scoreDiff} Bogey`}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] text-gray-500 uppercase block mb-1 font-bold">Strokes</label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleScoreChange(currentHole.num, 'strokes', Math.max(1, holeScore - 1))}
                      className="w-12 h-12 rounded-[4px] bg-[#FAF5E8] border border-[#9CACA7] hover:bg-white text-[#1A1A1A] font-bold flex items-center justify-center text-base min-h-[48px] min-w-[48px]"
                    >
                      -
                    </button>
                    <span className="font-serif text-2xl font-bold text-[#3C505C] w-8 text-center tabular-nums">{holeScore}</span>
                    <button
                      onClick={() => handleScoreChange(currentHole.num, 'strokes', holeScore + 1)}
                      className="w-12 h-12 rounded-[4px] bg-[#FAF5E8] border border-[#9CACA7] hover:bg-white text-[#1A1A1A] font-bold flex items-center justify-center text-base min-h-[48px] min-w-[48px]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-gray-500 uppercase block mb-1 font-bold">Putts</label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleScoreChange(currentHole.num, 'putts', Math.max(0, (scorecard[currentHole.num]?.putts || 2) - 1))}
                      className="w-12 h-12 rounded-[4px] bg-[#FAF5E8] border border-[#9CACA7] hover:bg-white text-[#1A1A1A] font-bold flex items-center justify-center text-base min-h-[48px] min-w-[48px]"
                    >
                      -
                    </button>
                    <span className="font-serif text-2xl font-bold text-[#3C505C] w-8 text-center tabular-nums">{scorecard[currentHole.num]?.putts || 2}</span>
                    <button
                      onClick={() => handleScoreChange(currentHole.num, 'putts', (scorecard[currentHole.num]?.putts || 2) + 1)}
                      className="w-12 h-12 rounded-[4px] bg-[#FAF5E8] border border-[#9CACA7] hover:bg-white text-[#1A1A1A] font-bold flex items-center justify-center text-base min-h-[48px] min-w-[48px]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Course Landmarks & Photography Spotlight */}
      <div className="mt-16 pt-10 border-t border-[#9CACA7]/40">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="eyebrow-light text-[#5F5933] block mb-1">Authentic Course Views</span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#3C505C] font-bold">
            Championship Course Landmarks &amp; Scenery
          </h3>
          <p className="text-xs sm:text-sm text-gray-700 mt-1">
            Explore authentic views from our Crown Point, Indiana championship parkland course, featuring signature tee complexes and historic grounds.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card-light-feature p-3 rounded-[14px] bg-white border border-[#9CACA7]/50 shadow-sm overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-video rounded-[10px] overflow-hidden bg-[#FAF5E8]">
              <img
                src="./images/lofs_fairway_tee_1791653873770.jpg"
                alt="LOFS Championship Fairway with Flower Beds"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = './images/lofs_fairway_tee_1791653873770.jpg';
                }}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white uppercase tracking-wider bg-[#3C505C]/85 px-2 py-0.5 rounded-[4px]">
                Tee Box &amp; Gardens
              </span>
            </div>
            <div className="pt-3 pb-1 space-y-1">
              <h4 className="font-serif font-bold text-sm text-[#3C505C]">
                Championship Tee Box
              </h4>
              <p className="text-[11px] text-gray-600 leading-relaxed">
                Manicured tee complexes bordered by perennial salvia and stone borders.
              </p>
            </div>
          </div>

          <div className="card-light-feature p-3 rounded-[14px] bg-white border border-[#9CACA7]/50 shadow-sm overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-video rounded-[10px] overflow-hidden bg-[#FAF5E8]">
              <img
                src="./images/lofs_wga_clock_1791653892224.jpg"
                alt="LOFS Historic WGA Clock Tower"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = './images/lofs_wga_clock_1791653892224.jpg';
                }}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white uppercase tracking-wider bg-[#3C505C]/85 px-2 py-0.5 rounded-[4px]">
                Est. 1969 Landmark
              </span>
            </div>
            <div className="pt-3 pb-1 space-y-1">
              <h4 className="font-serif font-bold text-sm text-[#3C505C]">
                Historic WGA Clock Tower
              </h4>
              <p className="text-[11px] text-gray-600 leading-relaxed">
                Dedicated by the Women's Golf Association, overlooking the putting practice green.
              </p>
            </div>
          </div>

          <div className="card-light-feature p-3 rounded-[14px] bg-white border border-[#9CACA7]/50 shadow-sm overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-video rounded-[10px] overflow-hidden bg-[#FAF5E8]">
              <img
                src="./images/lofs_lake_fountain_1791653902296.jpg"
                alt="LOFS Lake Fountain and Fishing Dock"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = './images/lofs_lake_fountain_1791653902296.jpg';
                }}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white uppercase tracking-wider bg-[#3C505C]/85 px-2 py-0.5 rounded-[4px]">
                Water Hazards
              </span>
            </div>
            <div className="pt-3 pb-1 space-y-1">
              <h4 className="font-serif font-bold text-sm text-[#3C505C]">
                Lakeside Water Hazards
              </h4>
              <p className="text-[11px] text-gray-600 leading-relaxed">
                Aerating water fountains on community lake basins, providing strategic defense.
              </p>
            </div>
          </div>

          <div className="card-light-feature p-3 rounded-[14px] bg-white border border-[#9CACA7]/50 shadow-sm overflow-hidden flex flex-col justify-between">
            <div className="relative aspect-video rounded-[10px] overflow-hidden bg-[#FAF5E8]">
              <img
                src="./images/lofs_holiday_beach_1791653882540.jpg"
                alt="LOFS Lake Holiday Beach and Marina"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = './images/lofs_holiday_beach_1791653882540.jpg';
                }}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white uppercase tracking-wider bg-[#3C505C]/85 px-2 py-0.5 rounded-[4px]">
                Lake Holiday Marina
              </span>
            </div>
            <div className="pt-3 pb-1 space-y-1">
              <h4 className="font-serif font-bold text-sm text-[#3C505C]">
                Sandy Beach &amp; Shoreline
              </h4>
              <p className="text-[11px] text-gray-600 leading-relaxed">
                Private resident beach, boat docks, and sunset views connecting golf and lake life.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
