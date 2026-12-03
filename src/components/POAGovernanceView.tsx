import React, { useState } from 'react';
import { Shield, FileText, Calendar, Users, Award, Download, CheckCircle2, ChevronRight, Phone, Mail, AlertCircle, Home, Compass } from 'lucide-react';
import { COURSE_INFO } from '../data/golfData';

interface POAGovernanceViewProps {
  setActiveTab: (tab: string) => void;
  onOpenMemberPortal?: () => void;
}

export const POAGovernanceView: React.FC<POAGovernanceViewProps> = ({ setActiveTab, onOpenMemberPortal }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'minutes' | 'acc' | 'budget'>('all');

  const boardMembers = [
    { name: "Tim O'Hanlon", role: "Board President", term: "Term: 2024–2027", focus: "Infrastructure & Security Oversight" },
    { name: "Patricia 'Pat' Gallagher", role: "Vice President", term: "Term: 2023–2026", focus: "Lakes & Environmental Management" },
    { name: "David Kozlowski", role: "Treasurer", term: "Term: 2024–2027", focus: "Finance, Reserves & Golf Operations" },
    { name: "Jennifer Reynolds", role: "Secretary", term: "Term: 2025–2028", focus: "Communications & Resident Affairs" },
    { name: "Michael Vance", role: "Director at Large", term: "Term: 2023–2026", focus: "Parks, Recreation & Facilities" },
  ];

  const meetings = [
    { date: "Monday, Nov 17, 2026", time: "7:00 PM CST", title: "Monthly Open Board of Directors Meeting", location: "LOFS Seasons Club Ballroom & Zoom Stream", status: "Upcoming Agenda Posted" },
    { date: "Monday, Dec 15, 2026", time: "7:00 PM CST", title: "Annual Budget Review & Assessment Ratification", location: "Clubhouse Main Hall", status: "Open to All Residents" },
    { date: "Monday, Jan 19, 2027", time: "7:00 PM CST", title: "Winter Operations & Lake Dredging Update", location: "Clubhouse Main Hall", status: "Scheduled" },
  ];

  const recentDocs = [
    { title: "Four Seasons Lakes News — Fall Official Issue", type: "Newsletter", date: "October 2026", pages: "24 Pages", size: "3.4 MB" },
    { title: "2026 Approved Annual Operating Budget & Reserve Study", type: "Financials", date: "Adopted Nov 2025", pages: "18 Pages", size: "1.9 MB" },
    { title: "Architectural Control Committee (ACC) Guidelines & Permit Packet", type: "ACC Covenants", date: "Updated 2026", pages: "12 Pages", size: "850 KB" },
    { title: "LOFS Lake Watercraft Registration, Decal & Docking Regulations", type: "Regulations", date: "2026 Season", pages: "6 Pages", size: "420 KB" },
    { title: "Board Meeting Minutes — Official Certified Record", type: "Minutes", date: "September 2026", pages: "5 Pages", size: "310 KB" },
  ];

  return (
    <div className="bg-[#FAF5E8] min-h-screen pb-20">
      {/* Editorial Header Banner */}
      <section className="bg-[#021812] text-[#FCFAF5] py-14 sm:py-18 px-4 sm:px-6 lg:px-8 border-b border-[#006B3F]/40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#34D399_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#006B3F]/40 border border-[#10B981]/40 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#34D399] mb-4">
            <Shield className="w-3.5 h-3.5" />
            <span>Official POA Governance Portal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans tracking-tight text-[#FCFAF5] max-w-3xl leading-tight">
            Lakes of the Four Seasons Property Owners Association
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#FCFAF5]/80 max-w-2xl leading-relaxed font-sans">
            Guiding Northwest Indiana’s premier private lake community since 1968. Responsible stewardship of four pristine lakes, 18-hole championship golf, round-the-clock security, and resident fellowship.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`tel:${COURSE_INFO.phoneMainPOA}`}
              className="bg-[#006B3F] hover:bg-[#005431] text-white px-5 py-2.5 rounded font-semibold text-sm transition shadow flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>POA Office: (219) 988-2581</span>
            </a>
            <button
              onClick={() => setActiveTab('security')}
              className="bg-transparent hover:bg-white/10 text-[#FCFAF5] border border-white/30 px-4 py-2.5 rounded font-semibold text-sm transition flex items-center gap-1.5"
            >
              <Shield className="w-4 h-4 text-[#34D399]" />
              <span>24/7 Security Patrol & Stats &rarr;</span>
            </button>
            <button
              onClick={() => setActiveTab('golf')}
              className="bg-transparent hover:bg-white/10 text-[#FCFAF5] border border-white/30 px-4 py-2.5 rounded font-semibold text-sm transition flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4 text-[#34D399]" />
              <span>Golf &amp; Recreation &rarr;</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Grid Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {/* Quick Numbers Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-white p-4 rounded-xl border border-[#9CACA7]/40 shadow-sm mb-10">
          <div className="p-2 border-r border-gray-100 last:border-0">
            <div className="text-[11px] uppercase font-bold text-gray-500">Established Community</div>
            <div className="text-xl sm:text-2xl font-bold text-[#006B3F]">1968</div>
            <div className="text-[11px] text-gray-600 mt-0.5">58 Years of Generational Stability</div>
          </div>
          <div className="p-2 border-r border-gray-100 last:border-0">
            <div className="text-[11px] uppercase font-bold text-gray-500">Private Recreational Lakes</div>
            <div className="text-xl sm:text-2xl font-bold text-[#006B3F]">4 Lakes</div>
            <div className="text-[11px] text-gray-600 mt-0.5">Holiday, Bass, Trout &amp; Big Lake</div>
          </div>
          <div className="p-2 border-r border-gray-100 last:border-0">
            <div className="text-[11px] uppercase font-bold text-gray-500">Full-Time Security</div>
            <div className="text-xl sm:text-2xl font-bold text-[#006B3F]">24/7/365</div>
            <div className="text-[11px] text-gray-600 mt-0.5">Gated Entrances &amp; Armed Patrol</div>
          </div>
          <div className="p-2">
            <div className="text-[11px] uppercase font-bold text-gray-500">Resident Lots &amp; Homes</div>
            <div className="text-xl sm:text-2xl font-bold text-[#006B3F]">2,600+</div>
            <div className="text-[11px] text-gray-600 mt-0.5">Crown Point / Winfield, IN</div>
          </div>
        </div>

        {/* Section 1: Board of Directors & Governance Roster */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl border border-[#9CACA7]/40 p-6 shadow-xs">
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div>
                  <h2 className="text-xl font-bold text-[#021812] flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#006B3F]" />
                    <span>LOFS POA Board of Directors</span>
                  </h2>
                  <p className="text-xs text-gray-600 mt-0.5">Elected volunteer homeowner leadership representing our 2,600+ property community.</p>
                </div>
              </div>

              <div className="divide-y divide-gray-100 mt-2">
                {boardMembers.map((member, i) => (
                  <div key={i} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="font-bold text-sm text-[#021812]">{member.name}</div>
                      <div className="text-xs font-semibold text-[#006B3F]">{member.role}</div>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-xs text-gray-600">{member.focus}</div>
                      <div className="text-[10px] font-mono text-gray-400">{member.term}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 p-3.5 bg-[#FAF5E8] rounded-lg border border-[#6C844C]/30 text-xs text-gray-700 flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#006B3F] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#021812]">Contacting the Board:</strong> Property owners in good standing may submit agenda requests and inquiries directly through the POA Office or at the open public forum of any monthly meeting.
                </div>
              </div>
            </div>

            {/* Upcoming Board Meetings */}
            <div className="bg-white rounded-xl border border-[#9CACA7]/40 p-6 shadow-xs">
              <h2 className="text-xl font-bold text-[#021812] flex items-center gap-2 pb-3 border-b border-gray-100">
                <Calendar className="w-5 h-5 text-[#006B3F]" />
                <span>2026 Public Meeting Schedule &amp; Agendas</span>
              </h2>

              <div className="space-y-3 mt-4">
                {meetings.map((m, idx) => (
                  <div key={idx} className="p-3.5 bg-[#FAF5E8]/60 hover:bg-[#FAF5E8] rounded-lg border border-gray-200 transition">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="font-bold text-sm text-[#021812]">{m.title}</span>
                      <span className="text-[11px] font-bold text-[#006B3F] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded self-start sm:self-auto">
                        {m.status}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 mt-1 flex flex-wrap gap-x-4 gap-y-1">
                      <span>📅 {m.date}</span>
                      <span>⏰ {m.time}</span>
                      <span>📍 {m.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Official Documents & ACC Permitting */}
          <div className="space-y-6">
            {/* Quick Actions Card */}
            <div className="bg-[#021812] text-[#FCFAF5] rounded-xl p-5 border border-[#006B3F]/40 shadow-sm">
              <h3 className="text-base font-bold text-[#FCFAF5] flex items-center gap-2">
                <Home className="w-4 h-4 text-[#34D399]" />
                <span>Resident Self-Service</span>
              </h3>
              <p className="text-xs text-white/70 mt-1">
                Fast digital access to homeowner dues, gate codes, and amenity registrations.
              </p>

              <div className="mt-4 space-y-2">
                <button
                  onClick={() => {
                    if (onOpenMemberPortal) onOpenMemberPortal();
                  }}
                  className="w-full bg-[#006B3F] hover:bg-[#005431] text-white py-2 px-3 rounded text-xs font-semibold text-center transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Launch Resident Member Portal</span>
                </button>
                <button
                  onClick={() => setActiveTab('security')}
                  className="w-full bg-white/10 hover:bg-white/15 text-white py-2 px-3 rounded text-xs font-semibold text-center transition flex items-center justify-center gap-1.5"
                >
                  <span>Request Guest Security Pass</span>
                </button>
                <button
                  onClick={() => setActiveTab('teetimes')}
                  className="w-full bg-white/10 hover:bg-white/15 text-white py-2 px-3 rounded text-xs font-semibold text-center transition flex items-center justify-center gap-1.5"
                >
                  <span>Book Resident Golf Tee Time</span>
                </button>
              </div>
            </div>

            {/* Official Publications & Documents Download */}
            <div className="bg-white rounded-xl border border-[#9CACA7]/40 p-5 shadow-xs">
              <h3 className="text-base font-bold text-[#021812] flex items-center gap-2 pb-3 border-b border-gray-100">
                <FileText className="w-4 h-4 text-[#006B3F]" />
                <span>Official POA Documents</span>
              </h3>

              <div className="space-y-2.5 mt-3">
                {recentDocs.map((doc, idx) => (
                  <div key={idx} className="p-2.5 rounded bg-gray-50 hover:bg-[#FAF5E8] border border-gray-200 transition">
                    <div className="text-xs font-bold text-[#021812] leading-snug">{doc.title}</div>
                    <div className="flex items-center justify-between text-[10px] text-gray-500 mt-1">
                      <span>{doc.type} • {doc.date}</span>
                      <span className="font-mono text-[#006B3F] font-bold">PDF ({doc.size})</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 text-center">
                <span className="text-[11px] text-gray-500">Need a past deed covenant or survey? Contact the POA front desk.</span>
              </div>
            </div>

            {/* Architectural Control Committee (ACC) Card */}
            <div className="bg-white rounded-xl border border-[#9CACA7]/40 p-5 shadow-xs">
              <h3 className="text-base font-bold text-[#021812] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#006B3F]" />
                <span>ACC Permits &amp; Guidelines</span>
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                Protecting neighborhood property values and lakefront aesthetics. All external home improvements, roof changes, boat docks, fences, and tree removals require prior ACC permit review.
              </p>
              <div className="mt-3 text-xs space-y-1.5 text-gray-700">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#006B3F]" />
                  <span>Meetings: 1st &amp; 3rd Thursday at 7:00 PM</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#006B3F]" />
                  <span>Submissions due 7 business days prior</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
