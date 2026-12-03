import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Printer, 
  CheckCircle2, 
  X, 
  Sparkles, 
  Phone, 
  Mail, 
  Globe, 
  AlertCircle
} from 'lucide-react';
import { COURSE_INFO, STUDIO_INFO } from '../data/golfData';
import { CreativeTechLogo } from './CreativeTechLogo';
import { generateExecutiveProjectBriefPdf } from '../utils/generateExecutivePdf';

interface ExecutiveProjectBriefModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPitchDeck?: () => void;
  onOpenProposalDocs?: () => void;
}

export const ExecutiveProjectBriefModal: React.FC<ExecutiveProjectBriefModalProps> = ({
  isOpen,
  onClose,
  onOpenPitchDeck,
  onOpenProposalDocs
}) => {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  if (!isOpen) return null;

  const handleDownloadPdf = () => {
    setDownloading(true);
    try {
      generateExecutiveProjectBriefPdf();
    } catch (err) {
      console.error('Error generating PDF:', err);
    } finally {
      setTimeout(() => setDownloading(false), 1200);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const briefText = `
================================================================================
EXECUTIVE PROJECT BRIEF: LOFS GOLF CLUB DIGITAL FLAGSHIP REDESIGN
================================================================================
Prepared By: CreativeTech Studio (https://creativetech.studio/ | 219-669-0042)
Author: Creative Technologist (Kelley's 30-Year Friend, 20+ Years Digital Architecture)
Prepared For: Matt Meneghetti, PGA Head Golf Professional & Kelley, Assistant to the Golf Pro
Community: Lakes of the Four Seasons POA, Crown Point, Indiana
Date: October 2026 | Confidential Project Brief

1. EXECUTIVE SUMMARY & STRATEGIC PURPOSE
LOFS Golf Club boasts a premier 18-hole championship course, bentgrass greens, and an indoor TrackMan 4 studio. However, its public-facing digital presence relies on legacy 2004 ASP.NET pages. This creates severe staff friction, conceals prime high-margin amenities, and fails to reflect the prestige of Lakes of the Four Seasons. CreativeTech Studio has engineered a complete, interactive, mobile-optimized digital flagship prototype—fully aligned with the official LOFS Golf Club Digital Style Guide—designed to deploy seamlessly with zero POA disruption.

2. CORE BOTTLENECKS & ENGINEERED SOLUTIONS
- Bottleneck: 15+ Staff Phone Hours/Week answering cart rules, frost delays, and stimpmeter speed.
  Solution: 15-Second Mobile Staff Quick-Ticker (Matt & Kelley update daily conditions in two taps).
- Bottleneck: TrackMan 4 Winter Studio buried in static text, forfeiting off-season bookings.
  Solution: Dedicated TrackMan Simulator Hub with live rates, winter league schedules, and 1-tap bookings.
- Bottleneck: Outdated Outing PDFs requiring manual quote calculations.
  Solution: Interactive Outing & Tournament Estimator with digital hole sponsor packages.
- Bottleneck: Friction at the Turn (Dining) while golfers finish hole 8 or 9.
  Solution: Mobile 19th Hole Turn Menu with instant call-ahead ordering for quick pick-up.

3. STYLE GUIDE COMPLIANCE
- Palette: Deep Slate Lake (#3C505C), Fairway Green (#6C844C), Canvas Sand (#FAF5E8).
- Tagline: "Play where you live. Live where you play."
- Narrative Spine: Chapter 3: Golf & Recreation ("The Rhythm of LOFS").
- UI Discipline: 4px button radii, 12-16px container cards, editorial serif headlines.

4. PROJECTED ANNUAL VALUE CREATED ($49,600 / YEAR)
- TrackMan 4 Winter Simulator Bookings: +$14,400 / yr
- Pro Shop Phone Hours Recovered (750 hrs): +$13,500 / yr value
- Corporate Outings & Tournaments (3-4 events): +$11,200 / yr
- Tee Box & Hole Sponsorships: +$4,500 / yr
- 19th Hole Turn-Dining Sales: +$6,000 / yr
TOTAL PROJECTED ANNUAL VALUE: +$49,600 / year

5. TECHNICAL ARCHITECTURE & ZERO POA DISRUPTION
- Zero POA Disruption: Deploys at golf.lofs.org or via clean direct link with no database interference.
- Ultra-Fast: Sub-second load times on mobile devices across the course.
- Mobile-First: Built for the 82% of golfers who access tee times on smartphones.

CONTACT & PRESENTATION:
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#FAF5E8] border-2 border-[#6C844C] rounded-[14px] w-full max-w-5xl my-4 sm:my-8 overflow-hidden shadow-2xl flex flex-col max-h-[94vh]">
        {/* Top Header Bar */}
        <div className="bg-[#2E3F49] text-white p-5 sm:p-6 border-b border-[#6C844C]/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-[4px] border border-[#6C844C] flex items-center justify-center bg-[#3C505C] text-[#F9E6BF] shrink-0 shadow-md">
              <FileText className="w-6 h-6 text-[#6C844C]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-serif text-xl sm:text-2xl text-white font-medium">
                  1-Click Executive PDF / Project Brief
                </h2>
                <span className="text-[10px] font-sans uppercase font-bold tracking-widest bg-[#6C844C] text-[#000000] px-2.5 py-0.5 rounded-[4px]">
                  Board Ready
                </span>
              </div>
              <p className="text-xs font-sans text-gray-300 mt-1">
                LOFS Golf Course Digital Redesign Project · Prepared by <strong className="text-[#F9E6BF]">CreativeTech Studio</strong> for <strong className="text-[#F9E6BF]">Matt &amp; Kelley</strong>
              </p>
            </div>
          </div>

          {/* Quick Action Header Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 self-end md:self-auto">
            {/* Primary 1-Click Download PDF */}
            <button
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="btn-primary-green text-xs"
              title="Download 2-Page Executive PDF directly to your device"
            >
              <Download className="w-4 h-4 text-white" />
              <span>{downloading ? 'Generating PDF...' : '1-Click Download PDF'}</span>
            </button>

            {/* Print Document */}
            <button
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#3C505C] border border-[#6C844C] text-[#FAF5E8] hover:bg-[#344650] px-3.5 py-2.5 rounded-[4px] text-xs font-bold uppercase tracking-wider transition min-h-[48px] cursor-pointer"
              title="Print Brief or Save via Browser Dialog"
            >
              <Printer className="w-4 h-4 text-[#F9E6BF]" />
              <span>Print Brief</span>
            </button>

            {/* Close Modal */}
            <button
              onClick={onClose}
              className="p-2 text-gray-300 hover:text-white rounded-[4px] hover:bg-white/10 transition min-h-[42px] min-w-[42px] flex items-center justify-center cursor-pointer"
              aria-label="Close Project Brief"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Secondary Navigation & Metadata Bar */}
        <div className="bg-[#3C505C] border-b border-[#6C844C]/30 px-5 sm:px-6 py-2.5 flex flex-wrap justify-between items-center gap-3 text-xs font-sans text-gray-200">
          <div className="flex items-center gap-3">
            <a
              href={STUDIO_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-90 transition flex items-center gap-1.5"
            >
              <CreativeTechLogo variant="badge" size="sm" />
            </a>
            <span className="text-gray-400 hidden sm:inline">|</span>
            <span className="hidden sm:inline">
              Author: <strong className="text-white">CreativeTech Studio</strong> (Kelley's 30-Year Friend)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 text-xs text-[#FAF5E8] bg-[#2E3F49] border border-[#6C844C]/50 hover:bg-[#3C505C] px-3 py-1.5 rounded-[4px] transition font-medium cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6C844C]" />
                  <span className="text-[#F9E6BF]">Brief Copied!</span>
                </>
              ) : (
                <>
                  <FileText className="w-3.5 h-3.5 text-[#F9E6BF]" />
                  <span>Copy Brief Text</span>
                </>
              )}
            </button>

            {onOpenPitchDeck && (
              <button
                onClick={() => {
                  onClose();
                  onOpenPitchDeck();
                }}
                className="inline-flex items-center gap-1 text-xs text-[#F9E6BF] hover:underline px-2 py-1 font-semibold cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-[#6C844C]" />
                Slide Deck &rarr;
              </button>
            )}

            {onOpenProposalDocs && (
              <button
                onClick={() => {
                  onClose();
                  onOpenProposalDocs();
                }}
                className="inline-flex items-center gap-1 text-xs text-gray-300 hover:text-white hover:underline px-2 py-1 cursor-pointer"
              >
                Full Proposal Dossier &rarr;
              </button>
            )}
          </div>
        </div>

        {/* Modal Scrollable Content: High-Fidelity Executive Brief */}
        <div className="p-6 sm:p-10 overflow-y-auto flex-1 font-sans text-[#1A1A1A] space-y-8 bg-white">
          {/* Executive Letterhead */}
          <div className="border-b-2 border-[#3C505C] pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <div className="flex items-center space-x-2.5 mb-1.5">
                <div className="w-8 h-8 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-serif font-bold text-sm shadow-sm border border-[#6C844C]">
                  4S
                </div>
                <span className="font-serif text-2xl font-bold tracking-wider text-[#3C505C]">LOFS GOLF CLUB</span>
              </div>
              <p className="eyebrow-light text-[#5F5933]">
                Digital Flagship &amp; Course Experience Redesign Brief
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                {COURSE_INFO.address} · Lakes of the Four Seasons POA
              </p>
            </div>

            <div className="text-left sm:text-right space-y-1">
              <a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="inline-block">
                <CreativeTechLogo variant="badge" size="sm" />
              </a>
              <div className="text-xs font-mono text-gray-600">
                <p><strong>DOC REF:</strong> LOFS-EXEC-BRIEF-2026</p>
                <p><strong>DATE:</strong> October 2026</p>
              </div>
            </div>
          </div>

          {/* Quick 1-Click Banner inside Document (Light Feature Card Container) */}
          <div className="card-light-feature p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#6C844C] animate-pulse"></span>
                <span className="eyebrow-light text-[#3C505C]">
                  1-Click Ready: Executive 2-Page PDF
                </span>
              </div>
              <p className="text-xs text-gray-600">
                Formatted with high-resolution vector typography, financial tables, and sign-off blocks for the POA Board.
              </p>
            </div>
            <button
              onClick={handleDownloadPdf}
              className="btn-primary-green shrink-0 text-xs"
            >
              <Download className="w-3.5 h-3.5 text-white" />
              <span>Download PDF File</span>
            </button>
          </div>

          {/* SECTION 1: Strategic Need & Executive Summary */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 border-b border-[#9CACA7]/30 pb-2">
              <span className="eyebrow-light text-[#5F5933]">Section 1</span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#3C505C] font-normal">
                Executive Summary: Why Redesign Now?
              </h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              Lakes of the Four Seasons Golf Club is one of Northwest Indiana's true hidden gems: a championship 18-hole parkland layout, bentgrass greens, a full-service 19th Hole Grille, and a high-tech TrackMan 4 indoor winter simulator studio.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              However, our current public web presence dates back to <strong>2004 (ASP.NET architecture)</strong>. While the golf course and clubhouse have continually evolved, the website remains static, difficult to navigate on smartphones, and disconnected from pro shop operations. 
            </p>
            <div className="lofs-callout text-xs text-gray-800 leading-relaxed">
              <strong>The Opportunity:</strong> By deploying a modern, lightweight digital flagship sub-site—architected by <strong>CreativeTech Studio</strong> (Kelley's 30-year friend with 20+ years of digital engineering leadership)—LOFS can eliminate pro shop phone congestion, unlock $49,000+ in annual revenue, and present a world-class public image that matches our community's lifestyle.
            </div>
          </section>

          {/* SECTION 2: Pain Points vs Engineered Solutions */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 border-b border-[#9CACA7]/30 pb-2">
              <span className="eyebrow-light text-[#5F5933]">Section 2</span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#3C505C] font-normal">
                Operational Bottlenecks vs. Engineered Solutions
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-red-50/60 border border-red-200 rounded-[8px] p-4 space-y-2">
                <div className="flex items-center gap-2 text-red-800 font-bold uppercase tracking-wider">
                  <AlertCircle className="w-4 h-4 text-red-600" />
                  <span>The Legacy Bottlenecks</span>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-600 font-bold">•</span>
                    <span><strong>15+ Hours/Week Lost on Phone Calls:</strong> Matt &amp; Kelley spend valuable pro shop time answering repetitive questions about cart rules, frost delays, and stimpmeter speed.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-600 font-bold">•</span>
                    <span><strong>Concealed TrackMan 4 Studio:</strong> The winter simulator is hidden in dense static text, costing LOFS thousands in off-season hourly bookings.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-600 font-bold">•</span>
                    <span><strong>Friction in Outings &amp; Sponsorships:</strong> Corporate event planners and local businesses have no self-service cost estimators or tier visibility.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-red-600 font-bold">•</span>
                    <span><strong>Turn-Dining Bottleneck:</strong> Golfers on the 8th green cannot easily access the 19th Hole menu or phone number for quick lunch turnarounds.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-emerald-50/60 border border-emerald-200 rounded-[8px] p-4 space-y-2">
                <div className="flex items-center gap-2 text-[#3C505C] font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4 text-[#6C844C]" />
                  <span>The 2026 Engineered Redesign</span>
                </div>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#6C844C] font-bold">✓</span>
                    <span><strong>15-Second Mobile Staff Quick-Ticker:</strong> Matt or Kelley can update daily course status, cart paths, and green speed in two taps right from their smartphones.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#6C844C] font-bold">✓</span>
                    <span><strong>Dedicated TrackMan Simulator Hub:</strong> Clear hourly rates, winter league schedules, and 1-tap booking inquiries front-and-center.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#6C844C] font-bold">✓</span>
                    <span><strong>Interactive Outings &amp; Sponsors Tool:</strong> Instant quote calculator for 36 to 144 players and showcase for hole sponsors ($250–$1,500).</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-[#6C844C] font-bold">✓</span>
                    <span><strong>Mobile "Order at the Turn" Menu:</strong> 1-tap call-in with popular golfer combos, maximizing food and beverage turnover without slowing play.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* SECTION 3: Official Style Guide Adherence */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 border-b border-[#9CACA7]/30 pb-2">
              <span className="eyebrow-light text-[#5F5933]">Section 3</span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#3C505C] font-normal">
                Official Digital Style Guide Compliance
              </h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              This redesign is not a generic website template. It was built strictly following the guidelines set forth in the official <strong>Lakes of the Four Seasons Digital Web Style Guide</strong>:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
              <div className="bg-[#FAF5E8] border border-[#9CACA7]/50 p-3.5 rounded-[8px] space-y-1">
                <span className="font-bold text-[#3C505C] uppercase tracking-wider block">1. Color Palette</span>
                <p className="text-gray-600">Deep Slate Lake (#3C505C), Fairway Green (#6C844C), and Canvas Sand (#FAF5E8 / #F9E6BF).</p>
              </div>
              <div className="bg-[#FAF5E8] border border-[#9CACA7]/50 p-3.5 rounded-[8px] space-y-1">
                <span className="font-bold text-[#3C505C] uppercase tracking-wider block">2. Narrative Spine</span>
                <p className="text-gray-600">Grounded in Chapter 3: Golf &amp; Recreation ("The Rhythm of LOFS") with tagline: <em>"Play where you live. Live where you play."</em></p>
              </div>
              <div className="bg-[#FAF5E8] border border-[#9CACA7]/50 p-3.5 rounded-[8px] space-y-1">
                <span className="font-bold text-[#3C505C] uppercase tracking-wider block">3. Container &amp; Button Discipline</span>
                <p className="text-gray-600">4px button radii, 12–16px card containers, 48px touch targets, and editorial serif headlines.</p>
              </div>
            </div>
          </section>

          {/* SECTION 4: Financial ROI & Operational Value ($49,600/year) */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 border-b border-[#9CACA7]/30 pb-2">
              <span className="eyebrow-light text-[#5F5933]">Section 4</span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#3C505C] font-normal">
                Financial Impact &amp; Operational ROI Model
              </h3>
            </div>

            <div className="border border-[#9CACA7]/50 rounded-[8px] overflow-hidden text-xs">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left">
                  <thead className="bg-[#3C505C] text-white">
                    <tr>
                      <th className="py-2.5 px-4 font-bold uppercase tracking-wider text-[11px] text-[#F9E6BF]">Revenue / Savings Stream</th>
                      <th className="py-2.5 px-4 font-bold uppercase tracking-wider text-[11px] text-[#FAF5E8]">Underlying Operational Metric</th>
                      <th className="py-2.5 px-4 font-bold uppercase tracking-wider text-[11px] text-right text-[#F9E6BF]">Projected Annual Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#9CACA7]/20">
                    <tr className="hover:bg-gray-50">
                      <td className="py-2.5 px-4 font-bold text-[#3C505C]">TrackMan 4 Simulator Revenue</td>
                      <td className="py-2.5 px-4 text-gray-600">16-week winter season with +12 hours/week @ $45/hr</td>
                      <td className="py-2.5 px-4 font-bold text-[#3C505C] text-right">+$14,400 / yr</td>
                    </tr>
                    <tr className="hover:bg-gray-50 bg-[#FAF5E8]/40">
                      <td className="py-2.5 px-4 font-bold text-[#3C505C]">Staff Phone Hours Saved</td>
                      <td className="py-2.5 px-4 text-gray-600">15+ hours/week saved across 50 operational weeks (750 total staff hours)</td>
                      <td className="py-2.5 px-4 font-bold text-[#3C505C] text-right">+$13,500 / yr value</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="py-2.5 px-4 font-bold text-[#3C505C]">Outings &amp; Tournaments</td>
                      <td className="py-2.5 px-4 text-gray-600">3 to 4 additional corporate / charity golf outings via instant digital estimator</td>
                      <td className="py-2.5 px-4 font-bold text-[#3C505C] text-right">+$11,200 / yr</td>
                    </tr>
                    <tr className="hover:bg-gray-50 bg-[#FAF5E8]/40">
                      <td className="py-2.5 px-4 font-bold text-[#3C505C]">Tee Box &amp; Hole Sponsorships</td>
                      <td className="py-2.5 px-4 text-gray-600">Digital visibility and transparent package breakdown for local Crown Point businesses</td>
                      <td className="py-2.5 px-4 font-bold text-[#3C505C] text-right">+$4,500 / yr</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <td className="py-2.5 px-4 font-bold text-[#3C505C]">19th Hole Turn-Dining Sales</td>
                      <td className="py-2.5 px-4 text-gray-600">Call-ahead mobile lunch ordering captures 10-15 extra orders per weekend</td>
                      <td className="py-2.5 px-4 font-bold text-[#3C505C] text-right">+$6,000 / yr</td>
                    </tr>
                    <tr className="bg-[#2E3F49] text-white">
                      <td className="py-3 px-4 font-bold text-sm" colSpan={2}>
                        TOTAL ESTIMATED ANNUAL VALUE CREATED FOR LOFS
                      </td>
                      <td className="py-3 px-4 font-serif font-bold text-base text-[#F9E6BF] text-right">
                        +$49,600 / year
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* SECTION 5: Zero POA Disruption & Technical Setup */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 border-b border-[#9CACA7]/30 pb-2">
              <span className="eyebrow-light text-[#5F5933]">Section 5</span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#3C505C] font-normal">
                Technical Architecture &amp; Zero POA Disruption
              </h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="border border-[#9CACA7]/50 p-4 rounded-[8px] space-y-1.5 bg-[#FAF5E8]">
                <span className="font-bold text-[#3C505C] uppercase tracking-wider block">Zero Risk to Central POA Database</span>
                <p className="text-gray-700 leading-relaxed">
                  This prototype runs as an autonomous sub-site (e.g. <code>golf.lofs.org</code> or via clean redirect from the existing LOFS.org menu). No modifications to central member account databases or sensitive POA systems are required.
                </p>
              </div>
              <div className="border border-[#9CACA7]/50 p-4 rounded-[8px] space-y-1.5 bg-[#FAF5E8]">
                <span className="font-bold text-[#3C505C] uppercase tracking-wider block">Sub-Second Mobile Performance</span>
                <p className="text-gray-700 leading-relaxed">
                  Built on modern React and responsive edge delivery. Golfers on the fairway with weak cellular reception experience instantaneous page loads, hole diagrams, and menu access.
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 6: Project Team & Next Steps (Dark Accent Section Container) */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 border-b border-[#9CACA7]/30 pb-2">
              <span className="eyebrow-light text-[#5F5933]">Section 6</span>
              <h3 className="font-serif text-xl sm:text-2xl text-[#3C505C] font-normal">
                Project Ownership &amp; Presentation Block
              </h3>
            </div>

            <div className="container-dark-accent p-6 rounded-[12px] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer">
                    <CreativeTechLogo variant="badge" size="sm" />
                  </a>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#F9E6BF]">
                    Presented by CreativeTech Studio
                  </span>
                </div>
                <h4 className="font-serif text-lg text-white font-medium">
                  Led by Creative Technologist &amp; Kelley's 30-Year Friend
                </h4>
                <p className="text-xs text-[#FAF5E8] max-w-xl leading-relaxed">
                  Over 20 years of digital engineering leadership, modern web architecture, and publishing platforms. Committed to elevating Lakes of the Four Seasons into Northwest Indiana's flagship digital community.
                </p>
                <div className="pt-1 flex flex-wrap gap-4 text-xs text-gray-200">
                  <a href={`tel:${STUDIO_INFO.phone}`} className="flex items-center gap-1.5 hover:text-[#F9E6BF]">
                    <Phone className="w-3.5 h-3.5 text-[#6C844C]" />
                    <span>{STUDIO_INFO.phone}</span>
                  </a>
                  <a href={`mailto:${STUDIO_INFO.email}`} className="flex items-center gap-1.5 hover:text-[#F9E6BF]">
                    <Mail className="w-3.5 h-3.5 text-[#6C844C]" />
                    <span>{STUDIO_INFO.email}</span>
                  </a>
                  <a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#F9E6BF] hover:underline">
                    <Globe className="w-3.5 h-3.5" />
                    <span>creativetech.studio</span>
                  </a>
                </div>
              </div>

              <div className="shrink-0 w-full md:w-auto flex flex-col gap-2">
                <button
                  onClick={handleDownloadPdf}
                  className="btn-primary-green w-full flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-white" />
                  <span>1-Click Download PDF</span>
                </button>
                <p className="text-[10px] text-center text-gray-400">
                  Formatted for 8.5" x 11" Board Distribution
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Modal Footer Controls */}
        <div className="bg-[#FAF5E8] border-t border-[#9CACA7]/30 p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-sans">
          <div className="text-gray-600 text-center sm:text-left">
            <span>Prepared for <strong>Matt Meneghetti, PGA</strong> &amp; <strong>Kelley</strong> · LOFS Golf Club</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleDownloadPdf}
              className="btn-primary-green text-xs"
            >
              <Download className="w-3.5 h-3.5 text-white" />
              <span>Download PDF Brief</span>
            </button>
            <button
              onClick={onClose}
              className="bg-white text-gray-800 hover:bg-gray-100 px-5 py-2.5 rounded-[4px] font-semibold text-xs transition border border-[#9CACA7] cursor-pointer"
            >
              Close Brief
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
