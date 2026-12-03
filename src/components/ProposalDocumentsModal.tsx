import React, { useState } from 'react';
import { 
  FileText, 
  Printer, 
  Download, 
  Sparkles, 
  CheckCircle2, 
  BookOpen, 
  X, 
  ExternalLink, 
  ShieldCheck, 
  DollarSign, 
  Clock, 
  Calendar,
  Layers,
  ChevronRight,
  UserCheck,
  Globe,
  Phone
} from 'lucide-react';
import { COURSE_INFO, STUDIO_INFO } from '../data/golfData';
import { CreativeTechLogo } from './CreativeTechLogo';
import { generateExecutiveProjectBriefPdf } from '../utils/generateExecutivePdf';

interface ProposalDocumentsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPitchDeck?: () => void;
  onOpenExecutiveBrief?: () => void;
}

export const ProposalDocumentsModal: React.FC<ProposalDocumentsModalProps> = ({ 
  isOpen, 
  onClose,
  onOpenPitchDeck,
  onOpenExecutiveBrief
}) => {
  const [activeDocTab, setActiveDocTab] = useState<'memo' | 'playbook' | 'scope' | 'signatures' | 'brief'>('memo');
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [generatingPdf, setGeneratingPdf] = useState(false);

  if (!isOpen) return null;

  const handleDownloadPdf = () => {
    setGeneratingPdf(true);
    try {
      generateExecutiveProjectBriefPdf();
    } catch (e) {
      console.error(e);
    } finally {
      setTimeout(() => setGeneratingPdf(false), 1200);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const textToCopy = `
LAKES OF THE FOUR SEASONS (LOFS) GOLF CLUB
EXECUTIVE PROPOSAL & DIGITAL TRANSFORMATION MEMORANDUM
Date: October 2026
To: Matt Meneghetti, PGA Head Golf Professional & Kelley, Assistant to the Golf Professional
From: CreativeTech Studio (https://creativetech.studio/ | sb.creative.digital@gmail.com | 219-669-0042)
Subject: Modernizing LOFS Golf Operations & Digital Flagship Prototype

EXECUTIVE SUMMARY:
The current LOFS golf web pages date back to 2004 (ASP.NET architecture). While our championship course, bentgrass greens, and TrackMan studio rank among Northwest Indiana's premier assets, our digital presence creates significant staff bottlenecks:
1. Staff spends 15+ hours weekly answering repetitive phone calls for daily cart rules, stimp speed, rates, and tournament dates.
2. The winter TrackMan 4 studio is concealed in static text, forfeiting off-season bookings.
3. Corporate outings and tee-box sponsors lack digital self-service estimators.

PROPOSED SOLUTION:
A dedicated, elite sub-site built to the exact specifications of the LOFS Master Brand & Communications Playbook:
- Tokenized Deep Slate Lake (#3C505C) and Fairway Green (#6C844C).
- Chapter 3: Golf & Recreation ("The Rhythm of LOFS") alignment.
- Live Staff Quick-Ticker (updated in 15 seconds from Matt or Kelley's smartphone).
- Interactive 18-Hole Yardage Tour with local pro secrets.
- Mobile "Order at the Turn" for the 19th Hole Grille.
- Zero POA disruption: can deploy at golf.lofs.org or via seamless direct link.

Prepared & Architected by CreativeTech Studio
Web: https://creativetech.studio/
Contact: 219-669-0042 · sb.creative.digital@gmail.com
    `.trim();

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2500);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#FAF5E8] border border-[#6C844C]/60 rounded-[8px] w-full max-w-5xl my-2 sm:my-8 overflow-hidden shadow-2xl flex flex-col max-h-[96vh] sm:max-h-[94vh]">
        {/* Document Header - Deep Slate Lake with CreativeTech Studio Co-Branding */}
        <div className="bg-[#2E3F49] text-[#FAF5E8] p-4 sm:p-6 border-b border-[#6C844C]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-[4px] border border-[#6C844C] flex items-center justify-center bg-[#3C505C] text-[#F9E6BF] shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-serif text-lg sm:text-2xl text-white">LOFS Golf Club Proposal Documents</h3>
                <span className="text-[10px] font-sans uppercase font-bold tracking-widest bg-[#6C844C] text-[#000000] px-2 py-0.5 rounded-[2px]">
                  Official Dossier
                </span>
              </div>
              <p className="text-xs font-sans text-gray-300 mt-0.5">
                Prepared by <strong className="text-[#F9E6BF]">CreativeTech Studio</strong> for <strong className="text-[#F9E6BF]">Matt Meneghetti, PGA</strong> &amp; <strong className="text-[#F9E6BF]">Kelley</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            {/* CreativeTech Studio Badge */}
            <a
              href={STUDIO_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-90 transition group hidden sm:flex items-center gap-2"
              title="Visit CreativeTech Studio (creativetech.studio)"
            >
              <CreativeTechLogo variant="badge" size="sm" />
            </a>

            {/* 1-Click Executive PDF Download Button (Deep Slate Blue with White Text) */}
            <button
              onClick={handleDownloadPdf}
              disabled={generatingPdf}
              className="bg-[#3C505C] text-white hover:bg-[#2E3F49] border border-white/40 px-3.5 py-2 rounded-[4px] text-xs font-bold uppercase tracking-wider transition flex items-center gap-1.5 shadow-sm min-h-[40px] cursor-pointer"
              title="Download 1-Click Executive PDF Project Brief"
            >
              <Download className="w-4 h-4 text-white" />
              <span>{generatingPdf ? 'Generating PDF...' : '1-Click Executive PDF'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="hidden md:inline-flex items-center gap-1.5 bg-[#3C505C] border border-[#6C844C]/50 text-[#FAF5E8] hover:bg-[#344650] px-3 py-2 rounded-[4px] text-xs font-bold uppercase tracking-wider transition min-h-[40px]"
              title="Print Document"
            >
              <Printer className="w-4 h-4 text-[#F9E6BF]" />
              <span>Print</span>
            </button>
            <button 
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white rounded-[4px] hover:bg-white/10 transition min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Close Proposal Documents"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="bg-[#3C505C] border-b border-[#6C844C]/25 px-4 sm:px-6 py-2 flex overflow-x-auto gap-2 text-xs font-sans">
          <button
            onClick={() => setActiveDocTab('memo')}
            className={`px-4 py-2.5 rounded-[4px] font-semibold transition whitespace-nowrap flex items-center gap-2 min-h-[40px] cursor-pointer ${
              activeDocTab === 'memo' ? 'bg-[#2E3F49] text-white font-bold shadow-sm border border-white/20' : 'text-gray-200 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" />
            1. Executive Memorandum
          </button>
          <button
            onClick={() => setActiveDocTab('brief')}
            className={`px-4 py-2.5 rounded-[4px] font-semibold transition whitespace-nowrap flex items-center gap-2 min-h-[40px] cursor-pointer ${
              activeDocTab === 'brief' ? 'bg-[#2E3F49] text-white font-bold shadow-sm border border-white/20' : 'text-gray-200 hover:text-white'
            }`}
          >
            <Download className="w-4 h-4" />
            2. Executive Project Brief (PDF)
          </button>
          <button
            onClick={() => setActiveDocTab('playbook')}
            className={`px-4 py-2.5 rounded-[4px] font-semibold transition whitespace-nowrap flex items-center gap-2 min-h-[40px] cursor-pointer ${
              activeDocTab === 'playbook' ? 'bg-[#2E3F49] text-white font-bold shadow-sm border border-white/20' : 'text-gray-200 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            3. Master Brand Alignment
          </button>
          <button
            onClick={() => setActiveDocTab('scope')}
            className={`px-4 py-2.5 rounded-[4px] font-semibold transition whitespace-nowrap flex items-center gap-2 min-h-[40px] cursor-pointer ${
              activeDocTab === 'scope' ? 'bg-[#2E3F49] text-white font-bold shadow-sm border border-white/20' : 'text-gray-200 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            4. Scope &amp; ROI Deliverables
          </button>
          <button
            onClick={() => setActiveDocTab('signatures')}
            className={`px-4 py-2.5 rounded-[4px] font-semibold transition whitespace-nowrap flex items-center gap-2 min-h-[40px] cursor-pointer ${
              activeDocTab === 'signatures' ? 'bg-[#2E3F49] text-white font-bold shadow-sm border border-white/20' : 'text-gray-200 hover:text-white'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            5. Review &amp; Presentation Block
          </button>
        </div>

        {/* Action Toolbar on Top of Document */}
        <div className="bg-[#FAF5E8] border-b border-gray-200 px-6 py-2.5 flex flex-wrap justify-between items-center gap-2 text-xs font-sans">
          <div className="flex items-center gap-2 text-gray-700">
            <span>Author: <strong className="text-[#2E3F49]">CreativeTech Studio</strong></span>
            <span>·</span>
            <a
              href={STUDIO_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3C505C] hover:underline flex items-center gap-1 font-semibold"
            >
              <Globe className="w-3 h-3 text-[#F9E6BF]" />
              creativetech.studio <ExternalLink className="w-2.5 h-2.5 text-gray-400" />
            </a>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 text-xs text-[#3C505C] font-bold hover:text-[#2E3F49] px-2.5 py-1 rounded border border-gray-300 hover:bg-gray-100 transition"
            >
              {copyFeedback ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Copy Text Summary</span>
                </>
              )}
            </button>
            {onOpenPitchDeck && (
              <button
                onClick={() => {
                  onClose();
                  onOpenPitchDeck();
                }}
                className="inline-flex items-center gap-1 text-xs text-[#3C505C] font-bold hover:underline"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F9E6BF]" />
                Switch to Slide Deck View &rarr;
              </button>
            )}
          </div>
        </div>

        {/* Document Body Area */}
        <div className="p-6 sm:p-10 overflow-y-auto flex-1 font-sans text-[#1A1A1A] space-y-8 bg-white">
          {activeDocTab === 'memo' && (
            <div className="max-w-3xl mx-auto space-y-6">
              {/* Formal Letterhead */}
              <div className="border-b-2 border-[#3C505C] pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="w-7 h-7 rounded-[2px] bg-[#2E3F49] text-[#F9E6BF] flex items-center justify-center font-serif font-bold text-xs">
                      4S
                    </div>
                    <span className="font-serif text-2xl font-bold tracking-wider text-[#2E3F49]">LOFS GOLF CLUB</span>
                  </div>
                  <p className="text-xs uppercase tracking-widest text-[#3C505C] font-semibold">
                    Lakes of the Four Seasons Property Owners Association
                  </p>
                  <p className="text-xs text-gray-500">1286 Lake Shore Drive, Crown Point, IN 46307</p>
                </div>

                <div className="text-left sm:text-right flex flex-col items-start sm:items-end gap-1">
                  <a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer">
                    <CreativeTechLogo variant="badge" size="sm" />
                  </a>
                  <div className="text-xs font-mono text-gray-600 space-y-0.5 mt-1">
                    <p><strong>DATE:</strong> October 2026</p>
                    <p><strong>MEMO REF:</strong> LOFS-CTS-PROP-2026</p>
                  </div>
                </div>
              </div>

              {/* Memo To/From Block */}
              <div className="bg-[#FAF5E8] border border-gray-200 p-4 rounded-[4px] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-gray-500 font-bold uppercase tracking-wider block">TO:</span>
                  <p className="font-bold text-[#2E3F49] text-sm">Matt Meneghetti, PGA Head Golf Professional</p>
                  <p className="font-bold text-[#2E3F49] text-sm">Kelley, Assistant to the Golf Professional</p>
                  <p className="text-gray-600">LOFS Golf Operations &amp; Pro Shop Committee</p>
                </div>
                <div className="space-y-1">
                  <span className="text-gray-500 font-bold uppercase tracking-wider block">FROM:</span>
                  <p className="font-bold text-[#2E3F49] text-sm flex items-center gap-1.5">
                    <span>CreativeTech Studio</span>
                    <span className="text-[10px] text-gray-500 font-normal">(Kelley’s 30-Year Friend)</span>
                  </p>
                  <p className="text-gray-600 font-medium">
                    <a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="text-[#3C505C] hover:underline flex items-center gap-1">
                      <Globe className="w-3 h-3 text-[#F9E6BF]" /> {STUDIO_INFO.brandName}
                    </a>
                  </p>
                  <p className="text-gray-600 flex items-center gap-1">
                    <Phone className="w-3 h-3 text-gray-400" /> {STUDIO_INFO.phone} · {STUDIO_INFO.email}
                  </p>
                </div>
              </div>

              {/* Document Subject Callout */}
              <div className="lofs-callout">
                <span className="text-xs font-bold uppercase tracking-widest text-[#3C505C] block mb-1">Subject &amp; Vision</span>
                <h4 className="font-serif text-xl sm:text-2xl text-[#2E3F49] font-medium">
                  Proposal to Redesign and Modernize the LOFS Golf Club Digital Presence
                </h4>
                <p className="text-xs text-gray-700 mt-1">
                  Replacing the 2004 ASPX portal with an elite, responsive sub-site built strictly to the 2026 LOFS Master Brand &amp; Communications Playbook.
                </p>
              </div>

              {/* Executive Narrative */}
              <div className="prose text-sm text-[#1A1A1A] leading-relaxed space-y-4">
                <h5 className="font-serif text-lg text-[#3C505C] font-bold border-b border-gray-200 pb-1">
                  1. Executive Context &amp; Relationship
                </h5>
                <p>
                  Kelley and I have shared a close friendship for 30 years. In that time, I have admired the tireless dedication and deep pride both Matt and Kelley pour into Lakes of the Four Seasons Golf Club day in and day out. From manicuring bentgrass fairways to coordinating hundreds of league golfers every week, you have made LOFS one of the premier parkland courses in Northwest Indiana.
                </p>
                <p>
                  As the founder of <strong>CreativeTech Studio</strong> (<a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="text-[#3C505C] underline font-semibold">creativetech.studio</a>), with over 20 years of experience designing high-converting digital platforms, publishing experiences, and marketing applications, I wanted to put my studio’s expertise to work for the community and course I love.
                </p>
                <p>
                  Our current online pages are hosted on an outdated 2004 ASP.NET dynamic template (<a href={COURSE_INFO.oldWebsiteUrl} target="_blank" rel="noopener noreferrer" className="text-[#3C505C] underline font-medium">view current live link</a>) that breaks on smartphones, hides our TrackMan 4 winter simulator, forces golfers into phone tag for tee times, and misses thousands of dollars in high-margin sponsorship revenue.
                </p>

                <h5 className="font-serif text-lg text-[#3C505C] font-bold border-b border-gray-200 pb-1 pt-2">
                  2. Immediate Problems Solved
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs not-prose">
                  <div className="p-3 bg-[#FAF5E8] border border-gray-200 rounded-[4px]">
                    <strong className="text-red-700 block mb-1">Old 2004 Experience:</strong>
                    <ul className="space-y-1 text-gray-600">
                      <li>• Microscopic text on iPhone and Android</li>
                      <li>• Phone rings constantly for cart rules &amp; stimp speed</li>
                      <li>• TrackMan winter bays hidden behind text links</li>
                      <li>• Outings require broken PDF printouts</li>
                    </ul>
                  </div>
                  <div className="p-3 bg-[#2E3F49] text-[#FAF5E8] border border-[#6C844C]/40 rounded-[4px]">
                    <strong className="text-[#F9E6BF] block mb-1">Proposed 2026 Sub-Site:</strong>
                    <ul className="space-y-1 text-gray-200">
                      <li>• Instant 60-second mobile booking engine</li>
                      <li>• Live Pro Shop conditions ticker updated in 15 seconds</li>
                      <li>• Dedicated winter TrackMan simulator suite booking</li>
                      <li>• Instant turn-key outing budget calculator ($24–$38/player)</li>
                    </ul>
                  </div>
                </div>

                <h5 className="font-serif text-lg text-[#3C505C] font-bold border-b border-gray-200 pb-1 pt-2">
                  3. Projected Operational Impact &amp; ROI
                </h5>
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-gray-800">
                  <li><strong>15+ Hours Saved Weekly:</strong> Staff phone volume drops by ~60% with self-service tee times and live online cart conditions.</li>
                  <li><strong>$15,000+ Winter Revenue:</strong> An interactive TrackMan booking engine fills off-season bays from November to March at $45/hour.</li>
                  <li><strong>$8,000+ Sponsorship Inbound:</strong> Packaged Tee-Box ($350) and Scorecard ($750) tiers captured via clean digital intake.</li>
                </ul>

                <h5 className="font-serif text-lg text-[#3C505C] font-bold border-b border-gray-200 pb-1 pt-2">
                  4. Seamless Implementation Plan (Zero Disruption)
                </h5>
                <p>
                  Deploying this does <em>not</em> require rebuilding the entire LOFS community HOA portal. We can seamlessly map this sub-site to <code className="bg-gray-100 px-1.5 py-0.5 rounded text-xs text-[#3C505C] font-mono">golf.lofs.org</code> or link directly from the existing navigation menu, giving golfers an elite modern experience while preserving existing POA membership logins.
                </p>
              </div>

              {/* CreativeTech Studio Agency Card */}
              <div className="bg-[#FAF5E8] border border-gray-200 p-5 rounded-[4px] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-sans uppercase font-bold tracking-widest text-[#3C505C] block">
                    Digital Architecture &amp; Engineering Partner
                  </span>
                  <div className="flex items-center gap-2">
                    <CreativeTechLogo variant="badge" size="sm" />
                    <span className="text-xs font-semibold text-gray-700">· Northwest Indiana Local</span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">
                    Specializing in digital strategy, UX design, and small business modernization for over two decades.
                  </p>
                </div>
                <a
                  href={STUDIO_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#2E3F49] text-[#F9E6BF] px-4 py-2.5 rounded-[4px] text-xs font-bold uppercase tracking-wider hover:bg-[#3C505C] transition shrink-0 flex items-center gap-1.5"
                >
                  <span>creativetech.studio</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {activeDocTab === 'brief' && (
            <div className="max-w-3xl mx-auto space-y-6">
              {/* Executive Brief Banner & 1-Click Action */}
              <div className="bg-[#2E3F49] text-[#FAF5E8] p-6 rounded-[6px] border border-[#6C844C]/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#6C844C] animate-pulse"></span>
                    <span className="text-xs uppercase tracking-widest font-bold text-[#F9E6BF]">
                      1-Click Executive PDF / Project Brief
                    </span>
                  </div>
                  <h4 className="font-serif text-2xl text-white font-medium">
                    LOFS Golf Club Course Site Redesign
                  </h4>
                  <p className="text-xs text-gray-300">
                    High-resolution vector 2-page brief with executive metrics, ROI table, and POA board presentation block.
                  </p>
                </div>
                <div className="flex flex-col gap-2 shrink-0 w-full sm:w-auto">
                  <button
                    onClick={handleDownloadPdf}
                    disabled={generatingPdf}
                    className="bg-[#3C505C] text-white px-6 py-3 rounded-[4px] font-bold text-xs uppercase tracking-widest hover:bg-[#2E3F49] transition shadow-lg flex items-center justify-center gap-2 min-h-[44px] cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-white" />
                    <span>{generatingPdf ? 'Generating PDF...' : 'Download Executive PDF'}</span>
                  </button>
                  <p className="text-[10px] text-center text-gray-400">Standard 8.5" x 11" Letter PDF</p>
                </div>
              </div>

              {/* Brief Content Cards */}
              <div className="space-y-4 text-xs">
                <div className="border border-gray-200 p-5 rounded-[4px] space-y-2 bg-[#FAF5E8]">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#3C505C] block">
                    1. Why This Project Matters
                  </span>
                  <p className="text-sm text-gray-800 leading-relaxed">
                    The existing LOFS golf pages date back to 2004 ASP.NET code. The championship 18-hole course, bentgrass greens, and TrackMan 4 studio are premier Northwest Indiana assets, yet the digital presence creates severe operational drag: 15+ weekly pro shop hours answering repetitive inquiries, buried winter simulator promotion, and static PDFs for outings and tournaments.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-red-50/70 border border-red-200 p-4 rounded-[4px] space-y-1.5">
                    <span className="font-bold text-red-800 uppercase tracking-wider block">Operational Pain Points</span>
                    <ul className="space-y-1 text-gray-700">
                      <li>• 15+ hours/wk tied up on routine phone inquiries</li>
                      <li>• TrackMan 4 studio obscured in static text</li>
                      <li>• Lost tournament and hole sponsorship leads</li>
                      <li>• Legacy 2004 look does not reflect community prestige</li>
                    </ul>
                  </div>

                  <div className="bg-emerald-50/70 border border-emerald-200 p-4 rounded-[4px] space-y-1.5">
                    <span className="font-bold text-emerald-800 uppercase tracking-wider block">2026 Redesign Solutions</span>
                    <ul className="space-y-1 text-gray-700">
                      <li>• 15-second mobile staff course quick-ticker</li>
                      <li>• High-converting TrackMan 4 indoor studio hub</li>
                      <li>• Interactive outing cost calculator &amp; sponsor tiers</li>
                      <li>• 100% adherence to LOFS Master Brand Playbook</li>
                    </ul>
                  </div>
                </div>

                {/* Projected Annual Value Table */}
                <div className="border border-gray-200 rounded-[4px] overflow-hidden">
                  <div className="bg-[#2E3F49] text-[#FAF5E8] px-4 py-2.5 text-xs font-bold uppercase tracking-wider flex justify-between">
                    <span>Projected Annual Return on Investment</span>
                    <span className="text-[#F9E6BF]">+$49,600 / Year Total Value</span>
                  </div>
                  <div className="divide-y divide-gray-200 bg-white">
                    <div className="p-3 flex justify-between items-center">
                      <div>
                        <span className="font-bold text-[#2E3F49] block">TrackMan 4 Winter Simulator Bookings</span>
                        <span className="text-[11px] text-gray-500">16 weeks @ +12 hrs/wk at $45/hr</span>
                      </div>
                      <span className="font-bold text-emerald-700">+$14,400 / yr</span>
                    </div>
                    <div className="p-3 flex justify-between items-center bg-[#FAF5E8]">
                      <div>
                        <span className="font-bold text-[#2E3F49] block">Staff Phone Hours Recovered</span>
                        <span className="text-[11px] text-gray-500">750 staff hours saved annually across 50 weeks</span>
                      </div>
                      <span className="font-bold text-emerald-700">+$13,500 / yr value</span>
                    </div>
                    <div className="p-3 flex justify-between items-center">
                      <div>
                        <span className="font-bold text-[#2E3F49] block">Corporate Outings &amp; Tournaments</span>
                        <span className="text-[11px] text-gray-500">3-4 additional events via digital quote estimator</span>
                      </div>
                      <span className="font-bold text-emerald-700">+$11,200 / yr</span>
                    </div>
                    <div className="p-3 flex justify-between items-center bg-[#FAF5E8]">
                      <div>
                        <span className="font-bold text-[#2E3F49] block">Tee Box &amp; Scorecard Sponsorships</span>
                        <span className="text-[11px] text-gray-500">Local business sponsor tier visibility</span>
                      </div>
                      <span className="font-bold text-emerald-700">+$4,500 / yr</span>
                    </div>
                    <div className="p-3 flex justify-between items-center">
                      <div>
                        <span className="font-bold text-[#2E3F49] block">19th Hole Turn-Dining Boost</span>
                        <span className="text-[11px] text-gray-500">10-15 mobile orders per weekend</span>
                      </div>
                      <span className="font-bold text-emerald-700">+$6,000 / yr</span>
                    </div>
                  </div>
                </div>

                {/* Team & Contact Callout */}
                <div className="bg-[#FAF5E8] border-l-[3px] border-[#3C505C] p-4 rounded-r-[4px] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <span className="text-xs font-bold text-[#3C505C] uppercase tracking-wider block">
                      Author &amp; Digital Architect
                    </span>
                    <p className="text-xs text-gray-700 mt-0.5">
                      CreativeTech Studio (Kelley's 30-year friend, 20+ years of digital experience) · 219-669-0042
                    </p>
                  </div>
                  <button
                    onClick={handleDownloadPdf}
                    className="bg-[#3C505C] text-white hover:bg-[#2E3F49] px-4 py-2 rounded-[4px] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition shrink-0"
                  >
                    <Download className="w-3.5 h-3.5 text-[#F9E6BF]" />
                    <span>Download PDF File</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeDocTab === 'playbook' && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="border-l-[3px] border-[#3C505C] pl-4 py-1">
                <span className="text-xs uppercase tracking-widest text-[#3C505C] font-bold">Brand Architecture</span>
                <h4 className="font-serif text-2xl text-[#2E3F49] font-medium">
                  LOFS Master Brand &amp; Communications Playbook Compliance
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  How this prototype implements the official standards established in the Master Playbook Index.
                </p>
              </div>

              {/* Callout */}
              <div className="lofs-callout space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#3C505C] block">
                  Chapter 3 Classification
                </span>
                <p className="text-sm font-semibold text-[#2E3F49]">
                  “Chapter 3: Golf &amp; Recreation — The Rhythm of LOFS”
                </p>
                <p className="text-xs text-gray-700">
                  In accordance with Section 4.1 Narrative Chapter Arc, golf is designated as the community’s athletic and social heartbeat, paired with Chapter 4 (Gathering at the 19th Hole Grille).
                </p>
              </div>

              {/* Token Table */}
              <div className="border border-gray-200 rounded-[4px] overflow-hidden">
                <div className="bg-[#2E3F49] text-[#FAF5E8] px-4 py-2.5 text-xs font-bold uppercase tracking-wider">
                  Brand Color Tokens Implemented
                </div>
                <div className="divide-y divide-gray-100 text-xs font-sans">
                  <div className="p-3 flex items-center justify-between bg-white">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded bg-[#3C505C] border border-gray-300"></div>
                      <span className="font-semibold text-gray-900">Deep Slate Lake</span>
                    </div>
                    <code className="text-[#3C505C] font-mono font-bold">#3C505C / #2E3F49</code>
                    <span className="text-gray-500">Primary brand anchor, navigation, headlines</span>
                  </div>
                  <div className="p-3 flex items-center justify-between bg-white">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded bg-[#6C844C] border border-gray-300"></div>
                      <span className="font-semibold text-gray-900">Primary Accent Gold</span>
                    </div>
                    <code className="text-amber-700 font-mono font-bold">#6C844C (hover #D4A017)</code>
                    <span className="text-gray-500">Action buttons, highlights, yardage accents</span>
                  </div>
                  <div className="p-3 flex items-center justify-between bg-white">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded bg-[#FAF5E8] border border-gray-300"></div>
                      <span className="font-semibold text-gray-900">Canvas Cream</span>
                    </div>
                    <code className="text-gray-700 font-mono font-bold">#FAF5E8</code>
                    <span className="text-gray-500">Body background, subtle warmth</span>
                  </div>
                  <div className="p-3 flex items-center justify-between bg-white">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded bg-[#F4F6F5] border border-gray-300"></div>
                      <span className="font-semibold text-gray-900">Light Tint</span>
                    </div>
                    <code className="text-gray-700 font-mono font-bold">#F4F6F5</code>
                    <span className="text-gray-500">Callout component fill, card surfaces</span>
                  </div>
                  <div className="p-3 flex items-center justify-between bg-white">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded bg-[#1A1A1A] border border-gray-300"></div>
                      <span className="font-semibold text-gray-900">Charcoal</span>
                    </div>
                    <code className="text-gray-900 font-mono font-bold">#1A1A1A</code>
                    <span className="text-gray-500">Body text typography for maximum contrast</span>
                  </div>
                </div>
              </div>

              {/* Design Constitutional Rules */}
              <div className="bg-[#FAF5E8] p-5 rounded-[4px] border border-gray-200 space-y-3 text-xs">
                <span className="font-bold text-[#2E3F49] uppercase tracking-wider block">
                  Document Style Guide &amp; UI Directives Applied:
                </span>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3C505C] shrink-0 mt-0.5" />
                    <span><strong>12pt Callout Standard:</strong> Single-cell boxes with bold 3pt Emerald left borders and 12pt internal cell padding.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3C505C] shrink-0 mt-0.5" />
                    <span><strong>Typography Pairing:</strong> Cormorant Garamond serif headings (H1/H2) paired with Plus Jakarta Sans body copy and tabular numerals.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3C505C] shrink-0 mt-0.5" />
                    <span><strong>Button Discipline:</strong> 4px radius, uppercase font-bold, -2px hover lift, 48px minimum touch height for mobile accessibility.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#3C505C] shrink-0 mt-0.5" />
                    <span><strong>Sociocultural Mantras:</strong> Embedded throughout: <em>“You belong here,” “We take care of each other,” “Our traditions matter,” “Local is who we are.”</em></span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeDocTab === 'scope' && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="border-l-[3px] border-[#3C505C] pl-4 py-1">
                <span className="text-xs uppercase tracking-widest text-[#3C505C] font-bold">Deliverables &amp; Technology</span>
                <h4 className="font-serif text-2xl text-[#2E3F49] font-medium">
                  Complete Scope of Features Built for Matt &amp; Kelley
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  Everything demonstrated in this prototype is fully architected by CreativeTech Studio.
                </p>
              </div>

              <div className="space-y-4 text-xs font-sans">
                <div className="p-4 bg-white border border-gray-200 rounded-[4px] space-y-2">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-sm text-[#2E3F49] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#F9E6BF]" />
                      1. Live Pro Shop Operational Status Control
                    </h5>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">Staff Feature</span>
                  </div>
                  <p className="text-gray-600">
                    A secure top ticker that allows Matt or Kelley to update course conditions (Stimp speed, cart rules 90° vs Path Only, pin position, frost delays) from a mobile phone bookmark in under 15 seconds.
                  </p>
                </div>

                <div className="p-4 bg-white border border-gray-200 rounded-[4px] space-y-2">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-sm text-[#2E3F49] flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#F9E6BF]" />
                      2. Real-Time Online Tee Times Engine
                    </h5>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">Player Feature</span>
                  </div>
                  <p className="text-gray-600">
                    High-speed reservation flow filtering by Morning, Midday, Twilight, and 9-and-Dine. Automates cart rate calculations ($75 Championship Prime vs Twilight discounts) with instant digital confirmation.
                  </p>
                </div>

                <div className="p-4 bg-white border border-gray-200 rounded-[4px] space-y-2">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-sm text-[#2E3F49] flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#F9E6BF]" />
                      3. Interactive 18-Hole Yardage Tour &amp; Pro Secrets
                    </h5>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">Course Feature</span>
                  </div>
                  <p className="text-gray-600">
                    Full vector architectural diagrams of all 18 championship holes, complete 4-tee yardage tables (Blue, White, Gold, Red), and curated local advice from Matt and Kelley for navigating tricky doglegs and lake breezes.
                  </p>
                </div>

                <div className="p-4 bg-white border border-gray-200 rounded-[4px] space-y-2">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-sm text-[#2E3F49] flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-[#F9E6BF]" />
                      4. TrackMan 4 Indoor Simulator Studio Portal
                    </h5>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">Revenue Engine</span>
                  </div>
                  <p className="text-gray-600">
                    Showcases both Pebble Beach &amp; St Andrews virtual suites ($45/hour). Features direct bay booking and winter food-and-beverage add-on packages to maximize winter clubhouse revenues.
                  </p>
                </div>

                <div className="p-4 bg-white border border-gray-200 rounded-[4px] space-y-2">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-sm text-[#2E3F49] flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#F9E6BF]" />
                      5. Outing Budget Estimator &amp; Sponsorship Matrix
                    </h5>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded">B2B Revenue</span>
                  </div>
                  <p className="text-gray-600">
                    Interactive slider allowing corporate event planners to calculate outing costs for 24 to 144 players with buffet, box lunch, and prime rib banquets, sending qualified RFP inquiries straight to Kelley's inbox.
                  </p>
                </div>

                <div className="p-4 bg-[#2E3F49] text-white border border-[#6C844C]/60 rounded-[4px] space-y-2">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-sm text-white flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#F9E6BF]" />
                      6. Standalone Deployment &amp; Zero POA Server Disruption
                    </h5>
                    <span className="text-[10px] bg-[#6C844C] text-[#000000] font-bold px-2 py-0.5 rounded">Turnkey Ready</span>
                  </div>
                  <p className="text-gray-200 leading-relaxed">
                    Built as a fast, self-contained web application with optimized static assets and client-side state routing. Deploys independently at <code>golf.lofs.org</code> with 0% risk to central LOFS POA systems.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeDocTab === 'signatures' && (
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="border-l-[3px] border-[#3C505C] pl-4 py-1">
                <span className="text-xs uppercase tracking-widest text-[#3C505C] font-bold">Review &amp; Presentation</span>
                <h4 className="font-serif text-2xl text-[#2E3F49] font-medium">
                  Proposal Endorsement &amp; Board Presentation Block
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  Ready to present to the LOFS POA Board of Directors and Golf Committee.
                </p>
              </div>

              <div className="bg-[#FAF5E8] p-6 rounded-[4px] border border-gray-200 text-xs space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  This document serves as the formal foundation for our upcoming review meeting. By adopting this modern sub-site, LOFS Golf Club establishes Northwest Indiana's premier digital clubhouse experience, reduces daily operational friction for Matt and Kelley, and honors our 50+ year community heritage.
                </p>

                <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-gray-300">
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Submitted By:</span>
                    <div className="border-b-2 border-dashed border-gray-400 pb-2">
                      <CreativeTechLogo variant="badge" size="sm" />
                    </div>
                    <p className="text-[11px] text-gray-700 font-medium">
                      <strong>CreativeTech Studio</strong><br />
                      <a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="text-[#3C505C] hover:underline">
                        creativetech.studio
                      </a><br />
                      {STUDIO_INFO.phone} · {STUDIO_INFO.email}<br />
                      <span className="text-gray-500 italic">30-Year Close Friend of Kelley</span>
                    </p>
                  </div>

                  <div className="space-y-3">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">Presented For Review To:</span>
                    <div className="border-b-2 border-dashed border-gray-400 pb-2">
                      <span className="font-serif italic text-lg text-[#2E3F49]">Matt Meneghetti &amp; Kelley</span>
                    </div>
                    <p className="text-[11px] text-gray-700 font-medium">
                      <strong>Matt Meneghetti, PGA &amp; Kelley</strong><br />
                      Head Golf Professional &amp; Assistant to the Pro<br />
                      Lakes of the Four Seasons Golf Club<br />
                      1286 Lake Shore Drive, Crown Point, IN 46307
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct Link Action */}
              <div className="bg-[#2E3F49] text-[#FAF5E8] p-6 rounded-[4px] border border-[#6C844C]/40 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                  <h5 className="font-serif text-lg text-[#F9E6BF]">Ready to Showcase to the Board?</h5>
                  <p className="text-xs text-gray-300">Launch the live interactive demonstration across any phone, tablet, or laptop.</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handlePrint}
                    className="bg-transparent border border-[#6C844C] text-[#FAF5E8] px-4 py-2.5 rounded-[4px] text-xs font-bold uppercase tracking-wider hover:bg-white/10 transition"
                  >
                    Print Dossier
                  </button>
                  <button
                    onClick={onClose}
                    className="bg-[#3C505C] text-white px-5 py-2.5 rounded-[4px] text-xs font-bold uppercase tracking-wider hover:bg-[#2E3F49] transition hover:-translate-y-[2px] cursor-pointer shadow-xs"
                  >
                    Return to Prototype
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="bg-[#FAF5E8] border-t border-gray-200 px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-600 gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            <span>Architected by <a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="font-bold text-[#2E3F49] hover:underline">CreativeTech Studio</a> · Crown Point, Indiana</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="text-[#2E3F49] font-bold hover:underline flex items-center gap-1"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save as PDF
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={onClose}
              className="text-gray-600 hover:text-black font-semibold"
            >
              Close Dossier
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
