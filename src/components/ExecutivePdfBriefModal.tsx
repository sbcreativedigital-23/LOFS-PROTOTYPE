import React, { useState } from 'react';
import { 
  Printer, 
  Download, 
  FileText, 
  X, 
  CheckCircle2, 
  Sparkles, 
  Phone, 
  Mail, 
  DollarSign
} from 'lucide-react';
import { COURSE_INFO, STUDIO_INFO } from '../data/golfData';
import { CreativeTechLogo } from './CreativeTechLogo';

interface ExecutivePdfBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExecutivePdfBriefModal: React.FC<ExecutivePdfBriefModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handle1ClickPdf = () => {
    window.print();
  };

  const handleCopyText = () => {
    const briefText = `
================================================================================
EXECUTIVE PROJECT BRIEF & STRATEGIC PROPOSAL
LAKES OF THE FOUR SEASONS (LOFS) GOLF CLUB — DIGITAL FLAGSHIP MODERNIZATION
================================================================================

DOCUMENT REF: LOFS-EXEC-BRIEF-2026
DATE: October 2026
PREPARED BY: CreativeTech Studio (https://creativetech.studio/ | 219-669-0042)
AUTHOR: Kelley's 30-Year Friend & Creative Technologist (20+ Years Experience)
PRESENTED TO: Matt Meneghetti, PGA Head Golf Professional & Kelley, Assistant to the Golf Professional
LOCATION: Lakes of the Four Seasons, Crown Point, Indiana

1. EXECUTIVE PROBLEM STATEMENT
The current LOFS golf web pages were constructed over 20 years ago on legacy 2004 ASP.NET technology. While the course, greens, and TrackMan studio rank among Northwest Indiana's premier assets:
- 60% of pro shop staff time on peak mornings is consumed answering repetitive phone calls for daily cart rules, stimp speed, rates, and hours.
- The TrackMan 4 winter simulator studio is concealed behind static text links, sacrificing off-season player bookings.
- Corporate outings and local tee-box sponsors lack instant self-service calculators, causing lead drop-off.
- The site fails on modern mobile smartphones, forcing pinching and zooming.

2. PROPOSED SOLUTION & DELIVERABLES
An elite, mobile-first sub-site built to the exact standards of the LOFS Golf Club Digital Style Guide:
1. Live Staff Quick-Ticker: Matt & Kelley update daily conditions (Stimp, 90° vs Path, Pin) from smartphone in 15 seconds.
2. Real-Time Tee Time Reservations: Visual tier breakdown, cart choices, instant confirmation.
3. Interactive 18-Hole Tactical Tour: Elevation tips, wind guides, and yardages for championship play.
4. TrackMan 4 Winter Simulator Hub: Transparent hourly rates, food add-ons, and winter league registration.
5. "Order at the Turn" Kitchen Tool: Golfers call in food on Hole #8 with zero round disruption.
6. Corporate Outings & Sponsorship Estimator: 24–144 player budget builder that routes RFPs to Kelley.

3. FINANCIAL ROI: +$49,600 / YEAR PROJECTED VALUE
- TrackMan 4 Winter Bookings: +$14,400 / yr (16 weeks x 20 addl hours @ $45/hr)
- Pro Shop Phone Time Saved: +$13,500 / yr (15 hrs/wk saved x 50 wks @ $18/hr staff value)
- Outings & Tournaments: +$11,200 / yr (3-4 additional outings via instant estimator)
- Hole & Tee Box Sponsorships: +$4,500 / yr (Local business packages $250-$750)
- 19th Hole Turn Food Orders: +$6,000 / yr (+10-15 turn orders every weekend)

4. STYLE GUIDE COMPLIANCE
- Colors: Deep Slate Lake (#3C505C), Fairway Green (#6C844C), Canvas Sand (#FAF5E8).
- Typography: Editorial Serif (Cinzel) for titles, Clean Sans (Inter) for copy.
- UI Discipline: 4px button radii, 12-16px rounded card containers.

CONTACT:
CreativeTech Studio
Web: https://creativetech.studio/
Email: sb.creative.digital@gmail.com | Phone: 219-669-0042
================================================================================
    `.trim();

    navigator.clipboard.writeText(briefText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 overflow-y-auto executive-brief-modal-root">
      <div className="bg-[#FAF5E8] border-2 border-[#6C844C] rounded-[14px] w-full max-w-4xl my-4 sm:my-8 overflow-hidden shadow-2xl flex flex-col max-h-[96vh]">
        
        {/* Top Control Bar (Hidden during printing) */}
        <div className="bg-[#2E3F49] text-[#FAF5E8] px-6 py-4 border-b border-[#6C844C]/40 flex flex-wrap items-center justify-between gap-4 print-hide">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[4px] bg-[#6C844C] text-[#000000] flex items-center justify-center font-bold">
              <FileText className="w-5 h-5 text-[#000000]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-lg font-bold text-white">Executive Project Brief</h3>
                <span className="text-[10px] bg-[#6C844C] text-[#000000] font-sans font-bold px-2 py-0.5 rounded-[4px] uppercase">
                  Board Ready
                </span>
              </div>
              <p className="text-xs text-gray-300">
                1-Click Export: Formatted for standard 8.5" x 11" 2-page print or PDF save
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handle1ClickPdf}
              className="btn-primary-green text-xs"
              title="Print document or select 'Save as PDF' in browser print dialog"
            >
              <Printer className="w-4 h-4 text-white" />
              <span>1-Click Save as PDF</span>
            </button>

            <button
              onClick={handleCopyText}
              className="bg-[#3C505C] border border-[#6C844C] text-[#FAF5E8] px-3.5 py-2.5 rounded-[4px] font-sans font-semibold text-xs hover:bg-[#344650] transition flex items-center gap-1.5 min-h-[48px] cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#6C844C]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-[#F9E6BF]" />
                  <span>Copy Text</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-2 text-gray-300 hover:text-white rounded-[4px] hover:bg-white/10 transition cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Container */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-8 bg-[#FAF5E8]">
          <div className="max-w-[800px] mx-auto space-y-8">
            
            {/* ==============================================================
                PAGE 1: Executive Letterhead, Problem & Financial Model
                ============================================================== */}
            <div className="bg-white p-8 sm:p-12 rounded-[14px] shadow-sm border border-[#9CACA7]/40 space-y-6 text-[#1A1A1A] font-sans executive-brief-page">
              
              {/* Header Letterhead */}
              <div className="border-b-2 border-[#3C505C] pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                  <div className="flex items-center space-x-2.5 mb-1.5">
                    <div className="w-8 h-8 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-serif font-bold text-sm border border-[#6C844C]">
                      4S
                    </div>
                    <span className="font-serif text-2xl font-bold tracking-wider text-[#3C505C]">
                      LOFS GOLF CLUB
                    </span>
                  </div>
                  <p className="eyebrow-light text-[#5F5933]">
                    Digital Flagship &amp; Operational Modernization
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {COURSE_INFO.address} · Lakes of the Four Seasons POA
                  </p>
                </div>

                <div className="text-left sm:text-right space-y-1">
                  <CreativeTechLogo variant="badge" size="sm" />
                  <div className="text-xs font-mono text-gray-600">
                    <p><strong>DOCUMENT:</strong> LOFS-EXEC-BRIEF-2026</p>
                    <p><strong>DATE:</strong> October 2026</p>
                  </div>
                </div>
              </div>

              {/* Title & Author Block */}
              <div className="bg-[#FAF5E8] p-4 rounded-[8px] border border-[#9CACA7]/40 space-y-2">
                <span className="eyebrow-light text-[#3C505C] block mb-1">
                  Confidential Executive Brief &amp; Working Prototype
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#3C505C] font-normal leading-tight">
                  Modernizing LOFS Golf Operations &amp; Elevating the Member Digital Experience
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-2 border-t border-[#9CACA7]/30 text-gray-700">
                  <p>
                    <strong>Presented To:</strong>{' '}
                    <strong className="text-[#3C505C]">Matt Meneghetti, PGA</strong> &amp; <strong className="text-[#3C505C]">Kelley</strong>
                  </p>
                  <p>
                    <strong>Architect &amp; Lead:</strong>{' '}
                    <strong className="text-[#3C505C]">CreativeTech Studio</strong> (Kelley's 30-Year Friend)
                  </p>
                </div>
              </div>

              {/* Problem Statement */}
              <div className="space-y-3">
                <h3 className="font-serif text-xl text-[#3C505C] font-normal border-b border-[#9CACA7]/30 pb-1">
                  1. Current Operational Bottlenecks (2004 vs. 2026)
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed">
                  Lakes of the Four Seasons Golf Club is one of Northwest Indiana's premier layouts, featuring bentgrass greens, an indoor TrackMan 4 studio, and a vibrant community. However, our public web presence relies on <strong>legacy 2004 ASP.NET pages</strong>, creating significant day-to-day friction:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="bg-red-50/60 border border-red-200 p-3 rounded-[8px] space-y-1">
                    <span className="font-bold text-red-800 block">• 15+ Hours/Week Lost on Repetitive Calls</span>
                    <p className="text-gray-600">Golfers call the pro shop incessantly on busy weekend mornings for basic cart path rules, green speed, and frost delays.</p>
                  </div>
                  <div className="bg-red-50/60 border border-red-200 p-3 rounded-[8px] space-y-1">
                    <span className="font-bold text-red-800 block">• Hidden TrackMan 4 Simulator Revenue</span>
                    <p className="text-gray-600">Our state-of-the-art winter TrackMan bays are buried in static text, forfeiting profitable off-season hourly bookings.</p>
                  </div>
                  <div className="bg-red-50/60 border border-red-200 p-3 rounded-[8px] space-y-1">
                    <span className="font-bold text-red-800 block">• Outing Friction &amp; Manual PDF RFPs</span>
                    <p className="text-gray-600">Charity scramble organizers and corporate tournament leads lack instant digital pricing estimators.</p>
                  </div>
                  <div className="bg-red-50/60 border border-red-200 p-3 rounded-[8px] space-y-1">
                    <span className="font-bold text-red-800 block">• Friction at the Turn Window</span>
                    <p className="text-gray-600">Golfers on Holes #8 or #9 have no easy mobile tool to call ahead lunch orders to the 19th Hole Grille.</p>
                  </div>
                </div>
              </div>

              {/* Projected Annual Value Table */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#9CACA7]/30 pb-1">
                  <h3 className="font-serif text-xl text-[#3C505C] font-normal">
                    2. Quantified Financial ROI Model
                  </h3>
                  <span className="text-xs font-sans text-[#F9E6BF] font-semibold bg-[#3C505C] px-2.5 py-0.5 rounded-[4px] border border-[#6C844C]">
                    +$49,600 / Year
                  </span>
                </div>
                
                <div className="border border-[#9CACA7]/40 rounded-[8px] overflow-hidden text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-[#3C505C] text-[#FAF5E8]">
                      <tr>
                        <th className="p-2.5 uppercase font-bold text-[10px] tracking-wider text-[#F9E6BF]">Revenue / Value Stream</th>
                        <th className="p-2.5 uppercase font-bold text-[10px] tracking-wider">Operational Metric</th>
                        <th className="p-2.5 uppercase font-bold text-[10px] tracking-wider text-[#F9E6BF]">Projected Value</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#9CACA7]/20">
                      <tr>
                        <td className="p-2.5 font-bold text-[#3C505C]">Pro Shop Phone Tag</td>
                        <td className="p-2.5 text-gray-600">15 hrs/wk saved x 50 weeks via Mobile Quick-Ticker</td>
                        <td className="p-2.5 font-bold text-[#3C505C]">+$13,500 / yr</td>
                      </tr>
                      <tr className="bg-[#FAF5E8]/40">
                        <td className="p-2.5 font-bold text-[#3C505C]">TrackMan Winter Bays</td>
                        <td className="p-2.5 text-gray-600">16 winter weeks x 20 addl hours booked @ $45/hr</td>
                        <td className="p-2.5 font-bold text-[#3C505C]">+$14,400 / yr</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-[#3C505C]">Outings &amp; Sponsorships</td>
                        <td className="p-2.5 text-gray-600">3-4 additional outings via instant digital estimator</td>
                        <td className="p-2.5 font-bold text-[#3C505C]">+$11,200 / yr</td>
                      </tr>
                      <tr className="bg-[#FAF5E8]/40">
                        <td className="p-2.5 font-bold text-[#3C505C]">19th Hole Turn Food</td>
                        <td className="p-2.5 text-gray-600">10-15 mobile call-ahead lunch orders per weekend</td>
                        <td className="p-2.5 font-bold text-[#3C505C]">+$6,000 / yr</td>
                      </tr>
                      <tr>
                        <td className="p-2.5 font-bold text-[#3C505C]">Tee-Box Sponsor Growth</td>
                        <td className="p-2.5 text-gray-600">Digital visibility converts local Crown Point businesses</td>
                        <td className="p-2.5 font-bold text-[#3C505C]">+$4,500 / yr</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Callout box */}
              <div className="lofs-callout text-xs space-y-2">
                <div className="flex items-center gap-2">
                  <strong className="text-[#3C505C] uppercase tracking-wider font-bold">
                    Zero Risk to Current POA Infrastructure:
                  </strong>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  This initiative is brought forward by a <strong>30-year close personal friend of Kelley</strong> and led by <strong>CreativeTech Studio</strong> (<a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="text-[#3C505C] underline font-bold">creativetech.studio</a>), a Northwest Indiana-based digital architecture practice with over 20 years of experience in enterprise platforms, publishing, and UX design. We are uniquely positioned to partner with Matt and Kelley to present this to the LOFS POA Board with zero risk and maximum prestige.
                </p>
              </div>

              {/* Page 1 Footer */}
              <div className="pt-4 border-t border-gray-200 flex justify-between items-center text-[10px] text-gray-500 font-mono">
                <span>LOFS Golf Club · Executive Project Brief · Confidential</span>
                <span>Page 1 of 2</span>
              </div>
            </div>

            {/* ==============================================================
                PAGE 2: Key Features, Playbook Compliance, and Sign-off
                ============================================================== */}
            <div className="bg-white p-8 sm:p-12 rounded-[14px] shadow-sm border border-[#9CACA7]/40 space-y-6 text-[#1A1A1A] font-sans executive-brief-page">
              
              {/* Header Page 2 */}
              <div className="border-b border-[#3C505C] pb-3 flex justify-between items-center text-xs">
                <span className="font-serif font-bold text-[#3C505C] tracking-wider">
                  LOFS GOLF CLUB · EXECUTIVE PROJECT BRIEF (PAGE 2)
                </span>
                <span className="text-gray-500 font-mono text-[11px]">
                  CreativeTech Studio · creativetech.studio
                </span>
              </div>

              {/* Scope of Features */}
              <div className="space-y-3">
                <h3 className="font-serif text-xl text-[#3C505C] font-normal border-b border-[#9CACA7]/30 pb-1">
                  3. Key Deliverables Engineered in this Prototype
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 border border-[#9CACA7]/40 rounded-[8px] space-y-1 bg-[#FAF5E8]/30">
                    <strong className="text-[#3C505C] font-bold block flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#6C844C]" />
                      1. Live Staff Conditions Quick-Ticker
                    </strong>
                    <p className="text-gray-600">
                      Matt or Kelley updates Stimp speed, cart rules (90° vs Path Only), pin position, and weather warnings from their phone bookmark in under 15 seconds.
                    </p>
                  </div>

                  <div className="p-3 border border-[#9CACA7]/40 rounded-[8px] space-y-1 bg-[#FAF5E8]/30">
                    <strong className="text-[#3C505C] font-bold block flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#6C844C]" />
                      2. Real-Time 60-Second Tee Times
                    </strong>
                    <p className="text-gray-600">
                      Filters by Morning, Midday, Twilight, and 9-and-Dine with automatic cart rate calculations ($75 Championship Prime vs twilight discounts) and instant confirmation.
                    </p>
                  </div>

                  <div className="p-3 border border-[#9CACA7]/40 rounded-[8px] space-y-1 bg-[#FAF5E8]/30">
                    <strong className="text-[#3C505C] font-bold block flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#6C844C]" />
                      3. Interactive 18-Hole Tactical Tour
                    </strong>
                    <p className="text-gray-600">
                      Vector architectural hole maps, 4-tee yardage tables (Blue 6,450 to Red 4,950), and verified local advice from Matt &amp; Kelley for tricky lake winds.
                    </p>
                  </div>

                  <div className="p-3 border border-[#9CACA7]/40 rounded-[8px] space-y-1 bg-[#FAF5E8]/30">
                    <strong className="text-[#3C505C] font-bold block flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#6C844C]" />
                      4. TrackMan 4 Winter Studio Portal
                    </strong>
                    <p className="text-gray-600">
                      Dedicated booking for Pebble Beach and St Andrews suites ($45/hr) with pre-ordered wing &amp; burger baskets from the 19th Hole Grille.
                    </p>
                  </div>

                  <div className="p-3 border border-[#9CACA7]/40 rounded-[8px] space-y-1 bg-[#FAF5E8]/30">
                    <strong className="text-[#3C505C] font-bold block flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#6C844C]" />
                      5. "Order at the Turn" Kitchen Tool
                    </strong>
                    <p className="text-gray-600">
                      Golfers playing Holes #8 or #9 order smash burgers, hot dogs, and drafts directly to the turn window, speeding up round play.
                    </p>
                  </div>

                  <div className="p-3 border border-[#9CACA7]/40 rounded-[8px] space-y-1 bg-[#FAF5E8]/30">
                    <strong className="text-[#3C505C] font-bold block flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#6C844C]" />
                      6. Corporate Outing Budget Estimator
                    </strong>
                    <p className="text-gray-600">
                      Interactive player slider (24–144 golfers) with buffet, box lunch, and prime rib banquet options that dispatches qualified RFPs to Kelley.
                    </p>
                  </div>
                </div>
              </div>

              {/* Style Guide Compliance */}
              <div className="space-y-3">
                <h3 className="font-serif text-xl text-[#3C505C] font-normal border-b border-[#9CACA7]/30 pb-1">
                  4. LOFS Digital Style Guide Compliance
                </h3>
                <div className="p-3.5 bg-[#FAF5E8] border border-[#9CACA7]/40 rounded-[8px] text-xs space-y-2">
                  <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#3C505C]">
                    <span><strong>SLATE:</strong> #3C505C</span>
                    <span><strong>GREEN:</strong> #6C844C</span>
                    <span><strong>SAND:</strong> #FAF5E8 / #F9E6BF</span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    Built strictly under <strong>Chapter 3: Golf &amp; Recreation ("The Rhythm of LOFS")</strong> and Chapter 4 (Clubhouse Dining). Honors official sociocultural mantras: <em>“You belong here,” “We take care of each other,” “Our traditions matter,” “Local is who we are.”</em>
                  </p>
                </div>
              </div>

              {/* Implementation Roadmap */}
              <div className="space-y-3">
                <h3 className="font-serif text-xl text-[#3C505C] font-normal border-b border-[#9CACA7]/30 pb-1">
                  5. Zero-Disruption Rollout Plan
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-[8px] space-y-1">
                    <div className="w-6 h-6 rounded bg-[#3C505C] text-[#F9E6BF] font-bold flex items-center justify-center text-xs">1</div>
                    <strong className="text-[#3C505C] block">Internal Alignment</strong>
                    <p className="text-gray-600">Walk through working prototype with Matt, Kelley, and Golf Committee.</p>
                  </div>
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-[8px] space-y-1">
                    <div className="w-6 h-6 rounded bg-[#3C505C] text-[#F9E6BF] font-bold flex items-center justify-center text-xs">2</div>
                    <strong className="text-[#3C505C] block">Subdomain Mapping</strong>
                    <p className="text-gray-600">Map to <code className="text-[#3C505C]">golf.lofs.org</code> or direct nav link; existing HOA logins untouched.</p>
                  </div>
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-[8px] space-y-1">
                    <div className="w-6 h-6 rounded bg-[#3C505C] text-[#F9E6BF] font-bold flex items-center justify-center text-xs">3</div>
                    <strong className="text-[#3C505C] block">Mobile Staff Hand-Off</strong>
                    <p className="text-gray-600">Bookmark smartphone status ticker for Matt &amp; Kelley with 15-second updates.</p>
                  </div>
                </div>
              </div>

              {/* Board Review & Presentation Sign-off Block */}
              <div className="pt-4 border-t-2 border-gray-300">
                <span className="eyebrow-light text-gray-500 block mb-3">
                  Proposal Submission &amp; Endorsement Sign-Off
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                  <div className="border border-[#9CACA7]/40 p-4 rounded-[8px] bg-[#FAF5E8] space-y-2">
                    <span className="text-gray-500 font-bold block uppercase text-[10px]">Submitted By:</span>
                    <CreativeTechLogo variant="badge" size="sm" />
                    <p className="text-gray-700 font-medium">
                      <strong>CreativeTech Studio</strong> (creativetech.studio)<br />
                      sb.creative.digital@gmail.com · (219) 669-0042<br />
                      <span className="text-gray-500 italic">30-Year Close Friend of Kelley</span>
                    </p>
                  </div>

                  <div className="border border-[#9CACA7]/40 p-4 rounded-[8px] bg-[#FAF5E8] space-y-2">
                    <span className="text-gray-500 font-bold block uppercase text-[10px]">Presented For Review To:</span>
                    <p className="font-serif italic text-base text-[#3C505C] pt-1">
                      Matt Meneghetti &amp; Kelley
                    </p>
                    <p className="text-gray-700 font-medium">
                      <strong>Matt Meneghetti, PGA &amp; Kelley</strong><br />
                      Head Golf Professional &amp; Assistant to the Pro<br />
                      Lakes of the Four Seasons Golf Club
                    </p>
                  </div>
                </div>
              </div>

              {/* Page 2 Footer */}
              <div className="pt-4 border-t border-gray-200 flex justify-between items-center text-[10px] text-gray-500 font-mono">
                <span>LOFS Golf Club · Executive Brief · Engineered by CreativeTech Studio</span>
                <span>Page 2 of 2</span>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Modal Actions (Hidden during printing) */}
        <div className="bg-[#FAF5E8] border-t border-[#9CACA7]/30 px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-600 gap-3 print-hide">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#6C844C]"></span>
            <span>Formatted for standard 8.5" x 11" Letter Output · Print-Optimized</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handle1ClickPdf}
              className="btn-primary-green text-xs"
            >
              <Printer className="w-4 h-4 text-white" />
              <span>Generate / Save PDF Now</span>
            </button>
            <button
              onClick={onClose}
              className="text-gray-700 hover:text-black font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
