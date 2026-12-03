import React, { useState } from 'react';
import { X, Shield, Lock, CreditCard, Car, Calendar, UserCheck, CheckCircle2, AlertCircle, ArrowRight, Phone } from 'lucide-react';
import { COURSE_INFO } from '../data/golfData';

interface MemberPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const MemberPortalModal: React.FC<MemberPortalModalProps> = ({ isOpen, onClose, onNavigateTab }) => {
  const [activePortalTab, setActivePortalTab] = useState<'login' | 'guestPass' | 'dues' | 'quickLinks'>('login');
  const [memberId, setMemberId] = useState('');
  const [password, setPassword] = useState('');
  const [isDemoLoggedIn, setIsDemoLoggedIn] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestPlate, setGuestPlate] = useState('');
  const [guestGate, setGuestGate] = useState('Main Gate (117th & Lake Shore Dr)');
  const [guestPassSubmitted, setGuestPassSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleDemoLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDemoLoggedIn(true);
  };

  const handleGuestPassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGuestPassSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-[#FCFAF5] text-[#021812] rounded-xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-[#006B3F]/30 relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#021812] text-[#FCFAF5] p-5 sm:p-6 border-b border-[#006B3F]/40 flex items-start justify-between relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#006B3F] flex items-center justify-center font-bold text-lg text-[#FCFAF5] shrink-0 border border-[#10B981]/40 shadow-inner">
              L
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#34D399] bg-[#006B3F]/40 px-2 py-0.5 rounded border border-[#10B981]/30">
                  Secure Resident Gateway
                </span>
                <span className="text-xs text-white/50">• Crown Point, IN</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-sans tracking-tight text-[#FCFAF5] mt-1">
                LOFS Member & Resident Portal
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition cursor-pointer"
            aria-label="Close Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Portal Sub-Navigation Tabs */}
        <div className="bg-[#FAF5E8] border-b border-[#9CACA7]/30 px-5 pt-3 flex gap-2 overflow-x-auto text-xs font-semibold">
          <button
            onClick={() => setActivePortalTab('login')}
            className={`pb-2.5 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activePortalTab === 'login'
                ? 'border-[#006B3F] text-[#006B3F] font-bold'
                : 'border-transparent text-gray-600 hover:text-[#006B3F]'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Account Login</span>
          </button>
          <button
            onClick={() => setActivePortalTab('guestPass')}
            className={`pb-2.5 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activePortalTab === 'guestPass'
                ? 'border-[#006B3F] text-[#006B3F] font-bold'
                : 'border-transparent text-gray-600 hover:text-[#006B3F]'
            }`}
          >
            <Car className="w-3.5 h-3.5" />
            <span>Dispatch Guest Pass</span>
          </button>
          <button
            onClick={() => setActivePortalTab('dues')}
            className={`pb-2.5 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activePortalTab === 'dues'
                ? 'border-[#006B3F] text-[#006B3F] font-bold'
                : 'border-transparent text-gray-600 hover:text-[#006B3F]'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>POA Dues & Billing</span>
          </button>
          <button
            onClick={() => setActivePortalTab('quickLinks')}
            className={`pb-2.5 px-3 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activePortalTab === 'quickLinks'
                ? 'border-[#006B3F] text-[#006B3F] font-bold'
                : 'border-transparent text-gray-600 hover:text-[#006B3F]'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Resident Directory</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-6 flex-1">
          {/* TAB 1: Account Login */}
          {activePortalTab === 'login' && (
            <div>
              {!isDemoLoggedIn ? (
                <form onSubmit={handleDemoLogin} className="space-y-4">
                  <div className="bg-[#FAF5E8] border border-[#6C844C]/30 rounded-lg p-3.5 text-xs text-gray-700 flex items-start gap-2.5">
                    <UserCheck className="w-4 h-4 text-[#006B3F] shrink-0 mt-0.5" />
                    <p>
                      Enter your <strong>LOFS Property Owner Lot Number</strong> or resident email to access private board meeting minutes, dues history, lake permits, and golf member privileges.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Resident Email or Lot #
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. lot4821@lofs.org or resident@gmail.com"
                      value={memberId}
                      onChange={(e) => setMemberId(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#006B3F]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Portal Password / PIN
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#006B3F]"
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input type="checkbox" defaultChecked className="rounded border-gray-300 text-[#006B3F]" />
                      <span>Remember my credentials</span>
                    </label>
                    <button type="button" className="text-[#006B3F] hover:underline font-semibold">
                      Forgot Password?
                    </button>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="submit"
                      className="flex-1 bg-[#006B3F] hover:bg-[#005431] text-white py-2.5 rounded font-semibold text-sm transition shadow flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Lock className="w-4 h-4" />
                      <span>Log In to Member Portal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMemberId('lot4821@lofs.org');
                        setPassword('DemoPass2026');
                        setIsDemoLoggedIn(true);
                      }}
                      className="bg-white border border-[#006B3F] text-[#006B3F] hover:bg-[#FAF5E8] py-2.5 px-4 rounded font-semibold text-xs transition cursor-pointer text-center"
                    >
                      Instant Resident Demo Login
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4 text-center py-4">
                  <div className="w-14 h-14 bg-emerald-100 text-[#006B3F] rounded-full mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#021812]">Welcome back, Robert &amp; Susan Miller</h3>
                    <p className="text-xs text-gray-600 mt-1">Lot #4821 • 1412 Lake Shore Dr • Gated Account Verified</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-2">
                    <div className="bg-white border border-gray-200 rounded p-3">
                      <div className="text-[10px] uppercase font-bold text-gray-500">2026 POA Annual Dues</div>
                      <div className="text-sm font-bold text-emerald-700 mt-0.5">Paid in Full ($2,140.00)</div>
                      <div className="text-[11px] text-gray-500 mt-1">Receipt #POA-2026-8902</div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded p-3">
                      <div className="text-[10px] uppercase font-bold text-gray-500">Golf Club Membership</div>
                      <div className="text-sm font-bold text-[#006B3F] mt-0.5">Full Family All-Access</div>
                      <div className="text-[11px] text-gray-500 mt-1">Unlimited Tee Times &amp; TrackMan</div>
                    </div>
                  </div>
                  <div className="flex gap-2 justify-center pt-2">
                    <button
                      onClick={() => {
                        if (onNavigateTab) onNavigateTab('teetimes');
                        onClose();
                      }}
                      className="bg-[#006B3F] hover:bg-[#005431] text-white text-xs font-bold py-2 px-4 rounded"
                    >
                      Book Resident Tee Time &rarr;
                    </button>
                    <button
                      onClick={() => setIsDemoLoggedIn(false)}
                      className="bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs font-semibold py-2 px-3 rounded"
                    >
                      Log Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Dispatch Guest Pass */}
          {activePortalTab === 'guestPass' && (
            <div className="space-y-4">
              {!guestPassSubmitted ? (
                <form onSubmit={handleGuestPassSubmit} className="space-y-3.5">
                  <div className="bg-[#FAF5E8] border border-[#6C844C]/30 rounded-lg p-3 text-xs text-gray-700">
                    <strong className="text-[#006B3F]">24/7 Security Dispatch Notice:</strong> Passes submitted here sync directly to the gate guard terminal to fast-track your visitors without phone call delays.
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Guest / Contractor Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Anderson (or ABC Landscaping)"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#006B3F]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Vehicle License Plate (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. IN 428-XYZ"
                        value={guestPlate}
                        onChange={(e) => setGuestPlate(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#006B3F]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                        Expected Entry Gate
                      </label>
                      <select
                        value={guestGate}
                        onChange={(e) => setGuestGate(e.target.value)}
                        className="w-full bg-white border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-[#006B3F]"
                      >
                        <option>Main Gate (117th & Lake Shore Dr)</option>
                        <option>East Gate (County Line Rd)</option>
                        <option>South Gate (State Road 231)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#006B3F] hover:bg-[#005431] text-white py-2.5 rounded font-semibold text-sm transition shadow flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Authorize Immediate Gate Entry</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-4 space-y-3">
                  <div className="w-12 h-12 bg-emerald-100 text-[#006B3F] rounded-full mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-bold text-base text-[#021812]">Guest Pass Authorized</h3>
                  <p className="text-xs text-gray-600">
                    <strong>{guestName || 'Your guest'}</strong> has been added to the Security Guard dispatch terminal for <strong>{guestGate}</strong> with 24-hour clearance.
                  </p>
                  <button
                    onClick={() => setGuestPassSubmitted(false)}
                    className="text-xs text-[#006B3F] font-bold underline"
                  >
                    Issue Another Visitor Pass
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: POA Dues & Billing */}
          {activePortalTab === 'dues' && (
            <div className="space-y-4">
              <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gray-500">Assessment Breakdown</span>
                    <h3 className="text-base font-bold text-[#021812] mt-0.5">2026 Annual POA Operations Assessment</h3>
                    <p className="text-xs text-gray-600 mt-1">
                      Includes 24/7 security gate patrol, 4 recreational lakes maintenance, clubhouse upkeep, snow removal, and reserve fund.
                    </p>
                  </div>
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-2.5 py-1 rounded">
                    Due March 31
                  </span>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div>
                    <span className="text-gray-500 block">Annual Assessment:</span>
                    <strong className="text-gray-800">$1,895.00</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Road Reserve:</span>
                    <strong className="text-gray-800">$245.00</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Total Due:</span>
                    <strong className="text-[#006B3F] font-bold text-sm">$2,140.00</strong>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => {
                      if (onNavigateTab) onNavigateTab('poa');
                      onClose();
                    }}
                    className="bg-[#006B3F] text-white hover:bg-[#005431] px-4 py-2 rounded text-xs font-semibold cursor-pointer"
                  >
                    View Full POA Financial Reports &rarr;
                  </button>
                  <a
                    href={`tel:${COURSE_INFO.phoneMainPOA}`}
                    className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-3 py-2 rounded text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call POA Office (219) 988-2581</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: Directory & Support */}
          {activePortalTab === 'quickLinks' && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600">Quick Resident Contacts</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="bg-white p-3 rounded border border-gray-200">
                  <div className="font-bold text-[#006B3F]">24/7 Security Dispatch</div>
                  <div className="text-gray-600">(219) 988-2111 (Direct Gate Line)</div>
                </div>
                <div className="bg-white p-3 rounded border border-gray-200">
                  <div className="font-bold text-[#006B3F]">POA Management Office</div>
                  <div className="text-gray-600">(219) 988-2581 • Mon–Fri 8am–4pm</div>
                </div>
                <div className="bg-white p-3 rounded border border-gray-200">
                  <div className="font-bold text-[#006B3F]">Championship Golf Pro Shop</div>
                  <div className="text-gray-600">(219) 988-2201 • Head Pro Matt Meneghetti</div>
                </div>
                <div className="bg-white p-3 rounded border border-gray-200">
                  <div className="font-bold text-[#006B3F]">19th Hole Grille &amp; Patio</div>
                  <div className="text-gray-600">(219) 988-2282 • Dining &amp; Curbside Pick-up</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-[#FAF5E8] border-t border-[#9CACA7]/30 px-5 py-3 flex items-center justify-between text-xs text-gray-600">
          <span>Lakes of the Four Seasons POA &amp; Golf Club • Crown Point, Indiana</span>
          <button
            onClick={onClose}
            className="text-gray-700 hover:text-black font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
