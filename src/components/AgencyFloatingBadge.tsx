import React, { useState } from 'react';
import { Sparkles, ExternalLink, Download, ChevronUp, ChevronDown, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/golfData';
import { CreativeTechLogo } from './CreativeTechLogo';
import { generateExecutiveProjectBriefPdf } from '../utils/generateExecutivePdf';

interface AgencyFloatingBadgeProps {
  onOpenAgencyModal: () => void;
  onOpenExecutiveBrief: () => void;
}

export const AgencyFloatingBadge: React.FC<AgencyFloatingBadgeProps> = ({
  onOpenAgencyModal,
  onOpenExecutiveBrief: _onOpenExecutiveBrief
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  const handleQuickDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      generateExecutiveProjectBriefPdf();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 print:hidden select-none">
      {!isExpanded ? (
        // Collapsed Floating Pill
        <div 
          onClick={() => setIsExpanded(true)}
          className="bg-[#2E3F49] text-white hover:bg-[#3C505C] p-1.5 pr-3 sm:pr-3.5 rounded-full border border-[#6C844C] shadow-2xl flex items-center gap-2 sm:gap-2.5 cursor-pointer transition-all duration-200 hover:scale-105 group backdrop-blur-md"
          title="Designed & Architected by CreativeTech Studio (creativetech.studio)"
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#3C505C] border border-[#6C844C] flex items-center justify-center text-[#F9E6BF] shrink-0">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#6C844C] group-hover:rotate-12 transition-transform" />
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1 leading-none">
              <span className="font-sans font-black text-[11px] sm:text-xs text-white tracking-tight">creativetech</span>
              <span className="font-sans font-black text-[11px] sm:text-xs text-[#F9E6BF] tracking-tight">.studio</span>
            </div>
            <span className="text-[8px] sm:text-[9px] font-sans uppercase font-bold tracking-wider text-gray-300 mt-0.5">
              Digital Architect
            </span>
          </div>
          <ChevronUp className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gray-300 group-hover:text-white transition-colors" />
        </div>
      ) : (
        // Expanded Agency Card
        <div className="bg-[#2E3F49] text-white rounded-[12px] border-2 border-[#6C844C] p-4 shadow-2xl w-[calc(100vw-1.5rem)] max-w-xs sm:w-80 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-[#9CACA7]/30">
            <a 
              href={STUDIO_INFO.website} 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:opacity-90 transition"
            >
              <CreativeTechLogo variant="badge" size="sm" />
            </a>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsExpanded(false)}
                className="text-gray-300 hover:text-white p-1 rounded hover:bg-white/10 cursor-pointer"
                title="Collapse"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsDismissed(true)}
                className="text-gray-300 hover:text-white p-1 rounded hover:bg-white/10 cursor-pointer"
                title="Dismiss Badge"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="py-3 space-y-2 text-xs">
            <p className="text-gray-200 leading-snug">
              Digital flagship prototype engineered for <strong className="text-white">LOFS Golf Club</strong> by <strong className="text-[#F9E6BF]">CreativeTech Studio</strong>.
            </p>
            <p className="text-[11px] text-[#FAF5E8]/80 italic">
              “Understand the root challenge before selecting the appropriate technology.”
            </p>
          </div>

          <div className="pt-2 border-t border-[#9CACA7]/30 flex flex-col gap-2">
            <button
              onClick={() => {
                setIsExpanded(false);
                onOpenAgencyModal();
              }}
              className="w-full bg-[#3C505C] text-white hover:bg-[#344650] border border-[#6C844C] py-2.5 px-3 rounded-[4px] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#6C844C]" />
              <span>Studio Profile &amp; Case Study</span>
            </button>

            <button
              onClick={(e) => {
                handleQuickDownload(e);
              }}
              className="btn-primary-green w-full py-2.5 px-3 flex items-center justify-center gap-1.5 shadow-sm text-xs"
            >
              <Download className="w-3.5 h-3.5 text-white" />
              <span>1-Click Executive PDF</span>
            </button>

            <a
              href={STUDIO_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center text-xs text-[#F9E6BF] hover:underline flex items-center justify-center gap-1 pt-1 font-semibold"
            >
              <span>creativetech.studio</span>
              <ExternalLink className="w-3 h-3 text-gray-300" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
