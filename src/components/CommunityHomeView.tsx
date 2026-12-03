import React, { useState } from 'react';
import { Calendar, Users, Shield, ArrowRight, FileText, MapPin, Phone, Download, X, CheckCircle2, BookOpen, Heart, Sparkles, Camera, Maximize2, Waves, Eye } from 'lucide-react';
import { COURSE_INFO, STUDIO_INFO, LOFS_COMMUNITY_PHOTOS } from '../data/golfData';

export interface CommunityHomeViewProps {
  setActiveTab: (tab: string) => void;
  onOpenPitchDeck?: () => void;
  onOpenExecutiveBrief?: () => void;
  onDownloadExecutiveBrief?: () => void;
  onOpenAgencyModal?: () => void;
}

export default function CommunityHomeView({ 
  setActiveTab,
  onOpenPitchDeck,
  onOpenExecutiveBrief,
  onDownloadExecutiveBrief: _onDownloadExecutiveBrief,
  onOpenAgencyModal: _onOpenAgencyModal
}: CommunityHomeViewProps) {
  const [isSeasonalModalOpen, setIsSeasonalModalOpen] = useState(false);
  const [isClubsModalOpen, setIsClubsModalOpen] = useState(false);
  const [selectedClub, setSelectedClub] = useState<string | null>(null);
  const [clubInquirySent, setClubInquirySent] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'Lakes & Boating' | 'Championship Golf' | 'Club Heritage'>('all');
  const [activeLightboxPhoto, setActiveLightboxPhoto] = useState<typeof LOFS_COMMUNITY_PHOTOS[0] | null>(null);

  const communityClubs = [
    {
      name: "LOFS Lions Club",
      category: "Civic & Service",
      schedule: "2nd & 4th Wednesday at 7:00 PM • Clubhouse Ballroom",
      contact: "Bob Henderson, President (219) 988-4301",
      desc: "Dedicated to local sight preservation, scholarships, community fireworks, and annual charity golf outings."
    },
    {
      name: "Four Seasons Garden Club",
      category: "Beautification & Nature",
      schedule: "1st Tuesday of the month at 10:00 AM",
      contact: "Mary Beth Davis, Coordinator",
      desc: "Planting and maintaining floral displays across all three gated entrances, clubhouse gardens, and lake parks."
    },
    {
      name: "LOFS Fishing & Conservation Club",
      category: "Lakes & Wildlife",
      schedule: "3rd Thursday of the month at 6:30 PM",
      contact: "Dave Miller, Lake Chairman",
      desc: "Fish stocking programs for Lake Holiday & Bass Lake, annual youth fishing derbies, and water quality testing."
    },
    {
      name: "Youth Sports & Soccer Association",
      category: "Recreation & Youth",
      schedule: "Spring & Fall Seasons • LOFS Athletic Fields",
      contact: "Coach Mark Reynolds",
      desc: "Community recreational youth soccer, tee-ball, and junior golf development programs with Matt Meneghetti, PGA."
    },
    {
      name: "Volunteer Fire Dept Auxiliary",
      category: "Community Safety",
      schedule: "Monthly meetings at Station 15",
      contact: "Station 15 Community Liaison",
      desc: "Supporting our dedicated LOFS Volunteer Fire Force through fundraisers, pancake breakfasts, and safety awareness."
    },
    {
      name: "Lake Shore Book & Discussion Guild",
      category: "Arts & Culture",
      schedule: "Last Thursday of the month at 7:00 PM • Grille Lounge",
      contact: "Sarah Jenkins, Host",
      desc: "Monthly literary discussions, guest authors, and friendly fellowship overlooking the lake at sunset."
    }
  ];

  return (
    <div className="bg-[#FCFAF5] text-[#021812] min-h-screen">
      
      {/* Editorial Proposal Callout Bar for Matt, Kelley & the Board */}
      {onOpenExecutiveBrief && (
        <aside aria-label="Executive Proposal" className="bg-[#FAF5E8] text-[#1A1A1A] px-4 py-2 text-center text-xs font-sans font-medium border-b border-[#9CACA7]/40">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="font-bold uppercase tracking-wider text-[#006B3F] flex items-center gap-1.5 text-[11px]">
                <Sparkles className="w-3.5 h-3.5 text-[#006B3F]" />
                Official LOFS Digital Architecture:
              </span>
              <span className="text-gray-700 hidden sm:inline">
                Presented for the LOFS Property Owners Association &amp; Golf Club Leadership.
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenExecutiveBrief}
                className="bg-[#006B3F] hover:bg-[#005431] text-white px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 transition shadow-xs cursor-pointer"
              >
                <Download className="w-3 h-3 text-white" />
                1-Click Executive PDF
              </button>
              {onOpenPitchDeck && (
                <button
                  onClick={onOpenPitchDeck}
                  className="bg-white border border-gray-300 hover:border-[#006B3F] text-[#021812] px-2.5 py-1 rounded text-[11px] font-bold uppercase tracking-wider transition cursor-pointer"
                >
                  Pitch Deck &rarr;
                </button>
              )}
            </div>
          </div>
        </aside>
      )}

      {/* Hero Banner Section with Authentic LOFS Aerial Backdrop (Official Style Guide: Deep Slate Lake #3C505C + Sand Cream #F9E6BF) */}
      <section className="relative bg-[#3C505C] text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-[#2E3F49]">
        {/* Authentic Local Aerial Lake & Fairway Photography */}
        <div 
          className="absolute inset-0 opacity-25 bg-cover bg-center filter contrast-105" 
          style={{ backgroundImage: `url('./images/lofs_aerial_lake_1791472835261.jpg')` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#3C505C] via-[#3C505C]/90 to-transparent"></div>

        <div className="relative max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-6">
            <span className="eyebrow-dark inline-block text-xs font-bold tracking-[1.5px] uppercase text-[#F9E6BF]">
              Official Community Portal • Crown Point, IN
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-tight text-white">
              Where Tradition Meets <span className="italic">Modern Living</span>.
            </h1>
            <p className="font-sans text-base sm:text-lg text-[#F9E6BF]/95 max-w-2xl leading-relaxed">
              Welcome to the digital gateway for Lakes of the Four Seasons. Access community updates, governance transparency, and neighborhood amenities seamlessly.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <button 
                onClick={() => setActiveTab('golf')}
                className="btn-primary-green"
              >
                <span>Explore Golf &amp; Tee Times</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
              <button 
                onClick={() => setActiveTab('poa')}
                className="btn-secondary-ghost"
              >
                View POA Updates
              </button>
              <button 
                onClick={() => setActiveTab('security')}
                className="btn-secondary-ghost"
              >
                <Shield className="w-4 h-4 mr-1.5" />
                <span>Security Patrol</span>
              </button>
            </div>
          </div>

          {/* Quick Snapshot Widget (Official Style Guide: Dark Accent Container #3C505C + Stroke Border #6C844C) */}
          <div className="lg:col-span-4 container-dark-accent bg-[#3C505C] border border-[#6C844C] rounded-[14px] p-6 space-y-4 shadow-xl text-white">
            <h3 className="font-serif text-xl font-bold border-b border-[#6C844C]/40 pb-2 text-white flex items-center justify-between">
              <span>Community Snapshot</span>
              <span className="text-[10px] font-mono text-[#F9E6BF] uppercase tracking-wider font-bold">24/7 Active</span>
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-[#F9E6BF]">Security Gate Dispatch:</span>
                <a href="tel:2199882111" className="font-bold text-white hover:text-[#F9E6BF] transition">
                  (219) 988-2111
                </a>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#F9E6BF]">Emergency Police / Fire:</span>
                <span className="font-bold text-red-300">Dial 911</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#F9E6BF]">POA Office Hours:</span>
                <span className="font-medium text-white">Mon–Fri 8am–4pm</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#F9E6BF]">Active Residents:</span>
                <span className="font-medium text-white">Over 7,500</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#F9E6BF]">Lakes &amp; Beaches:</span>
                <span className="font-medium text-white">4 Lakes • 5 Parks</span>
              </div>
            </div>

            {/* Read Seasonal Issue Button */}
            <button 
              onClick={() => setIsSeasonalModalOpen(true)}
              className="w-full bg-[#F9E6BF] hover:bg-white text-[#1A1A1A] py-3 rounded-[4px] font-bold text-center text-[13px] uppercase tracking-wider transition shadow-sm cursor-pointer flex items-center justify-center gap-2 min-h-[48px]"
            >
              <BookOpen className="w-4 h-4 text-[#3C505C]" />
              <span>Read Latest *Seasonal* Issue</span>
            </button>
          </div>
        </div>
      </section>

      {/* 12-Column Grid Layout Sections (Official Style Guide Rule 5: 1200px max-width) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="eyebrow-light inline-block text-xs font-bold uppercase tracking-[1.5px] text-[#5F5933]">
            Four Seasons Lifestyle
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight mb-4 text-[#3C505C] mt-2">
            The Heart of LOFS Life
          </h2>
          <p className="font-sans text-gray-700 text-base leading-relaxed">
            Designed around belonging, stability, volunteerism, and recreation. Navigate our pillars of community life below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Card 1: Golf & Recreation (Official Style Guide: Light Feature Card Container) */}
          <div className="card-light-feature bg-white rounded-[14px] border border-[#9CACA7] p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#3C505C] text-[#F9E6BF] rounded-[8px] flex items-center justify-center font-bold text-2xl group-hover:scale-105 transition-transform shadow-xs">
                ⛳
              </div>
              <h3 className="font-sans text-xl font-bold text-[#1A1A1A]">The Golf Club &amp; Amenities</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Experience our premier 18-hole championship layout, TrackMan 4 indoor simulator suites, 19th Hole Grille, and PGA instruction with Matt Meneghetti.
              </p>
            </div>
            <div className="pt-6">
              <button 
                onClick={() => setActiveTab('golf')}
                className="text-[#3C505C] hover:text-[#2E3F49] font-bold text-xs uppercase tracking-wider flex items-center space-x-1 cursor-pointer min-h-[44px]"
              >
                <span>Book Tee Time or Simulator</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Card 2: POA Governance & Safety */}
          <div className="card-light-feature bg-white rounded-[14px] border border-[#9CACA7] p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#3C505C] text-[#F9E6BF] rounded-[8px] flex items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
                <Shield className="w-6 h-6 text-[#F9E6BF]" />
              </div>
              <h3 className="font-sans text-xl font-bold text-[#1A1A1A]">POA &amp; Security Standards</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Transparent board meeting schedules, ACC architectural permitting guidelines, and 24/7 security patrol data infographics.
              </p>
            </div>
            <div className="pt-6">
              <button 
                onClick={() => setActiveTab('poa')}
                className="text-[#3C505C] hover:text-[#2E3F49] font-bold text-xs uppercase tracking-wider flex items-center space-x-1 cursor-pointer min-h-[44px]"
              >
                <span>View Governance Updates</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Card 3: Clubs & Volunteerism */}
          <div className="card-light-feature bg-white rounded-[14px] border border-[#9CACA7] p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-[#3C505C] text-[#F9E6BF] rounded-[8px] flex items-center justify-center group-hover:scale-105 transition-transform shadow-xs">
                <Users className="w-6 h-6 text-[#F9E6BF]" />
              </div>
              <h3 className="font-sans text-xl font-bold text-[#1A1A1A]">Clubs &amp; Community Voice</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Connect with the Lions Club, Garden Club, youth sports leagues, and lake conservation volunteers shaping our community.
              </p>
            </div>
            <div className="pt-6">
              <button 
                onClick={() => setIsClubsModalOpen(true)}
                className="text-[#3C505C] hover:text-[#2E3F49] font-bold text-xs uppercase tracking-wider flex items-center space-x-1 cursor-pointer min-h-[44px]"
              >
                <span>Find Your Group</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>

        {/* ==============================================================
            AUTHENTIC LOFS COMMUNITY & GOLF PHOTO GALLERY SHOWCASE
            ============================================================== */}
        <div className="mt-16 pt-8 border-t border-[#9CACA7]/40">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="eyebrow-light inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[1.5px] text-[#5F5933]">
                <Camera className="w-3.5 h-3.5 text-[#6C844C]" />
                Visual Community Showcase
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#3C505C] font-bold mt-1">
                Life at Four Seasons: Lakes, Golf &amp; Heritage
              </h3>
              <p className="font-sans text-xs sm:text-sm text-gray-700 mt-1 max-w-2xl">
                Experience the beauty of our private Northwest Indiana sanctuary through genuine resident and course photography. Click any photo to expand into high definition.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-1.5 text-xs">
              <button
                onClick={() => setGalleryFilter('all')}
                className={`px-3 py-1.5 rounded-[4px] font-bold uppercase text-[11px] tracking-wider transition cursor-pointer ${
                  galleryFilter === 'all'
                    ? 'bg-[#3C505C] text-white shadow-xs'
                    : 'bg-[#FAF5E8] text-[#3C505C] hover:bg-[#F0EAD6] border border-[#9CACA7]/40'
                }`}
              >
                All Photos ({LOFS_COMMUNITY_PHOTOS.length})
              </button>
              <button
                onClick={() => setGalleryFilter('Lakes & Boating')}
                className={`px-3 py-1.5 rounded-[4px] font-bold uppercase text-[11px] tracking-wider transition cursor-pointer ${
                  galleryFilter === 'Lakes & Boating'
                    ? 'bg-[#3C505C] text-white shadow-xs'
                    : 'bg-[#FAF5E8] text-[#3C505C] hover:bg-[#F0EAD6] border border-[#9CACA7]/40'
                }`}
              >
                Lakes &amp; Waterfront
              </button>
              <button
                onClick={() => setGalleryFilter('Championship Golf')}
                className={`px-3 py-1.5 rounded-[4px] font-bold uppercase text-[11px] tracking-wider transition cursor-pointer ${
                  galleryFilter === 'Championship Golf'
                    ? 'bg-[#3C505C] text-white shadow-xs'
                    : 'bg-[#FAF5E8] text-[#3C505C] hover:bg-[#F0EAD6] border border-[#9CACA7]/40'
                }`}
              >
                Championship Golf
              </button>
              <button
                onClick={() => setGalleryFilter('Club Heritage')}
                className={`px-3 py-1.5 rounded-[4px] font-bold uppercase text-[11px] tracking-wider transition cursor-pointer ${
                  galleryFilter === 'Club Heritage'
                    ? 'bg-[#3C505C] text-white shadow-xs'
                    : 'bg-[#FAF5E8] text-[#3C505C] hover:bg-[#F0EAD6] border border-[#9CACA7]/40'
                }`}
              >
                Heritage &amp; Clock
              </button>
            </div>
          </div>

          {/* Photos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LOFS_COMMUNITY_PHOTOS
              .filter(photo => galleryFilter === 'all' || photo.category === galleryFilter)
              .map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => setActiveLightboxPhoto(photo)}
                  className="card-light-feature p-3 rounded-[14px] bg-white border border-[#9CACA7]/50 hover:border-[#6C844C] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group cursor-pointer overflow-hidden"
                >
                  <div className="relative aspect-video rounded-[10px] overflow-hidden bg-[#FAF5E8]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3">
                      <span className="text-[10px] font-bold text-white uppercase tracking-wider bg-[#3C505C]/80 px-2 py-0.5 rounded-[4px] backdrop-blur-xs">
                        {photo.badge}
                      </span>
                      <span className="p-1 rounded-full bg-white/20 text-white backdrop-blur-xs">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 pb-1 space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-[#5F5933] font-semibold">
                      <span>{photo.location}</span>
                      <span className="text-[#6C844C] font-mono text-[10px]">LOFS 2026</span>
                    </div>
                    <h4 className="font-serif font-bold text-sm text-[#3C505C] group-hover:text-[#6C844C] transition-colors leading-tight">
                      {photo.title}
                    </h4>
                    <p className="text-[11px] text-gray-600 line-clamp-2 leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Community Pillars Callout */}
        <div className="mt-14 bg-[#FAF5E8] rounded-[14px] border border-[#9CACA7] p-8 sm:p-10 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-bold text-sm mx-auto md:mx-0">
                1
              </div>
              <h4 className="font-serif text-lg font-bold text-[#3C505C]">Year-Round Recreation</h4>
              <p className="text-xs text-gray-700 leading-relaxed">
                Four private lakes with boating and fishing, 18 holes of championship golf, community pool, parks, and winter TrackMan simulators.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-bold text-sm mx-auto md:mx-0">
                2
              </div>
              <h4 className="font-serif text-lg font-bold text-[#3C505C]">24/7 Gated Protection</h4>
              <p className="text-xs text-gray-700 leading-relaxed">
                Dedicated round-the-clock entrance security, vehicle RFID barcode access, lake water safety enforcement, and neighborhood patrol.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-8 h-8 rounded-full bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-bold text-sm mx-auto md:mx-0">
                3
              </div>
              <h4 className="font-serif text-lg font-bold text-[#3C505C]">Generational Stability</h4>
              <p className="text-xs text-gray-700 leading-relaxed">
                Established in 1968, LOFS offers strong property values, low Lake &amp; Porter County taxes, and an active volunteer community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Community Contacts Bar (Official Style Guide: Deep Slate Lake #3C505C footer block) */}
      <section className="bg-[#3C505C] text-white py-12 border-t border-[#2E3F49]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="font-serif text-lg font-bold mb-3 text-white">Lakes of the Four Seasons POA</h4>
            <p className="text-sm text-[#F9E6BF]/90 leading-relaxed">
              1286 Lake Shore Drive<br />
              Crown Point, IN 46307<br />
              <span className="text-xs text-[#F9E6BF]/70 mt-1 block">Phone: (219) 988-2581 • Gate Line: (219) 988-2111</span>
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold mb-3 text-white">Quick Portal Navigation</h4>
            <ul className="space-y-2 text-sm text-[#F9E6BF]">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-white transition text-left cursor-pointer font-medium">
                  • Community Home Portal
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('golf')} className="hover:text-white transition text-left cursor-pointer font-medium">
                  • Championship Golf &amp; Grille
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('poa')} className="hover:text-white transition text-left cursor-pointer font-medium">
                  • POA Board &amp; Governance
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('security')} className="hover:text-white transition text-left cursor-pointer font-medium">
                  • 24/7 Security Statistics &amp; Patrol
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg font-bold mb-3 text-white">Digital Community Gateway</h4>
            <p className="text-sm text-[#F9E6BF]/90 mb-3 leading-relaxed">
              Engineered for seamless mobile and desktop resident access, online tee sheets, and transparent governance.
            </p>
            <span className="text-xs text-[#F9E6BF]/60 block font-sans">
              © 2026 LOFS Community Ecosystem • Crown Point &amp; Winfield, IN.
            </span>
          </div>
        </div>
      </section>

      {/* MODAL 1: The Seasonal Magazine Digital Reader Modal */}
      {isSeasonalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FCFAF5] text-[#021812] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#006B3F]/40 flex flex-col">
            <div className="bg-[#021812] text-[#FCFAF5] p-5 flex items-start justify-between border-b border-[#006B3F]/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#006B3F] text-white flex items-center justify-center font-bold text-lg">
                  🍂
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#34D399]">Official Community Publication</span>
                  <h3 className="text-xl font-bold font-serif text-[#FCFAF5]">The Seasonal • Four Seasons Lakes News</h3>
                </div>
              </div>
              <button 
                onClick={() => setIsSeasonalModalOpen(false)}
                className="p-1 rounded text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5 flex-1">
              <div className="bg-[#FAF5E8] border border-[#6C844C]/30 rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#006B3F]">Current Edition</div>
                  <div className="font-bold text-base text-[#021812]">Fall &amp; Winter 2026 Comprehensive Issue</div>
                  <div className="text-xs text-gray-600">32 Full-Color Pages • Delivered to all 2,600+ LOFS Households</div>
                </div>
                <button
                  onClick={() => {
                    const blob = new Blob(["LOFS Seasonal Magazine - Official Fall Edition"], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'LOFS-The-Seasonal-Fall-2026.txt';
                    a.click();
                  }}
                  className="bg-[#006B3F] hover:bg-[#005431] text-white text-xs font-bold px-3 py-2 rounded flex items-center gap-1.5 shrink-0 cursor-pointer shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF Edition</span>
                </button>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Featured Articles &amp; Reports</h4>
                <div className="space-y-2 text-xs">
                  <div className="p-3 bg-white rounded border border-gray-200">
                    <span className="font-bold text-[#021812] block">1. President's Address: Lake Infrastructure &amp; 2027 Capital Reserves</span>
                    <span className="text-gray-600">By Tim O'Hanlon, POA Board President • Page 3</span>
                  </div>
                  <div className="p-3 bg-white rounded border border-gray-200">
                    <span className="font-bold text-[#021812] block">2. Golf Operations Year in Review &amp; Winter TrackMan Studio Opening</span>
                    <span className="text-gray-600">By Matt Meneghetti, PGA Head Professional • Page 8</span>
                  </div>
                  <div className="p-3 bg-white rounded border border-gray-200">
                    <span className="font-bold text-[#021812] block">3. 24/7 Security Department Upgrades &amp; RFID Barcode Decal Rollout</span>
                    <span className="text-gray-600">By LOFS Security Division • Page 14</span>
                  </div>
                  <div className="p-3 bg-white rounded border border-gray-200">
                    <span className="font-bold text-[#021812] block">4. Lions Club Holiday Parade &amp; Winter Festival Schedule</span>
                    <span className="text-gray-600">Community Activities Committee • Page 21</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF5E8] border-t border-gray-200 px-6 py-3 flex justify-between items-center text-xs text-gray-600">
              <span>Published monthly by Lakes of the Four Seasons POA</span>
              <button 
                onClick={() => setIsSeasonalModalOpen(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1.5 rounded font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: LOFS Community Clubs & Organizations Directory */}
      {isClubsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#FCFAF5] text-[#021812] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#006B3F]/40 flex flex-col">
            <div className="bg-[#021812] text-[#FCFAF5] p-5 flex items-start justify-between border-b border-[#006B3F]/40">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#006B3F] text-white flex items-center justify-center font-bold text-lg">
                  <Users className="w-5 h-5 text-[#34D399]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#34D399]">Community Fellowship</span>
                  <h3 className="text-xl font-bold font-serif text-[#FCFAF5]">LOFS Resident Clubs &amp; Groups</h3>
                </div>
              </div>
              <button 
                onClick={() => {
                  setIsClubsModalOpen(false);
                  setClubInquirySent(false);
                }}
                className="p-1 rounded text-white/70 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 flex-1">
              <p className="text-xs text-gray-600 leading-relaxed">
                Volunteering and club participation are the foundation of Lakes of the Four Seasons. Explore active homeowner organizations below or connect with group coordinators:
              </p>

              {clubInquirySent && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Your request has been routed to the club coordinator. You will receive meeting details via email!</span>
                </div>
              )}

              <div className="space-y-3">
                {communityClubs.map((club, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg border border-gray-200 hover:border-[#006B3F] transition space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-[#021812]">{club.name}</span>
                      <span className="text-[10px] uppercase font-bold text-[#006B3F] bg-emerald-50 px-2 py-0.5 rounded">
                        {club.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">{club.desc}</p>
                    <div className="flex flex-wrap items-center justify-between pt-1 text-[11px] text-gray-500 gap-1 border-t border-gray-100">
                      <span>📅 {club.schedule}</span>
                      <button 
                        onClick={() => {
                          setSelectedClub(club.name);
                          setClubInquirySent(true);
                        }}
                        className="text-[#006B3F] hover:underline font-semibold cursor-pointer"
                      >
                        Join / Connect &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#FAF5E8] border-t border-gray-200 px-6 py-3 flex justify-between items-center text-xs text-gray-600">
              <span>Have a new club idea? Register with the POA Activities Committee.</span>
              <button 
                onClick={() => {
                  setIsClubsModalOpen(false);
                  setClubInquirySent(false);
                }}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1.5 rounded font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Photo Modal */}
      {activeLightboxPhoto && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveLightboxPhoto(null)}
        >
          <div 
            className="bg-[#FAF5E8] rounded-[14px] max-w-4xl w-full max-h-[94vh] overflow-y-auto shadow-2xl border-2 border-[#6C844C] flex flex-col overflow-hidden text-[#1A1A1A]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#3C505C] text-white p-4 px-6 flex items-center justify-between border-b border-[#2E3F49]">
              <div className="flex items-center gap-2.5">
                <span className="text-[10px] bg-[#6C844C] text-[#000000] font-sans font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wider">
                  {activeLightboxPhoto.badge}
                </span>
                <span className="font-serif text-lg font-bold text-white">
                  {activeLightboxPhoto.title}
                </span>
              </div>
              <button
                onClick={() => setActiveLightboxPhoto(null)}
                className="p-1.5 rounded-[4px] text-gray-300 hover:text-white hover:bg-white/10 cursor-pointer transition"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Large Image Container */}
            <div className="relative bg-black flex items-center justify-center max-h-[60vh] overflow-hidden">
              <img
                src={activeLightboxPhoto.src}
                alt={activeLightboxPhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full h-auto max-h-[60vh] object-contain select-none"
              />
            </div>

            {/* Image Details Bar */}
            <div className="p-5 sm:p-6 space-y-3 bg-[#FAF5E8]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-[#9CACA7]/30 pb-2">
                <span className="font-bold text-[#3C505C] uppercase tracking-wider">
                  Location: {activeLightboxPhoto.location}
                </span>
                <span className="text-[#5F5933] font-semibold">
                  Category: {activeLightboxPhoto.category}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-800 leading-relaxed font-sans">
                {activeLightboxPhoto.caption}
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                {activeLightboxPhoto.category === 'Championship Golf' && (
                  <button
                    onClick={() => {
                      setActiveLightboxPhoto(null);
                      setActiveTab('course');
                    }}
                    className="btn-primary-green text-xs"
                  >
                    <span>View 18-Hole Tactical Guide &rarr;</span>
                  </button>
                )}
                {activeLightboxPhoto.category === 'Club Heritage' && (
                  <button
                    onClick={() => {
                      setActiveLightboxPhoto(null);
                      setActiveTab('leagues');
                    }}
                    className="btn-primary-slate text-xs"
                  >
                    <span>View WGA &amp; League Standings &rarr;</span>
                  </button>
                )}
                {activeLightboxPhoto.category === 'Lakes & Boating' && (
                  <button
                    onClick={() => {
                      setActiveLightboxPhoto(null);
                      setActiveTab('security');
                    }}
                    className="btn-primary-slate text-xs"
                  >
                    <span>View Lake Safety Regulations &rarr;</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
