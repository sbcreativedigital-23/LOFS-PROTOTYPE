import React, { useState, useEffect } from 'react';
import MasterHeader from './components/MasterHeader';
import CommunityHomeView from './components/CommunityHomeView';
import GolfAppView from './components/GolfAppView';
import GrilleDiningView from './components/GrilleDiningView';
import { DiningView } from './components/DiningView';
import PoaSecurityView from './components/PoaSecurityView';
import { POAGovernanceView } from './components/POAGovernanceView';
import { SecurityView } from './components/SecurityView';
import { MemberPortalModal } from './components/MemberPortalModal';
import { PitchDeckModal } from './components/PitchDeckModal';
import { ProposalDocumentsModal } from './components/ProposalDocumentsModal';
import { ExecutiveProjectBriefModal } from './components/ExecutiveProjectBriefModal';
import { AgencyBrandModal } from './components/AgencyBrandModal';
import { AgencyFloatingBadge } from './components/AgencyFloatingBadge';
import { ColorSchemeModal } from './components/ColorSchemeModal';
import { ColorSchemeProvider } from './context/ColorSchemeContext';
import { Footer } from './components/Footer';
import { INITIAL_CONDITIONS } from './data/golfData';
import { DailyConditions } from './types';
import { generateExecutiveProjectBriefPdf } from './utils/generateExecutivePdf';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [conditions, setConditions] = useState<DailyConditions>(INITIAL_CONDITIONS);
  const [isPitchDeckOpen, setIsPitchDeckOpen] = useState<boolean>(false);
  const [isProposalDocsOpen, setIsProposalDocsOpen] = useState<boolean>(false);
  const [isExecutiveBriefOpen, setIsExecutiveBriefOpen] = useState<boolean>(false);
  const [isAgencyModalOpen, setIsAgencyModalOpen] = useState<boolean>(false);
  const [isMemberPortalOpen, setIsMemberPortalOpen] = useState<boolean>(false);

  // Scroll to top whenever tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const handleDownloadExecutiveBrief = () => {
    try {
      generateExecutiveProjectBriefPdf();
    } catch (e) {
      console.error('Failed to generate PDF:', e);
    }
  };

  return (
    <ColorSchemeProvider>
      <div className="min-h-screen flex flex-col bg-[#FCFAF5] text-[#1A1A1A] font-sans selection:bg-[#003B23] selection:text-[#E1B132]">
        {/* Master Community & Golf Portal Header */}
        <MasterHeader
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          conditions={conditions}
          setConditions={setConditions}
          onOpenMemberPortal={() => setIsMemberPortalOpen(true)}
          onOpenPitchDeck={() => setIsPitchDeckOpen(true)}
          onOpenExecutiveBrief={() => setIsExecutiveBriefOpen(true)}
          onOpenAgencyModal={() => setIsAgencyModalOpen(true)}
        />

        {/* Main Content Router */}
        <main className="flex-grow">
          {activeTab === 'home' && (
            <CommunityHomeView
              setActiveTab={setActiveTab}
              onOpenPitchDeck={() => setIsPitchDeckOpen(true)}
              onOpenExecutiveBrief={() => setIsExecutiveBriefOpen(true)}
              onDownloadExecutiveBrief={handleDownloadExecutiveBrief}
              onOpenAgencyModal={() => setIsAgencyModalOpen(true)}
            />
          )}

          {activeTab === 'golf' && (
            <GolfAppView
              initialSubTab="overview"
              onOpenPitchDeck={() => setIsPitchDeckOpen(true)}
              onOpenExecutiveBrief={() => setIsExecutiveBriefOpen(true)}
              onDownloadExecutiveBrief={handleDownloadExecutiveBrief}
              onOpenAgencyModal={() => setIsAgencyModalOpen(true)}
            />
          )}

          {(activeTab === 'grille' || activeTab === 'dining') && (
            <GrilleDiningView setActiveTab={setActiveTab} />
          )}

          {activeTab === 'poa' && (
            <PoaSecurityView 
              initialTab="overview"
              setActiveTab={setActiveTab} 
              onOpenMemberPortal={() => setIsMemberPortalOpen(true)} 
            />
          )}

          {activeTab === 'security' && (
            <PoaSecurityView 
              initialTab="ebike"
              setActiveTab={setActiveTab} 
              onOpenMemberPortal={() => setIsMemberPortalOpen(true)} 
            />
          )}

          {activeTab === 'faq' && (
            <PoaSecurityView 
              initialTab="faq"
              setActiveTab={setActiveTab} 
              onOpenMemberPortal={() => setIsMemberPortalOpen(true)} 
            />
          )}

          {/* Deep link direct sub-tabs handled smoothly by GolfAppView */}
          {['teetimes', 'course', 'simulator', 'proshop', 'leagues', 'outings', 'clubhouse'].includes(activeTab) && (
            <GolfAppView
              initialSubTab={activeTab}
              onOpenPitchDeck={() => setIsPitchDeckOpen(true)}
              onOpenExecutiveBrief={() => setIsExecutiveBriefOpen(true)}
              onDownloadExecutiveBrief={handleDownloadExecutiveBrief}
              onOpenAgencyModal={() => setIsAgencyModalOpen(true)}
            />
          )}
        </main>

        {/* Global Resident & Member Portal Modal */}
        <MemberPortalModal
          isOpen={isMemberPortalOpen}
          onClose={() => setIsMemberPortalOpen(false)}
          onNavigateTab={(tab) => {
            setActiveTab(tab);
            setIsMemberPortalOpen(false);
          }}
        />

        {/* Color Scheme Variation Detail Modal */}
        <ColorSchemeModal />

        {/* Persistent Floating Agency Showcase Badge */}
        <AgencyFloatingBadge
          onOpenAgencyModal={() => setIsAgencyModalOpen(true)}
          onOpenExecutiveBrief={() => setIsExecutiveBriefOpen(true)}
        />

        {/* CreativeTech Studio Agency Profile & Case Study Modal */}
        <AgencyBrandModal
          isOpen={isAgencyModalOpen}
          onClose={() => setIsAgencyModalOpen(false)}
          onOpenExecutiveBrief={() => {
            setIsAgencyModalOpen(false);
            setIsExecutiveBriefOpen(true);
          }}
          onOpenProposalDocs={() => {
            setIsAgencyModalOpen(false);
            setIsProposalDocsOpen(true);
          }}
          onOpenPitchDeck={() => {
            setIsAgencyModalOpen(false);
            setIsPitchDeckOpen(true);
          }}
        />

        {/* 1-Click Executive PDF & Project Brief Modal */}
        <ExecutiveProjectBriefModal
          isOpen={isExecutiveBriefOpen}
          onClose={() => setIsExecutiveBriefOpen(false)}
          onOpenPitchDeck={() => {
            setIsExecutiveBriefOpen(false);
            setIsPitchDeckOpen(true);
          }}
          onOpenProposalDocs={() => {
            setIsExecutiveBriefOpen(false);
            setIsProposalDocsOpen(true);
          }}
        />

        {/* Formal Proposal Documents Dossier Modal */}
        <ProposalDocumentsModal
          isOpen={isProposalDocsOpen}
          onClose={() => setIsProposalDocsOpen(false)}
          onOpenPitchDeck={() => {
            setIsProposalDocsOpen(false);
            setIsPitchDeckOpen(true);
          }}
          onOpenExecutiveBrief={() => {
            setIsProposalDocsOpen(false);
            setIsExecutiveBriefOpen(true);
          }}
        />

        {/* Proposal Pitch Deck Modal for Matt & Kelley */}
        <PitchDeckModal
          isOpen={isPitchDeckOpen}
          onClose={() => setIsPitchDeckOpen(false)}
          onNavigateTab={(tab) => {
            setActiveTab(tab);
            setIsPitchDeckOpen(false);
          }}
          onOpenProposalDocs={() => {
            setIsPitchDeckOpen(false);
            setIsProposalDocsOpen(true);
          }}
          onOpenExecutiveBrief={() => {
            setIsPitchDeckOpen(false);
            setIsExecutiveBriefOpen(true);
          }}
        />

        {/* Refined Footer */}
        <Footer
          setActiveTab={setActiveTab}
          onOpenPitchDeck={() => setIsPitchDeckOpen(true)}
          onOpenProposalDocs={() => setIsProposalDocsOpen(true)}
          onOpenExecutiveBrief={() => setIsExecutiveBriefOpen(true)}
          onDownloadExecutiveBrief={handleDownloadExecutiveBrief}
          onOpenAgencyModal={() => setIsAgencyModalOpen(true)}
        />
      </div>
    </ColorSchemeProvider>
  );
}
