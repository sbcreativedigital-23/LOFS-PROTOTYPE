import React, { useState } from 'react';
import { ExternalLink, Sparkles, Clock, ShieldCheck, HeartHandshake, CheckCircle2, ChevronRight, X, Download, FileText } from 'lucide-react';
import { COURSE_INFO, STUDIO_INFO } from '../data/golfData';
import { CreativeTechLogo } from './CreativeTechLogo';

interface PitchDeckModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: string) => void;
  onOpenProposalDocs?: () => void;
  onOpenExecutiveBrief?: () => void;
}

export const PitchDeckModal: React.FC<PitchDeckModalProps> = ({ 
  isOpen, 
  onClose, 
  onNavigateTab: _onNavigateTab, 
  onOpenProposalDocs,
  onOpenExecutiveBrief 
}) => {
  const [activeSlide, setActiveSlide] = useState<'letter' | 'playbook' | 'comparison' | 'revenue' | 'rollout'>('letter');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#FAF5E8] border-2 border-[#6C844C] rounded-[14px] w-full max-w-5xl my-2 sm:my-8 overflow-hidden shadow-2xl flex flex-col max-h-[96vh] sm:max-h-[92vh]">
        {/* Header Bar - Deep Slate */}
        <div className="bg-[#2E3F49] text-white p-4 sm:p-6 border-b border-[#6C844C]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-[#6C844C] flex items-center justify-center bg-[#3C505C] shrink-0">
              <Sparkles className="w-5 h-5 text-[#6C844C]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-lg sm:text-2xl text-white">LOFS Golf Transformation Proposal</h3>
                <span className="text-[10px] font-sans uppercase font-bold tracking-widest bg-[#6C844C] text-[#000000] px-2 py-0.5 rounded-[4px]">
                  Board Ready
                </span>
              </div>
              <p className="text-xs font-sans text-gray-300">
                Prepared by <strong className="text-[#F9E6BF]">CreativeTech Studio</strong> for <strong className="text-[#F9E6BF]">Matt Meneghetti (PGA Head Pro)</strong> &amp; <strong className="text-[#F9E6BF]">Kelley</strong>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" title="CreativeTech Studio" className="hidden sm:inline-block">
              <CreativeTechLogo variant="badge" size="sm" />
            </a>
            {onOpenExecutiveBrief && (
              <button
                onClick={() => {
                  onClose();
                  onOpenExecutiveBrief();
                }}
                className="btn-primary-green text-xs"
              >
                <Download className="w-3.5 h-3.5 text-white" />
                <span>1-Click PDF Brief</span>
              </button>
            )}
            {onOpenProposalDocs && (
              <button
                onClick={() => {
                  onClose();
                  onOpenProposalDocs();
                }}
                className="hidden sm:inline-flex items-center gap-1.5 bg-[#3C505C] border border-[#6C844C] text-[#FAF5E8] hover:bg-[#344650] px-3 py-2 rounded-[4px] text-xs font-bold uppercase tracking-wider transition min-h-[48px] cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#F9E6BF]" />
                <span>All Documents</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 text-gray-300 hover:text-white rounded-[4px] hover:bg-white/10 transition cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="Close pitch modal"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#3C505C] border-b border-[#6C844C]/30 px-3 sm:px-6 py-2 flex overflow-x-auto gap-1.5 scrollbar-thin">
          <button
            onClick={() => setActiveSlide('letter')}
            className={`px-4 py-2 text-xs font-sans font-semibold rounded-[4px] transition min-h-[40px] whitespace-nowrap cursor-pointer ${activeSlide === 'letter' ? 'bg-[#2E3F49] text-white font-bold shadow-xs border border-white/20' : 'text-gray-200 hover:text-white'}`}
          >
            1. Personal Note to Matt &amp; Kelley
          </button>
          <button
            onClick={() => setActiveSlide('playbook')}
            className={`px-4 py-2 text-xs font-sans font-semibold rounded-[4px] transition min-h-[40px] whitespace-nowrap cursor-pointer ${activeSlide === 'playbook' ? 'bg-[#2E3F49] text-white font-bold shadow-xs border border-white/20' : 'text-gray-200 hover:text-white'}`}
          >
            2. Style Guide Governance
          </button>
          <button
            onClick={() => setActiveSlide('comparison')}
            className={`px-4 py-2 text-xs font-sans font-semibold rounded-[4px] transition min-h-[40px] whitespace-nowrap cursor-pointer ${activeSlide === 'comparison' ? 'bg-[#2E3F49] text-white font-bold shadow-xs border border-white/20' : 'text-gray-200 hover:text-white'}`}
          >
            3. 2004 vs. 2026 Comparison
          </button>
          <button
            onClick={() => setActiveSlide('revenue')}
            className={`px-4 py-2 text-xs font-sans font-semibold rounded-[4px] transition min-h-[40px] whitespace-nowrap cursor-pointer ${activeSlide === 'revenue' ? 'bg-[#2E3F49] text-white font-bold shadow-xs border border-white/20' : 'text-gray-200 hover:text-white'}`}
          >
            4. ROI &amp; Time Savings
          </button>
          <button
            onClick={() => setActiveSlide('rollout')}
            className={`px-4 py-2 text-xs font-sans font-semibold rounded-[4px] transition min-h-[40px] whitespace-nowrap cursor-pointer ${activeSlide === 'rollout' ? 'bg-[#2E3F49] text-white font-bold shadow-xs border border-white/20' : 'text-gray-200 hover:text-white'}`}
          >
            5. Zero-Disruption Rollout
          </button>
        </div>

        {/* Slide Content */}
        <div className="p-6 sm:p-10 overflow-y-auto flex-1 font-sans text-[#1A1A1A]">
          {activeSlide === 'letter' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="border-l-[3px] border-[#6C844C] pl-4 py-1">
                <span className="eyebrow-light text-[#5F5933]">A Message from a 30-Year Friend</span>
                <h4 className="font-serif text-2xl sm:text-3xl text-[#3C505C] mt-1 font-normal">
                  Why I Built This Working Prototype for You Both
                </h4>
              </div>

              <div className="card-light-feature p-6 text-sm text-gray-700 space-y-4">
                <div>
                  <p className="eyebrow-light text-[#5F5933] mb-1">
                    Dear Kelley &amp; Matt,
                  </p>
                  <p className="leading-relaxed">
                    As Kelley knows, we’ve been close friends for over 30 years. Over the last two decades, I’ve architected high-performance web systems, brand platforms, and digital strategies for organizations of all sizes.
                  </p>
                </div>

                <p className="leading-relaxed">
                  Every time I visit the current LOFS website, it strikes me that our <strong>championship 18-hole course, bentgrass greens, and winter TrackMan 4 simulator</strong> are trapped inside a 20-year-old ASP.NET webpage from 2004. You and your staff spend hours answering basic phone calls about frost delays and cart rules, while high-value opportunities like winter simulator bookings and corporate outings get lost.
                </p>

                <p className="leading-relaxed">
                  I built this complete interactive working prototype to show you what LOFS Golf Club <em>should</em> look and feel like in 2026. Everything here is grounded in the official <strong>LOFS Golf Club Digital Style Guide</strong>—using tokenized Deep Slate Lake (`#3C505C`), Fairway Green (`#6C844C`), and Canvas Sand (`#FAF5E8`).
                </p>

                <p className="leading-relaxed">
                  Through my firm, <strong>CreativeTech Studio</strong> (<a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="text-[#3C505C] underline font-bold">creativetech.studio</a>), I want to partner with you to present this to the LOFS POA board and give our golf operation the digital prestige, revenue, and time savings you both deserve.
                </p>

                <div className="pt-2 border-t border-[#9CACA7]/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div>
                    <p className="font-bold text-[#3C505C]">CreativeTech Studio · Strategy-First Digital Platforms</p>
                    <p className="text-xs text-gray-500">Crown Point / Northwest Indiana · 219-669-0042</p>
                  </div>
                  <a
                    href={STUDIO_INFO.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#3C505C] hover:underline flex items-center gap-1"
                  >
                    creativetech.studio <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Action Banner */}
              <div className="container-dark-accent p-6 rounded-[12px] flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                  <h5 className="font-serif text-lg text-white">Explore The Live Prototype</h5>
                  <p className="text-xs text-[#FAF5E8]">Click through the tabs above or explore the live views right on this page.</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveSlide('comparison')}
                    className="btn-primary-green text-xs"
                  >
                    See Comparison &rarr;
                  </button>
                  <button
                    onClick={onClose}
                    className="btn-secondary-ghost text-xs"
                  >
                    Return to Course View
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSlide === 'playbook' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="border-l-[3px] border-[#6C844C] pl-4 py-1">
                <span className="eyebrow-light text-[#5F5933]">Authoritative Playbook Governance</span>
                <h4 className="font-serif text-2xl sm:text-3xl text-[#3C505C] mt-1 font-normal">
                  Aligned with LOFS Digital Style Guide Guidelines
                </h4>
              </div>

              <div className="lofs-callout">
                <span className="eyebrow-light text-[#3C505C] block mb-1">
                  Narrative Chapter Arc
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1A1A1A]">
                  <div>Ch. 1 (Events): “Where LOFS Comes Together”</div>
                  <div>Ch. 2 (Clubs): “Where You Find Your People”</div>
                  <div className="font-bold text-[#3C505C]">Ch. 3 (Golf &amp; Rec): “The Rhythm of LOFS”</div>
                  <div>Ch. 4 (POA Governance): “How LOFS Stays Strong”</div>
                  <div className="sm:col-span-2">Ch. 5 (Utilities): “How LOFS Adapts &amp; Sustains”</div>
                </div>
              </div>

              <div className="card-light-feature p-6 space-y-4">
                <h5 className="font-sans font-semibold text-lg text-[#3C505C]">Design Directives Implemented in this Prototype:</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 bg-[#FAF5E8] rounded-[6px] border-l-2 border-[#3C505C]">
                    <strong className="block text-[#3C505C] mb-1">Web Aesthetics &amp; Layout Rules:</strong>
                    Luxury, high-tier editorial presentation with modern UI cards, text-light layouts eliminating cognitive overload and maximizing tee-time bookings.
                  </div>
                  <div className="p-3 bg-[#FAF5E8] rounded-[6px] border-l-2 border-[#6C844C]">
                    <strong className="block text-[#3C505C] mb-1">Tokenized Color Palette:</strong>
                    Deep Slate Lake (`#3C505C`), Fairway Green (`#6C844C`), Canvas Sand (`#FAF5E8` / `#F9E6BF`), and Pure White (`#FFFFFF`).
                  </div>
                  <div className="p-3 bg-[#FAF5E8] rounded-[6px] border-l-2 border-[#3C505C]">
                    <strong className="block text-[#3C505C] mb-1">Typography Constraints:</strong>
                    Editorial Serif H1 (48–56px Medium/Italic) &amp; H2 (28–36px Regular/Medium), paired with clean Sans-Serif H3 (18–22px Semi-Bold).
                  </div>
                  <div className="p-3 bg-[#FAF5E8] rounded-[6px] border-l-2 border-[#6C844C]">
                    <strong className="block text-[#3C505C] mb-1">Button &amp; Touch Standards:</strong>
                    Primary CTA buttons in `#6C844C`, dark text `#000000`, 4px border-radius, hover lift (`-2px`), and minimum 48px touch targets for mobile.
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSlide === 'comparison' && (
            <div className="space-y-6">
              <div className="text-center max-w-2xl mx-auto">
                <span className="eyebrow-light text-[#5F5933]">Head-to-Head Comparison</span>
                <h4 className="font-serif text-2xl sm:text-3xl text-[#3C505C] mt-1 font-normal">Current 2004 ASP.NET Site vs. Modern LOFS Sub-Site</h4>
                <p className="text-xs text-gray-600 mt-2">
                  See why the current setup is losing players and causing endless phone calls.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Current Site Card */}
                <div className="bg-red-50/50 border border-red-200 rounded-[14px] p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-bold text-red-600 uppercase tracking-wider">Current LOFS Website</span>
                      <h5 className="font-serif text-xl text-gray-900 mt-1">20-Year-Old Portal (2004)</h5>
                    </div>
                    <a
                      href={COURSE_INFO.oldWebsiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-red-700 underline flex items-center gap-1 font-medium"
                    >
                      View Current Live <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                  <ul className="space-y-3 text-xs text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">✕</span>
                      <span><strong>Zero Mobile Optimization:</strong> Text is microscopic on smartphones; players have to pinch and zoom to read rate sheets.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">✕</span>
                      <span><strong>No Interactive Booking:</strong> Golfers are forced to call the Pro Shop for every tee time, creating phone bottlenecks during peak hours.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">✕</span>
                      <span><strong>Simulator Hidden:</strong> The TrackMan 4 studio is buried in static text; golfers in Crown Point and Valpo don't even know it exists in winter.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold">✕</span>
                      <span><strong>Outdated PDF Downloads:</strong> Outings and leagues require downloading old PDF attachments that break on mobile devices.</span>
                    </li>
                  </ul>
                </div>

                {/* Proposed Site Card (Dark Accent Section Container) */}
                <div className="container-dark-accent p-6 rounded-[14px] shadow-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="eyebrow-dark text-[#F9E6BF]">Proposed Modern Redesign</span>
                      <h5 className="font-serif text-xl text-white mt-1">Elite 2026 Clubhouse Experience</h5>
                    </div>
                    <span className="text-[10px] bg-[#6C844C] text-[#000000] px-2 py-0.5 rounded-[4px] font-bold uppercase">
                      Style Guide Ready
                    </span>
                  </div>
                  <ul className="space-y-3 text-xs text-[#FAF5E8]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6C844C] shrink-0 mt-0.5" />
                      <span><strong>Instant Mobile Booking:</strong> Responsive, lightning-fast 60-second tee-time reservation engine that works on any phone.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6C844C] shrink-0 mt-0.5" />
                      <span><strong>Dedicated TrackMan Studio Showcase:</strong> Dedicated booking and winter league portal generating off-season cashflow.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6C844C] shrink-0 mt-0.5" />
                      <span><strong>Interactive 18-Hole Strategy Guide:</strong> Full yardages, visual hole flyovers, and pro tips highlighting Matt &amp; Kelley's expertise.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#6C844C] shrink-0 mt-0.5" />
                      <span><strong>Live Pro Shop Conditions:</strong> Matt or Kelley can update Stimp speed, cart rules, and pin position from a phone in 15 seconds.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeSlide === 'revenue' && (
            <div className="space-y-6">
              <div className="text-center max-w-2xl mx-auto">
                <span className="eyebrow-light text-[#5F5933]">Business Case for the POA &amp; Golf Shop</span>
                <h4 className="font-serif text-2xl sm:text-3xl text-[#3C505C] mt-1 font-normal">Tangible ROI &amp; Time Savings for Staff</h4>
                <p className="text-xs text-gray-600 mt-2">
                  How this sub-site directly saves Matt and Kelley time while generating high-margin revenue.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card-light-feature p-6 shadow-sm">
                  <div className="w-10 h-10 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center mb-4 border border-[#6C844C]">
                    <Clock className="w-5 h-5 text-[#6C844C]" />
                  </div>
                  <h5 className="font-sans font-semibold text-lg text-[#3C505C] mb-2">Eliminate 15+ Hours of Phone Tag Weekly</h5>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    By providing self-service tee times, daily cart rules (90° vs Path Only), stimp meter status, and 19th Hole hours online, phone calls drop by up to 60%, allowing staff to focus on players in the shop.
                  </p>
                </div>

                <div className="card-light-feature p-6 shadow-sm">
                  <div className="w-10 h-10 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center mb-4 border border-[#6C844C]">
                    <span className="text-lg font-bold text-[#6C844C]">$</span>
                  </div>
                  <h5 className="font-sans font-semibold text-lg text-[#3C505C] mb-2">$15,000+ TrackMan Winter Lift</h5>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    A dedicated winter simulator portal with instant online booking fills empty weekday and evening hours from November through March, turning the quiet season into high-margin revenue.
                  </p>
                </div>

                <div className="card-light-feature p-6 shadow-sm">
                  <div className="w-10 h-10 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center mb-4 border border-[#6C844C]">
                    <ShieldCheck className="w-5 h-5 text-[#6C844C]" />
                  </div>
                  <h5 className="font-sans font-semibold text-lg text-[#3C505C] mb-2">Sponsorship &amp; Outing Lead Engine</h5>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Packaging tee-box sponsors ($350), scorecard sponsors ($750), and corporate outings ($1,200+) with digital intake forms generates qualified inbound leads directly into Kelley's inbox.
                  </p>
                </div>
              </div>

              <div className="lofs-callout text-xs text-[#1A1A1A] flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 text-[#6C844C] shrink-0 mt-0.5" />
                <p>
                  <strong>Designed to honor LOFS:</strong> This redesign doesn't change the culture of LOFS—it elevates it. Members still feel like family, and guests are blown away by the level of professionalism before they even set foot on the first tee.
                </p>
              </div>
            </div>
          )}

          {activeSlide === 'rollout' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="border-l-[3px] border-[#6C844C] pl-4 py-1">
                <span className="eyebrow-light text-[#5F5933]">Implementation Strategy</span>
                <h4 className="font-serif text-2xl sm:text-3xl text-[#3C505C] mt-1 font-normal">
                  How We Deploy This with Zero POA Disruption
                </h4>
              </div>

              <div className="space-y-4 text-xs text-[#1A1A1A]">
                <div className="flex gap-4 p-4 card-light-feature">
                  <div className="w-8 h-8 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-bold text-sm shrink-0 border border-[#6C844C]">1</div>
                  <div>
                    <h6 className="font-bold text-[#3C505C] text-sm mb-1">Presentation to Matt, Kelley &amp; POA Golf Committee</h6>
                    <p className="text-gray-600">Walk through this working prototype together. Review features, tweak phrasing, and ensure every hole description and rate matches 2026 LOFS operations.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 card-light-feature">
                  <div className="w-8 h-8 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-bold text-sm shrink-0 border border-[#6C844C]">2</div>
                  <div>
                    <h6 className="font-bold text-[#3C505C] text-sm mb-1">Seamless Subdomain or Direct Link Integration</h6>
                    <p className="text-gray-600">No need to rewrite the entire LOFS community HOA portal. We can host this modern experience at <code>golf.lofs.org</code> or link directly from the existing golf navigation button, preserving all existing member accounts.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 card-light-feature">
                  <div className="w-8 h-8 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-bold text-sm shrink-0 border border-[#6C844C]">3</div>
                  <div>
                    <h6 className="font-bold text-[#3C505C] text-sm mb-1">Staff Phone Control in 15 Seconds</h6>
                    <p className="text-gray-600">Matt and Kelley get a bookmark on their smartphones. Whenever frost delays occur, stimp speeds change, or cart rules shift, they tap three buttons and the entire membership sees the update instantly.</p>
                  </div>
                </div>
              </div>

              <div className="text-center pt-4">
                <button
                  onClick={onClose}
                  className="btn-primary-green inline-flex items-center gap-2"
                >
                  <span>Test the Live Sub-Site Prototype Now</span>
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="bg-[#FAF5E8] border-t border-[#9CACA7]/30 px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-2">
          <span>Prepared by Kelley's 30-Year Friend for Matt &amp; Kelley · Aligned with LOFS Digital Style Guide</span>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setActiveSlide(activeSlide === 'letter' ? 'playbook' : activeSlide === 'playbook' ? 'comparison' : activeSlide === 'comparison' ? 'revenue' : activeSlide === 'revenue' ? 'rollout' : 'letter')}
              className="text-[#3C505C] font-semibold hover:underline cursor-pointer"
            >
              Next Slide &rarr;
            </button>
            <button onClick={onClose} className="text-gray-600 hover:text-black font-medium cursor-pointer">Close Deck</button>
          </div>
        </div>
      </div>
    </div>
  );
};
