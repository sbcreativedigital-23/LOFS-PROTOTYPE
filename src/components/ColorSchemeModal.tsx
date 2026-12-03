import React from 'react';
import { Palette, Check, X, Sparkles, Eye } from 'lucide-react';
import { useColorScheme } from '../context/ColorSchemeContext';

export const ColorSchemeModal: React.FC = () => {
  const { activeScheme, setColorScheme, allSchemes, isPaletteModalOpen, setIsPaletteModalOpen } = useColorScheme();

  if (!isPaletteModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#FAF5E8] text-[#1A1A1A] rounded-[14px] shadow-2xl border border-[#9CACA7]/50 overflow-hidden my-2 sm:my-8 max-h-[96vh] sm:max-h-[92vh] flex flex-col">
        {/* Header Bar */}
        <div className="bg-[#2E3F49] text-white px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between border-b border-[#6C844C]/30 shrink-0">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-[6px] flex items-center justify-center shadow-inner shrink-0"
              style={{ backgroundColor: activeScheme.accent }}
            >
              <Palette className="w-5 h-5 text-[#000000]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-widest font-bold" style={{ color: activeScheme.accent }}>
                  Interactive Theme Explorer
                </span>
                <span className="text-[10px] bg-white/10 text-white/80 px-2 py-0.5 rounded-[3px] hidden sm:inline">
                  Live Preview
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-wide">
                Color Scheme Variations
              </h2>
            </div>
          </div>

          <button
            onClick={() => setIsPaletteModalOpen(false)}
            className="text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Close theme modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Introduction Banner */}
        <div className="bg-[#3C505C] text-white/90 px-4 sm:px-6 py-3 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-[#6C844C]/20 shrink-0">
          <p className="leading-relaxed">
            Switching variations transforms the entire app in real time. Official Style Guide features Deep Slate Lake (<span className="font-mono text-[#F9E6BF]">#3C505C</span>) and Fairway Green (<span className="font-mono text-[#F9E6BF]">#6C844C</span>).
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] text-white/70">Active:</span>
            <span 
              className="text-xs font-bold px-2 py-0.5 rounded-[4px] text-[#000000]"
              style={{ backgroundColor: activeScheme.accent }}
            >
              {activeScheme.name}
            </span>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="p-4 sm:p-6 space-y-6 overflow-y-auto flex-1">
          {/* Palette Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {allSchemes.map((scheme) => {
              const isSelected = activeScheme.id === scheme.id;
              return (
                <div
                  key={scheme.id}
                  onClick={() => setColorScheme(scheme.id)}
                  className={`cursor-pointer rounded-[8px] border-2 transition-all duration-200 overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? 'border-[#6C844C] shadow-lg ring-2 ring-offset-2 ring-[#3C505C]'
                      : 'border-[#9CACA7]/40 bg-white hover:border-[#6C844C]/60 hover:shadow-md'
                  }`}
                >
                  {/* Top Swatch Ribbon */}
                  <div className="h-16 relative flex items-center justify-between px-4" style={{ backgroundColor: scheme.primaryBg }}>
                    {/* Accent Swatch Circle */}
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-8 h-8 rounded-full border-2 border-white shadow-md flex items-center justify-center"
                        style={{ backgroundColor: scheme.accent }}
                      >
                        {isSelected && <Check className="w-4 h-4 text-[#000000] stroke-[3]" />}
                      </div>
                      <div className="text-left">
                        <span className="text-white text-xs font-bold block">{scheme.accent}</span>
                        <span className="text-white/70 text-[10px] block font-mono">Accent Hex</span>
                      </div>
                    </div>

                    {/* Badge */}
                    {isSelected ? (
                      <span className="bg-white text-[#3C505C] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-[3px] shadow">
                        Active
                      </span>
                    ) : scheme.id === 'official-style-guide' ? (
                      <span className="bg-[#6C844C] text-[#000000] text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-[3px]">
                        Official Guide
                      </span>
                    ) : null}
                  </div>

                  {/* Body Details */}
                  <div className="p-4 bg-white flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-gray-900 leading-snug">
                        {scheme.name}
                      </h3>
                      <p className="text-[11px] font-medium text-[#5F5933] uppercase tracking-wider mt-0.5">
                        {scheme.tagline}
                      </p>
                      <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                        {scheme.description}
                      </p>
                    </div>

                    {/* Interactive Preview Chips inside card */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: scheme.primaryBg }} title="Primary Surface" />
                        <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: scheme.secondaryBg }} title="Secondary Tone" />
                        <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: scheme.accent }} title="Accent Tone" />
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setColorScheme(scheme.id);
                        }}
                        className={`text-xs px-3 py-1.5 rounded-[3px] font-bold uppercase tracking-wider transition cursor-pointer ${
                          isSelected
                            ? 'bg-[#3C505C] text-white'
                            : 'bg-[#FAF5E8] text-[#1A1A1A] hover:bg-[#6C844C] hover:text-[#000000]'
                        }`}
                      >
                        {isSelected ? 'Selected' : 'Apply'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Component Preview Sandbox */}
          <div className="card-light-feature p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-gray-500" />
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#3C505C]">
                  Live UI Element Showcase (Using Current Selection)
                </h4>
              </div>
              <span className="text-[11px] text-gray-500">
                All buttons, headers, and borders across the entire app update automatically.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {/* Sample 1: Primary Action Button */}
              <div className="bg-[#FAF5E8] p-3.5 rounded-[4px] border border-[#9CACA7]/40 text-center flex flex-col justify-center items-center">
                <span className="text-[10px] text-gray-600 uppercase tracking-wider mb-2 font-semibold">Primary CTA Button</span>
                <button
                  className="btn-lofs-primary w-full text-xs px-4 py-2.5 font-bold uppercase tracking-wider"
                >
                  Book Tee Time Now
                </button>
              </div>

              {/* Sample 2: Dark Card with Accent Accoutrements */}
              <div className="bg-[#3C505C] p-3.5 rounded-[8px] border text-left flex flex-col justify-between" style={{ borderColor: `${activeScheme.accent}66` }}>
                <span className="text-[10px] uppercase tracking-wider font-bold" style={{ color: activeScheme.accent }}>
                  Championship Stat
                </span>
                <div className="text-white font-serif text-xl font-bold my-1">
                  72.4 Rating / 132 Slope
                </div>
                <span className="text-[11px] text-[#FAF5E8]">
                  Championship Gold Tees (6,427 yds)
                </span>
              </div>

              {/* Sample 3: Callout Notice */}
              <div className="lofs-callout flex flex-col justify-center">
                <span className="text-[10px] uppercase tracking-wider font-bold" style={{ color: activeScheme.accent }}>
                  Daily Course Status
                </span>
                <span className="text-xs font-bold text-[#1A1A1A] mt-1">
                  Carts 90-Degree Rule · Driving Range Open
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#FAF5E8] px-6 py-4 border-t border-[#9CACA7]/30 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-gray-600 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#6C844C]" />
            <span>
              Your preference is saved locally and will persist as you browse or reload the app.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setColorScheme('official-style-guide')}
              className="text-xs text-[#3C505C] hover:text-[#000000] underline font-bold cursor-pointer"
            >
              Reset to Official Style Guide
            </button>
            <button
              onClick={() => setIsPaletteModalOpen(false)}
              className="btn-primary-green text-xs"
            >
              Done & Return to App
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
