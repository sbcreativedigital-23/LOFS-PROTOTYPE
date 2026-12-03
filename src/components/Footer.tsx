import React from 'react';
import { ExternalLink, Sparkles, MapPin, Phone, FileText, Download, Globe, Mail, Lightbulb, Palette } from 'lucide-react';
import { COURSE_INFO, STUDIO_INFO } from '../data/golfData';
import { CreativeTechLogo } from './CreativeTechLogo';
import { useColorScheme } from '../context/ColorSchemeContext';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenPitchDeck: () => void;
  onOpenProposalDocs: () => void;
  onOpenExecutiveBrief?: () => void;
  onDownloadExecutiveBrief?: () => void;
  onOpenAgencyModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ 
  setActiveTab, 
  onOpenPitchDeck, 
  onOpenProposalDocs,
  onOpenExecutiveBrief,
  onDownloadExecutiveBrief: _onDownloadExecutiveBrief,
  onOpenAgencyModal
}) => {
  const { activeScheme, setIsPaletteModalOpen } = useColorScheme();

  return (
    <footer className="bg-[#FAF5E8] text-[#1A1A1A] border-t border-[#9CACA7]/40 pt-12 pb-12 font-sans">
      {/* Prominent Proposal Documents Banner at Bottom of Project (Light Card Container) */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-white border-2 border-[#6C844C] rounded-[14px] p-6 sm:p-8 shadow-lg flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <a 
                href={STUDIO_INFO.website} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:opacity-90 transition inline-block"
                title="CreativeTech Studio"
              >
                <CreativeTechLogo variant="badge" size="sm" />
              </a>
              <span className="text-xs uppercase tracking-widest font-bold text-[#3C505C] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#6C844C]" />
                Executive Redesign Brief &amp; Proposal Dossier
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#3C505C]">
              LOFS Golf Digital Redesign Proposal Documents
            </h3>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-light">
              Formal project brief, Style Guide compliance matrix, ROI analysis (+$49,600 projected annual value &amp; 15 hrs weekly phone savings), and 1-click printable board brief prepared for Matt Meneghetti &amp; Kelley.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
            {onOpenExecutiveBrief && (
              <button
                onClick={onOpenExecutiveBrief}
                className="btn-primary-green flex items-center justify-center gap-2 whitespace-nowrap"
                title="Open 1-Click Executive PDF / Project Brief"
              >
                <Download className="w-4 h-4 text-white" />
                <span>1-Click PDF Brief</span>
              </button>
            )}
            <button
              onClick={onOpenProposalDocs}
              className="bg-white text-[#3C505C] border-2 border-[#3C505C] hover:bg-[#3C505C] hover:text-white px-4 py-3 rounded-[4px] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 whitespace-nowrap transition cursor-pointer min-h-[48px] shadow-xs"
            >
              <FileText className="w-4 h-4 text-[#3C505C]" />
              <span>Full Dossier</span>
            </button>
            <button
              onClick={onOpenPitchDeck}
              className="bg-white border border-[#9CACA7] text-gray-700 px-4 py-3 rounded-[4px] font-bold text-xs uppercase tracking-wider hover:bg-[#FAF5E8] transition flex items-center justify-center gap-1.5 min-h-[48px] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#6C844C]" />
              <span>Slide Deck</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand Col */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="w-9 h-9 rounded-full border border-[#6C844C] flex items-center justify-center bg-white shadow-xs">
              <span className="text-[#3C505C] font-serif font-bold text-base">4S</span>
            </div>
            <span className="font-serif text-xl tracking-wide text-[#3C505C] font-bold">LOFS GOLF CLUB</span>
          </div>
          <p className="text-xs text-[#5F5933] leading-relaxed font-semibold">
            {COURSE_INFO.tagline}
          </p>
          <p className="text-xs text-gray-600 leading-relaxed font-light">
            Championship parkland golf and premier clubhouse hospitality in the gated lakeside community of Lakes of the Four Seasons, Crown Point, Indiana.
          </p>
          <div className="pt-2 space-y-2.5">
            {onOpenExecutiveBrief && (
              <button
                onClick={onOpenExecutiveBrief}
                className="text-xs text-[#3C505C] hover:text-[#6C844C] hover:underline flex items-center gap-1.5 font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#6C844C]" />
                1-Click Executive PDF / Project Brief
              </button>
            )}
            <button
              onClick={onOpenProposalDocs}
              className="text-xs text-gray-700 hover:text-[#3C505C] flex items-center gap-1.5 font-medium cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#6C844C]" />
              Access Proposal Documents &amp; Board Memo
            </button>
            <button
              onClick={onOpenPitchDeck}
              className="text-xs text-gray-700 hover:text-[#3C505C] flex items-center gap-1.5 font-semibold cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#6C844C]" />
              View Proposal Pitch &amp; Playbook Alignment
            </button>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#3C505C] mb-4">Course &amp; Amenities</h4>
          <ul className="space-y-2 text-xs text-gray-700">
            <li><button onClick={() => setActiveTab('teetimes')} className="hover:text-[#6C844C] transition">Real-Time Tee Times</button></li>
            <li><button onClick={() => setActiveTab('course')} className="hover:text-[#6C844C] transition">18-Hole Tactical Guide</button></li>
            <li><button onClick={() => setActiveTab('simulator')} className="hover:text-[#6C844C] transition">TrackMan 4 Winter Studio</button></li>
            <li><button onClick={() => setActiveTab('leagues')} className="hover:text-[#6C844C] transition">Leagues &amp; Tournaments</button></li>
            <li><button onClick={() => setActiveTab('proshop')} className="hover:text-[#6C844C] transition">Pro Shop &amp; Instruction</button></li>
            <li><button onClick={() => setActiveTab('dining')} className="hover:text-[#6C844C] transition">19th Hole Grille</button></li>
            <li><button onClick={() => setActiveTab('outings')} className="hover:text-[#6C844C] transition">Outings &amp; Sponsorships</button></li>
          </ul>
        </div>

        {/* Official POA Portals */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#3C505C] mb-4">Official Community Hub</h4>
          <ul className="space-y-2 text-xs text-gray-700">
            <li>
              <button
                onClick={() => setActiveTab('poa')}
                className="hover:text-[#6C844C] transition font-medium text-left"
              >
                POA Board &amp; Governance
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('security')}
                className="hover:text-[#6C844C] transition font-medium text-left"
              >
                24/7 Security &amp; Gate Stats
              </button>
            </li>
            <li>
              <button
                onClick={() => setActiveTab('golf')}
                className="hover:text-[#6C844C] transition font-medium text-left"
              >
                Golf &amp; Recreation Central
              </button>
            </li>
            <li>
              <a
                href={COURSE_INFO.oldWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#6C844C] transition flex items-center gap-1"
              >
                Legacy LOFS Golf Page <ExternalLink className="w-3 h-3 text-gray-400" />
              </a>
            </li>
            <li>
              <a
                href="https://www.lofs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#6C844C] transition flex items-center gap-1"
              >
                LOFS Main Community Portal <ExternalLink className="w-3 h-3 text-gray-400" />
              </a>
            </li>
          </ul>
        </div>

        {/* Directory & Hours */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-[#3C505C] mb-4">Directory &amp; Hours</h4>
          <div className="space-y-2 text-xs text-gray-700">
            <p className="flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#6C844C] shrink-0 mt-0.5" />
              <span>{COURSE_INFO.address}</span>
            </p>
            <p className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#6C844C] shrink-0" />
              <span>Pro Shop: <strong>{COURSE_INFO.phoneProShop}</strong></span>
            </p>
            <p className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#6C844C] shrink-0" />
              <span>19th Hole: <strong>{COURSE_INFO.phoneGrille}</strong></span>
            </p>
            <div className="pt-2 text-[11px] text-[#3C505C] bg-white p-2.5 rounded-[4px] border border-[#9CACA7]/40 shadow-2xs">
              Pro Shop Opens Daily 6:30 AM · First Tee 7:00 AM
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated CreativeTech Studio Agency Spotlight Card (Light Surface) */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-[#9CACA7]/30">
        <div className="bg-white border border-[#9CACA7]/50 rounded-[14px] p-6 sm:p-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 shadow-md">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="hover:opacity-90 transition">
                <CreativeTechLogo variant="badge" size="md" />
              </a>
              <span className="text-xs uppercase tracking-widest font-bold text-[#3C505C] bg-[#FAF5E8] px-2.5 py-1 rounded-[4px] border border-[#6C844C]">
                Digital Transformation Architect
              </span>
            </div>
            
            <p className="text-sm text-gray-700 leading-relaxed font-light">
              This interactive digital flagship prototype was architected and built by <strong className="text-[#3C505C]">CreativeTech Studio</strong> (Kelley's 30-year friend with over 20 years in digital strategy, web systems, and modern AI engineering) to showcase the true potential of LOFS Golf Club.
            </p>

            <div className="flex items-center gap-2 text-xs text-gray-600 italic">
              <Lightbulb className="w-3.5 h-3.5 text-[#6C844C] shrink-0" />
              <span>“Understand the root challenge before selecting the appropriate technology.”</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs pt-1 text-gray-700">
              <a href={`tel:${STUDIO_INFO.phone}`} className="flex items-center gap-1.5 hover:text-[#3C505C] transition">
                <Phone className="w-3.5 h-3.5 text-[#6C844C]" />
                <span>{STUDIO_INFO.phone}</span>
              </a>
              <a href={`mailto:${STUDIO_INFO.email}`} className="flex items-center gap-1.5 hover:text-[#3C505C] transition">
                <Mail className="w-3.5 h-3.5 text-[#6C844C]" />
                <span>{STUDIO_INFO.email}</span>
              </a>
              <a href={STUDIO_INFO.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[#3C505C] hover:underline font-bold">
                <Globe className="w-3.5 h-3.5 text-[#6C844C]" />
                <span>creativetech.studio</span>
                <ExternalLink className="w-2.5 h-2.5 text-gray-400" />
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
            {onOpenAgencyModal && (
              <button
                onClick={onOpenAgencyModal}
                className="btn-primary-green flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Studio Case Study</span>
              </button>
            )}
            <a
              href={STUDIO_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#3C505C] border-2 border-[#3C505C] hover:bg-[#3C505C] hover:text-white px-4 py-3 rounded-[4px] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 whitespace-nowrap transition cursor-pointer min-h-[48px] shadow-xs"
            >
              <span>Visit Studio</span>
              <ExternalLink className="w-4 h-4 text-[#3C505C]" />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-[#9CACA7]/30 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-600 gap-3">
        <p>© 2026 Lakes of the Four Seasons Golf Club · All Rights Reserved</p>
        <div className="flex flex-wrap items-center gap-3 text-gray-700">
          {onOpenExecutiveBrief && (
            <>
              <button 
                onClick={onOpenExecutiveBrief} 
                className="text-[#3C505C] hover:underline flex items-center gap-1 font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#6C844C]" />
                1-Click Executive PDF Brief
              </button>
              <span>·</span>
            </>
          )}
          <button 
            onClick={onOpenProposalDocs} 
            className="text-gray-700 hover:text-[#3C505C] hover:underline flex items-center gap-1 font-medium cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#6C844C]" />
            Proposal Documents
          </button>
          <span>·</span>
          <button
            onClick={() => setIsPaletteModalOpen(true)}
            className="hover:underline flex items-center gap-1 font-bold cursor-pointer text-[#3C505C]"
            title="Preview Color Scheme Variations"
          >
            <Palette className="w-3.5 h-3.5 text-[#6C844C]" />
            Theme: {activeScheme.name}
          </button>
          <span>·</span>
          <span className="text-gray-500 flex items-center gap-1.5">
            Engineered by{' '}
            <a 
              href={STUDIO_INFO.website} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#3C505C] hover:underline font-semibold"
            >
              CreativeTech Studio
            </a>{' '}
            (30-Year Friend of Kelley)
          </span>
        </div>
      </div>
    </footer>
  );
};
