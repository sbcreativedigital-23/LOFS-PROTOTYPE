import React from 'react';
import { Compass, Calendar, Sparkles, MapPin, Trophy, Users, Shield, ArrowRight, Phone, Clock, Flag, Award } from 'lucide-react';
import { COURSE_INFO, TEES_DATA, PRO_SHOP_STAFF } from '../data/golfData';

interface GolfHubViewProps {
  setActiveTab: (tab: string) => void;
}

export const GolfHubView: React.FC<GolfHubViewProps> = ({ setActiveTab }) => {
  const golfSections = [
    {
      id: 'teetimes',
      title: 'Tee Times & Daily Rates',
      subtitle: 'Public & Resident Booking',
      desc: 'Reserve tee times online with guaranteed resident discount rates, electric cart pairings, and senior specials.',
      tag: 'Live Booking Engine',
      badgeColor: 'bg-emerald-100 text-emerald-800'
    },
    {
      id: 'course',
      title: '18-Hole Tactical Tour',
      subtitle: 'Championship Parkland Layout',
      desc: 'Explore hole-by-hole drone imagery, yardages, pro tips by Matt Meneghetti, and water hazard tactical guides.',
      tag: 'Par 72 • 6,450 Yds',
      badgeColor: 'bg-blue-100 text-blue-800'
    },
    {
      id: 'simulator',
      title: 'TrackMan 4 Simulator Studio',
      subtitle: 'Winter & Year-Round Studio',
      desc: 'Dual dual-radar bays with 280+ PGA Tour virtual courses, club delivery analysis, and indoor winter leagues.',
      tag: 'TrackMan 4 HD',
      badgeColor: 'bg-amber-100 text-amber-800'
    },
    {
      id: 'dining',
      title: '19th Hole Grille',
      subtitle: 'Lakeview Clubhouse Dining',
      desc: 'Craft smashburgers, jumbo wings, local craft drafts, and sunset patio views after your round.',
      tag: 'Open to Public',
      badgeColor: 'bg-stone-100 text-stone-800'
    },
    {
      id: 'leagues',
      title: 'Leagues & Tournaments',
      subtitle: 'Competitive & Social Play',
      desc: 'Join Tuesday Men’s League, Wednesday Ladies’ Scramble, Thursday Senior Blitz, and Club Championship majors.',
      tag: 'Weekly Flights',
      badgeColor: 'bg-purple-100 text-purple-800'
    },
    {
      id: 'proshop',
      title: 'Pro Shop & PGA Instruction',
      subtitle: 'Equipment, Apparel & Coaching',
      desc: 'Titleist, Callaway, TaylorMade, Ping fitting carts with lessons by PGA Head Professional Matt Meneghetti.',
      tag: 'PGA Certified',
      badgeColor: 'bg-teal-100 text-teal-800'
    },
    {
      id: 'outings',
      title: 'Outings & Corporate Events',
      subtitle: 'Full-Service Tournament Hosting',
      desc: 'Complete shotgun tournament coordination, tailored catering banquets, hole sponsorships, and scoring.',
      tag: '2026 Reservations',
      badgeColor: 'bg-indigo-100 text-indigo-800'
    }
  ];

  return (
    <div className="bg-[#FAF5E8] min-h-screen pb-20">
      {/* Editorial Banner */}
      <section className="bg-[#021812] text-[#FCFAF5] py-14 sm:py-18 px-4 sm:px-6 lg:px-8 border-b border-[#006B3F]/40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#34D399_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#006B3F]/40 border border-[#10B981]/40 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#34D399] mb-4">
            <Compass className="w-3.5 h-3.5" />
            <span>Golf &amp; Recreation Central Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans tracking-tight text-[#FCFAF5] max-w-3xl leading-tight">
            Championship Golf &amp; Modern Recreation
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#FCFAF5]/80 max-w-2xl leading-relaxed font-sans">
            18 championship parkland holes carved around Northwest Indiana’s lakes. Home to dual TrackMan 4 indoor simulator suites, PGA golf instruction, vibrant leagues, and the legendary 19th Hole Grille.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveTab('teetimes')}
              className="bg-[#006B3F] hover:bg-[#005431] text-white px-5 py-2.5 rounded font-bold text-sm transition shadow flex items-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Tee Time Online</span>
            </button>
            <button
              onClick={() => setActiveTab('course')}
              className="bg-transparent hover:bg-white/10 text-[#FCFAF5] border border-white/30 px-4 py-2.5 rounded font-semibold text-sm transition flex items-center gap-1.5 cursor-pointer"
            >
              <Flag className="w-4 h-4 text-[#34D399]" />
              <span>18-Hole Course Tour</span>
            </button>
            <button
              onClick={() => setActiveTab('simulator')}
              className="bg-transparent hover:bg-white/10 text-[#FCFAF5] border border-white/30 px-4 py-2.5 rounded font-semibold text-sm transition flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#34D399]" />
              <span>TrackMan Simulators</span>
            </button>
            <a
              href={`tel:${COURSE_INFO.phoneProShop}`}
              className="bg-white/10 hover:bg-white/20 text-[#FCFAF5] px-4 py-2.5 rounded font-semibold text-sm transition flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4 text-[#34D399]" />
              <span>Pro Shop: {COURSE_INFO.phoneProShop}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Grid Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {/* Quick Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-[#9CACA7]/40 shadow-sm mb-10">
          <div className="p-2 border-r border-gray-100 last:border-0">
            <div className="text-[11px] uppercase font-bold text-gray-500">Par &amp; Length</div>
            <div className="text-xl sm:text-2xl font-bold text-[#006B3F]">Par 72</div>
            <div className="text-[11px] text-gray-600 mt-0.5">6,450 Championship Yards</div>
          </div>
          <div className="p-2 border-r border-gray-100 last:border-0">
            <div className="text-[11px] uppercase font-bold text-gray-500">PGA Direction</div>
            <div className="text-xl sm:text-2xl font-bold text-[#006B3F]">Matt Meneghetti</div>
            <div className="text-[11px] text-gray-600 mt-0.5">Head PGA Professional &amp; Kelley</div>
          </div>
          <div className="p-2 border-r border-gray-100 last:border-0">
            <div className="text-[11px] uppercase font-bold text-gray-500">TrackMan 4 HD</div>
            <div className="text-xl sm:text-2xl font-bold text-[#006B3F]">2 Simulator Bays</div>
            <div className="text-[11px] text-gray-600 mt-0.5">Year-Round Indoor Studio</div>
          </div>
          <div className="p-2">
            <div className="text-[11px] uppercase font-bold text-gray-500">Public &amp; Resident</div>
            <div className="text-xl sm:text-2xl font-bold text-[#006B3F]">Open to All</div>
            <div className="text-[11px] text-gray-600 mt-0.5">Preferred Resident Rates</div>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {golfSections.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="bg-white rounded-xl border border-[#9CACA7]/40 hover:border-[#006B3F] p-6 shadow-xs hover:shadow-md transition cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded ${item.badgeColor}`}>
                    {item.tag}
                  </span>
                  <span className="text-xs font-semibold text-gray-400 group-hover:text-[#006B3F] transition">
                    Explore &rarr;
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#021812] group-hover:text-[#006B3F] transition">
                  {item.title}
                </h3>
                <div className="text-xs font-semibold text-[#5F5933] mb-2">{item.subtitle}</div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#006B3F]">
                <span>Launch {item.title}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
