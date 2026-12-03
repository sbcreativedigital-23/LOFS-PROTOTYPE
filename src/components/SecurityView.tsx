import React, { useState } from 'react';
import { Shield, ShieldAlert, Phone, Car, Compass, AlertCircle, CheckCircle2, Waves, Eye, Clock, BarChart3, Lock, Users } from 'lucide-react';
import { COURSE_INFO } from '../data/golfData';

interface SecurityViewProps {
  setActiveTab: (tab: string) => void;
  onOpenMemberPortal?: () => void;
}

export const SecurityView: React.FC<SecurityViewProps> = ({ setActiveTab, onOpenMemberPortal }) => {
  const [selectedMonth, setSelectedMonth] = useState('October 2026');

  const statsCards = [
    { label: "Community Patrol Miles", value: "3,840 mi", note: "Continuous 24/7 roving subdivision coverage", icon: Car },
    { label: "Resident Gate Scans", value: "48,920", note: "RFID & barcode scans across 3 entry gates", icon: Shield },
    { label: "Guest Passes Cleared", value: "4,215", note: "Authorized visitors, deliveries & contractors", icon: CheckCircle2 },
    { label: "Lake Watercraft Inspections", value: "142", note: "Boating decals, wake zones & safety compliance", icon: Waves },
  ];

  const safetyRules = [
    { title: "Subdivision Speed Limit: 20 MPH", desc: "Enforced by radar patrol for pedestrian, golf cart, and children safety across all 35+ miles of private roads." },
    { title: "Resident RFID & Barcode Decals", desc: "Affixed to bottom left corner of driver windshield for instant automated gate arm access without queuing." },
    { title: "Authorized Golf Cart Operation", desc: "Drivers must possess a valid driver’s license. Headlights required after dusk. Carts must be registered with the POA." },
    { title: "Lake Surface Hours & Wake Rules", desc: "Speed/ski boat hours conclude at dusk. Counter-clockwise traffic pattern strictly enforced on Lake Holiday." },
  ];

  return (
    <div className="bg-[#FAF5E8] min-h-screen pb-20">
      {/* Banner */}
      <section className="bg-[#021812] text-[#FCFAF5] py-14 sm:py-18 px-4 sm:px-6 lg:px-8 border-b border-[#006B3F]/40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#34D399_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#006B3F]/40 border border-[#10B981]/40 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#34D399] mb-4">
            <Shield className="w-3.5 h-3.5" />
            <span>24/7 Security &amp; Public Safety Division</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-sans tracking-tight text-[#FCFAF5] max-w-3xl leading-tight">
            Security Department &amp; Community Operations
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#FCFAF5]/80 max-w-2xl leading-relaxed font-sans">
            Guarding the peace, privacy, and safety of Lakes of the Four Seasons round-the-clock with dedicated gate staffing, continuous roving patrol, and lake safety enforcement.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="tel:2199882111"
              className="bg-[#DC2626] hover:bg-[#B91C1C] text-white px-5 py-2.5 rounded font-bold text-sm transition shadow flex items-center gap-2"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>24/7 Gate Dispatch: (219) 988-2111</span>
            </a>
            <button
              onClick={() => {
                if (onOpenMemberPortal) onOpenMemberPortal();
              }}
              className="bg-[#006B3F] hover:bg-[#005431] text-white px-4 py-2.5 rounded font-semibold text-sm transition flex items-center gap-1.5 cursor-pointer"
            >
              <Car className="w-4 h-4" />
              <span>Fast-Dispatch Guest Pass</span>
            </button>
            <button
              onClick={() => setActiveTab('poa')}
              className="bg-transparent hover:bg-white/10 text-[#FCFAF5] border border-white/30 px-4 py-2.5 rounded font-semibold text-sm transition flex items-center gap-1.5"
            >
              <Shield className="w-4 h-4 text-[#34D399]" />
              <span>POA Board Governance &rarr;</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {/* Urgent Emergency Callout Box */}
        <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-r-xl shadow-xs mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-red-900 font-bold block text-sm">Emergency Dispatch Guidelines:</strong>
              <span className="text-red-800">
                For life-threatening medical, fire, or police emergencies, dial <strong>911 immediately</strong> (Lake County / Porter County 911). For gated entrance issues, guest clearance, barking dog complaints, or suspicious vehicle reports, dial LOFS Security Dispatch directly at <strong>(219) 988-2111</strong>.
              </span>
            </div>
          </div>
          <a
            href="tel:911"
            className="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded text-xs text-center shrink-0"
          >
            Dial 911
          </a>
        </div>

        {/* Live Monthly Activity Stats */}
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-200 mb-4 gap-2">
            <div>
              <h2 className="text-xl font-bold text-[#021812] flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#006B3F]" />
                <span>Monthly Community Security Statistics</span>
              </h2>
              <p className="text-xs text-gray-600 mt-0.5">Transparent patrol enforcement and gate activity records.</p>
            </div>
            <span className="text-xs font-bold bg-[#FAF5E8] border border-[#6C844C]/40 text-[#006B3F] px-3 py-1 rounded">
              Current Period: {selectedMonth}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statsCards.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="bg-white p-5 rounded-xl border border-[#9CACA7]/40 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">{stat.label}</span>
                    <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#006B3F] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#021812] mt-2 font-mono">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-gray-600 mt-1.5 leading-snug">
                    {stat.note}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Two Column Layout: Gates & Safety Guidelines */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Gated Entrances Breakdown */}
          <div className="bg-white rounded-xl border border-[#9CACA7]/40 p-6 shadow-xs space-y-4">
            <h3 className="text-lg font-bold text-[#021812] flex items-center gap-2 pb-3 border-b border-gray-100">
              <Lock className="w-5 h-5 text-[#006B3F]" />
              <span>LOFS Gated Access Points</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-[#FAF5E8]/60 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between font-bold text-sm text-[#021812]">
                  <span>1. Main Gate (117th &amp; Lake Shore Dr)</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">24/7 Staffed</span>
                </div>
                <p className="text-gray-600 mt-1">
                  Primary resident RFID lane &amp; dedicated visitor verification lane. Commercial contractors and delivery trucks must enter via Main Gate.
                </p>
              </div>

              <div className="p-3.5 bg-[#FAF5E8]/60 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between font-bold text-sm text-[#021812]">
                  <span>2. East Gate (County Line Road)</span>
                  <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded">Automated Barcode / Keyfob</span>
                </div>
                <p className="text-gray-600 mt-1">
                  Resident decal scanner lane and registered guest PIN keypad entry. Camera monitored 24/7.
                </p>
              </div>

              <div className="p-3.5 bg-[#FAF5E8]/60 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between font-bold text-sm text-[#021812]">
                  <span>3. South Gate (State Road 231)</span>
                  <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded">Resident Automated</span>
                </div>
                <p className="text-gray-600 mt-1">
                  Direct resident access connecting to Crown Point and Winfield commercial corridors. Automated gates monitored via remote CCTV.
                </p>
              </div>
            </div>
          </div>

          {/* Community Safety Codes & Speed Regulations */}
          <div className="bg-white rounded-xl border border-[#9CACA7]/40 p-6 shadow-xs space-y-4">
            <h3 className="text-lg font-bold text-[#021812] flex items-center gap-2 pb-3 border-b border-gray-100">
              <Eye className="w-5 h-5 text-[#006B3F]" />
              <span>Community Regulations &amp; Enforcement</span>
            </h3>

            <div className="space-y-3">
              {safetyRules.map((rule, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                  <CheckCircle2 className="w-4 h-4 text-[#006B3F] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[#021812]">{rule.title}</div>
                    <div className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">{rule.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-[#FAF5E8] border border-[#6C844C]/30 rounded text-xs text-gray-700 flex items-center justify-between">
              <span>Have a question about vehicle registration decals?</span>
              <a href={`tel:${COURSE_INFO.phoneMainPOA}`} className="font-bold text-[#006B3F] underline">
                Call POA Office
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
