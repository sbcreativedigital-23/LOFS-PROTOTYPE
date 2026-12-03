import React from 'react';
import { 
  Globe, 
  Phone, 
  Mail, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  X, 
  Download, 
  Code2, 
  Lightbulb, 
  Smartphone,
  Cpu,
  FileText
} from 'lucide-react';
import { STUDIO_INFO } from '../data/golfData';
import { CreativeTechLogo } from './CreativeTechLogo';
import { generateExecutiveProjectBriefPdf } from '../utils/generateExecutivePdf';

interface AgencyBrandModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenExecutiveBrief?: () => void;
  onOpenProposalDocs?: () => void;
  onOpenPitchDeck?: () => void;
}

export const AgencyBrandModal: React.FC<AgencyBrandModalProps> = ({
  isOpen,
  onClose,
  onOpenExecutiveBrief,
  onOpenProposalDocs: _onOpenProposalDocs,
  onOpenPitchDeck
}) => {
  if (!isOpen) return null;

  const handleDownloadPdf = () => {
    try {
      generateExecutiveProjectBriefPdf();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-4 overflow-y-auto">
      <div className="bg-[#FAF5E8] border-2 border-[#6C844C] rounded-[14px] w-full max-w-4xl my-2 sm:my-8 overflow-hidden shadow-2xl flex flex-col max-h-[96vh] sm:max-h-[92vh]">
        {/* Header Bar - Deep Slate with Green Accent */}
        <div className="bg-[#2E3F49] text-white p-4 sm:p-6 border-b border-[#6C844C]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <CreativeTechLogo variant="badge" size="md" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-sans font-bold text-lg sm:text-2xl text-white tracking-tight">
                  CreativeTech Studio
                </h3>
                <span className="text-[10px] font-sans uppercase font-bold tracking-widest bg-[#6C844C] text-[#000000] px-2 py-0.5 rounded-[4px]">
                  Digital Architect
                </span>
              </div>
              <p className="text-xs text-gray-300 mt-0.5">
                Creative Technology, Modern Web Platforms &amp; AI Solutions · Northwest Indiana
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <a
              href={STUDIO_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-green text-xs"
            >
              <span>Visit Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={onClose}
              className="p-2 text-gray-300 hover:text-white rounded-[4px] hover:bg-white/10 transition min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
              aria-label="Close Agency Profile"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Philosophy Strip */}
        <div className="bg-[#3C505C] text-[#FAF5E8] px-6 py-3 border-b border-[#6C844C]/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs font-sans">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-[#F9E6BF] shrink-0" />
            <span>
              <strong className="text-[#F9E6BF]">Guiding Philosophy:</strong>{' '}
              <em className="text-gray-200">“Understand the root challenge before selecting the appropriate technology.”</em>
            </span>
          </div>
          <span className="text-[#F9E6BF] text-[11px] font-semibold">20+ Years Digital Engineering Experience</span>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 font-sans text-[#1A1A1A] space-y-8 bg-white">
          {/* About CreativeTech Studio */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-[#9CACA7]/30 pb-2">
              <span className="eyebrow-light text-[#5F5933]">About the Studio</span>
              <h4 className="font-serif text-xl sm:text-2xl text-[#3C505C] font-medium">
                Bridging Technology, Design &amp; Local Business Modernization
              </h4>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">
              <strong>CreativeTech Studio</strong> (headed by Kelley’s 30-year friend and creative technologist) specializes in transforming legacy websites, digital bottlenecks, and fragmented operational systems into high-performance, modern web flagships.
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              With over two decades of experience spanning enterprise publishing, interactive media, WordPress ecosystems, and emerging generative AI tools, the studio brings top-tier architectural caliber to Northwest Indiana and Chicagoland community organizations.
            </p>
          </div>

          {/* Core Services Grid */}
          <div className="space-y-3">
            <span className="eyebrow-light text-[#5F5933] block">
              Core Capabilities &amp; Services
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="bg-[#FAF5E8] border border-[#9CACA7]/50 p-4 rounded-[8px] space-y-2">
                <div className="w-8 h-8 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-[#6C844C]" />
                </div>
                <h5 className="font-bold text-[#3C505C] text-sm">Web Modernization</h5>
                <p className="text-gray-600 leading-relaxed">
                  Replacing slow, outdated architectures with lightning-fast React and responsive frontends that load instantaneously on smartphones.
                </p>
              </div>

              <div className="bg-[#FAF5E8] border border-[#9CACA7]/50 p-4 rounded-[8px] space-y-2">
                <div className="w-8 h-8 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-[#6C844C]" />
                </div>
                <h5 className="font-bold text-[#3C505C] text-sm">AI for Small Business</h5>
                <p className="text-gray-600 leading-relaxed">
                  Custom AI implementations, rapid data prototyping, and automated workflows that eliminate repetitive administrative burdens.
                </p>
              </div>

              <div className="bg-[#FAF5E8] border border-[#9CACA7]/50 p-4 rounded-[8px] space-y-2">
                <div className="w-8 h-8 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center">
                  <Smartphone className="w-4 h-4 text-[#6C844C]" />
                </div>
                <h5 className="font-bold text-[#3C505C] text-sm">Operational Tools</h5>
                <p className="text-gray-600 leading-relaxed">
                  Mobile-first staff control panels, quick-tickers, real-time booking interfaces, and digital cost calculators.
                </p>
              </div>
            </div>
          </div>

          {/* LOFS Golf Club Showcase Case Study (Dark Accent Container) */}
          <div className="container-dark-accent p-6 rounded-[12px] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#6C844C]/40 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#6C844C]" />
                <span className="font-bold text-sm uppercase tracking-wider text-[#F9E6BF]">
                  Featured Project: LOFS Golf Club Digital Flagship
                </span>
              </div>
              <span className="text-xs text-[#FAF5E8]">Prepared for Matt Meneghetti &amp; Kelley</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5 text-gray-200">
                <strong className="text-white block text-sm">Why CreativeTech Studio Built This:</strong>
                <p className="leading-relaxed text-[#FAF5E8]">
                  As a 30-year friend of Kelley, I built this complete working prototype to demonstrate how Lakes of the Four Seasons can eliminate 15+ hours of pro shop phone calls weekly, unlock $49,000+ in annual TrackMan and tournament revenue, and honor the official LOFS Master Brand Playbook with zero POA server disruption.
                </p>
              </div>

              <div className="bg-[#2E3F49] p-4 rounded-[8px] border border-[#9CACA7]/40 space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F9E6BF] block">
                  Project Highlights:
                </span>
                <ul className="space-y-1.5 text-[#FAF5E8]">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#6C844C] shrink-0" />
                    <span>15-Second Mobile Pro Shop Quick-Ticker</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#6C844C] shrink-0" />
                    <span>Interactive 18-Hole Tactical Tour with pro tips</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#6C844C] shrink-0" />
                    <span>TrackMan 4 Indoor Simulator Booking Hub</span>
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#6C844C] shrink-0" />
                    <span>Turnkey Outing &amp; Sponsorship Estimators</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={handleDownloadPdf}
                className="btn-primary-green text-xs"
              >
                <Download className="w-3.5 h-3.5 text-[#000000]" />
                <span>Download Executive Brief (PDF)</span>
              </button>

              {onOpenExecutiveBrief && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenExecutiveBrief();
                  }}
                  className="btn-secondary-ghost text-xs"
                >
                  <FileText className="w-3.5 h-3.5 text-[#F9E6BF]" />
                  <span>View Project Brief</span>
                </button>
              )}

              {onOpenPitchDeck && (
                <button
                  onClick={() => {
                    onClose();
                    onOpenPitchDeck();
                  }}
                  className="bg-transparent border border-white/40 text-gray-200 px-4 py-2.5 rounded-[4px] font-semibold text-xs hover:bg-white/10 transition cursor-pointer min-h-[48px] flex items-center"
                >
                  <span>Pitch Deck &rarr;</span>
                </button>
              )}
            </div>
          </div>

          {/* Contact Direct Box */}
          <div className="border border-[#9CACA7]/50 rounded-[8px] p-5 bg-[#FAF5E8] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <span className="eyebrow-light text-[#5F5933] block">
                Direct Contact &amp; Engagement
              </span>
              <p className="text-xs text-gray-700">
                Ready to review this proposal with Matt Meneghetti, Kelley, or the LOFS POA Board.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-medium text-gray-800">
                <a href={`tel:${STUDIO_INFO.phone}`} className="flex items-center gap-1.5 hover:text-[#3C505C]">
                  <Phone className="w-3.5 h-3.5 text-[#3C505C]" />
                  <span>{STUDIO_INFO.phone}</span>
                </a>
                <a href={`mailto:${STUDIO_INFO.email}`} className="flex items-center gap-1.5 hover:text-[#3C505C]">
                  <Mail className="w-3.5 h-3.5 text-[#3C505C]" />
                  <span>{STUDIO_INFO.email}</span>
                </a>
                <a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#3C505C] hover:underline font-bold">
                  <Globe className="w-3.5 h-3.5 text-[#6C844C]" />
                  <span>creativetech.studio</span>
                  <ExternalLink className="w-2.5 h-2.5 text-gray-400" />
                </a>
              </div>
            </div>

            <a
              href={STUDIO_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-green shrink-0 flex items-center gap-1.5 text-xs"
            >
              <span>Explore Studio</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#000000]" />
            </a>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="bg-[#FAF5E8] border-t border-[#9CACA7]/30 px-6 py-4 flex justify-between items-center text-xs text-gray-600">
          <span>CreativeTech Studio © 2026 · Northwest Indiana</span>
          <button
            onClick={onClose}
            className="text-gray-700 hover:text-black font-semibold text-xs px-4 py-2 rounded-[4px] border border-[#9CACA7] hover:bg-white transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
