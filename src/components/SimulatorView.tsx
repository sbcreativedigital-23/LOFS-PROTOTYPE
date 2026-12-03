import React, { useState } from 'react';
import { Monitor, CheckCircle2, Calendar, Clock, DollarSign, Trophy, Sparkles, Shield, User } from 'lucide-react';

export const SimulatorView: React.FC = () => {
  const [form, setForm] = useState({
    date: '2026-11-15',
    timeSlot: '04:00 PM - 06:00 PM',
    bay: 'Bay 1 - TrackMan 4 Pro (Pebble Beach Suite)',
    players: '4 Players',
    hours: '2 Hours ($90)',
    name: '',
    email: '',
    phone: '',
    addGrillePackage: true
  });

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setErrorMessage("Please enter lead player name and email address.");
      return;
    }
    setErrorMessage('');
    setBookingConfirmed(true);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="eyebrow-light mb-1">Year-Round Championship Golf</div>
        <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-serif font-normal text-[#3C505C] mt-1">TrackMan 4 Indoor Simulator Studio</h2>
        <p className="text-sm font-sans text-[#1A1A1A] mt-2">
          Keep your swing sharp all winter long. Play Pebble Beach, St Andrews, and 140+ tour venues in climate-controlled luxury with live food and beverage service.
        </p>
        <div className="w-16 h-1 bg-[#6C844C] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Hero Showcase with Photo */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-center">
        <div className="lg:col-span-7 relative rounded-[14px] overflow-hidden border border-[#9CACA7] shadow-md aspect-video sm:aspect-auto sm:h-[420px]">
          <img
            src="./images/lofs_indoor_simulator_1791121335489.jpg"
            alt="LOFS TrackMan 4 Indoor Simulator Studio"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = './images/lofs_indoor_simulator_1791121335489.jpg';
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <span className="text-xs font-sans uppercase tracking-widest text-[#F9E6BF] font-bold">Dual Radar Flight Tracking</span>
            <h3 className="font-serif text-2xl sm:text-3xl mt-1 text-white">Tour-Grade Launch Monitor Technology</h3>
            <p className="text-xs text-gray-200 mt-1 max-w-xl">
              Ball speed, launch angle, spin axis, club path, and impact location analyzed with PGA Tour precision.
            </p>
          </div>
        </div>

        {/* Light Feature Card Container: Simulator Rates & Specifications */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border-2 border-[#6C844C] rounded-[14px] p-6 sm:p-8 space-y-4 shadow-md text-[#1A1A1A]">
            <div className="eyebrow-light text-[#5F5933]">Simulator Rates &amp; Details</div>
            <h4 className="font-serif text-2xl text-[#3C505C]">Winter Studio Specifications</h4>
            <ul className="space-y-3 text-xs font-sans text-gray-700">
              <li className="flex items-start gap-2.5">
                <span className="text-[#6C844C] font-bold text-base">✓</span>
                <span><strong className="text-[#3C505C]">2 Private Simulator Suites:</strong> Pebble Beach Suite &amp; St Andrews Suite with plush leather seating.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#6C844C] font-bold text-base">✓</span>
                <span><strong className="text-[#3C505C]">140+ Championship Courses:</strong> High-definition virtual flyovers of the world's most famous layouts.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#6C844C] font-bold text-base">✓</span>
                <span><strong className="text-[#3C505C]">Full 19th Hole Grille Service:</strong> Hot wings, smash burgers, craft beers, and cocktails brought right to your bay.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#6C844C] font-bold text-base">✓</span>
                <span><strong className="text-[#3C505C]">Winter Leagues &amp; Scrambles:</strong> Weekly competitive flights coordinated by Kelley from November through March.</span>
              </li>
            </ul>

            <div className="pt-4 border-t border-[#9CACA7]/30 flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold block">Bay Rental Rate</span>
                <span className="font-serif text-3xl text-[#3C505C] font-bold">$45 <span className="text-xs font-sans text-gray-600">/ Hour</span></span>
              </div>
              <span className="text-xs text-[#3C505C] font-sans font-semibold bg-[#FAF5E8] border border-[#9CACA7]/40 px-2.5 py-1 rounded-[4px]">
                Up to 4 players
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Reservation Form / Confirmation (Light Feature Card Container) */}
      <div className="card-light-feature max-w-4xl mx-auto p-6 sm:p-10">
        {errorMessage && (
          <div className="mb-6 p-4 bg-red-50 border border-red-300 rounded-[6px] text-red-800 text-xs font-bold">
            {errorMessage}
          </div>
        )}

        {bookingConfirmed ? (
          <div className="text-center py-8 space-y-4 max-w-xl mx-auto">
            <div className="w-16 h-16 bg-[#3C505C] text-[#F9E6BF] border-2 border-[#6C844C] rounded-full flex items-center justify-center mx-auto text-2xl font-serif font-bold">
              ✓
            </div>
            <div className="eyebrow-light">Simulator Session Reserved</div>
            <h3 className="font-serif text-3xl text-[#3C505C]">TrackMan Bay Secured!</h3>
            <p className="text-sm font-sans text-[#1A1A1A] leading-relaxed">
              Thank you, <strong className="text-[#3C505C]">{form.name}</strong>. Your session in <strong className="text-[#3C505C]">{form.bay}</strong> on <strong className="text-[#3C505C]">{form.date}</strong> ({form.timeSlot}) has been logged in our winter clubhouse sheet.
            </p>
            <p className="text-xs font-sans text-gray-600">
              Confirmation sent to {form.email}. Bring your clean indoor clubs or borrow our complimentary demo sets.
            </p>
            <button
              onClick={() => setBookingConfirmed(false)}
              className="mt-4 btn-primary-green"
            >
              Book Another Session
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-8 pb-4 border-b border-[#9CACA7]/30">
              <div className="eyebrow-light">Direct Online Booking</div>
              <h3 className="text-[20px] font-sans font-bold text-[#3C505C] mt-1">Reserve a Simulator Bay</h3>
              <p className="text-xs text-[#5F5933] font-sans mt-1">Select your preferred date, time block, and studio suite.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 font-sans">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Time Block</label>
                  <select
                    value={form.timeSlot}
                    onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  >
                    <option>10:00 AM - 12:00 PM (Morning Special)</option>
                    <option>12:00 PM - 02:00 PM (Midday Session)</option>
                    <option>02:00 PM - 04:00 PM (Afternoon)</option>
                    <option>04:00 PM - 06:00 PM (Sunset Flight)</option>
                    <option>06:00 PM - 08:00 PM (Prime Evening)</option>
                    <option>08:00 PM - 10:00 PM (Night Owls)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Select Studio Suite</label>
                  <select
                    value={form.bay}
                    onChange={(e) => setForm({ ...form, bay: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  >
                    <option>Bay 1 - TrackMan 4 Pro (Pebble Beach Suite)</option>
                    <option>Bay 2 - TrackMan 4 Pro (St Andrews Suite)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Lead Player Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Marcus Miller"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="marcus@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Contact Phone</label>
                  <input
                    type="tel"
                    placeholder="(219) 555-0199"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  />
                </div>
              </div>

              {/* Food & Beverage Addon Checkbox */}
              <div className="p-4 bg-[#FAF5E8] border border-[#9CACA7]/40 rounded-[6px] flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                <div>
                  <span className="text-xs font-bold text-[#3C505C] block">Pre-Order 19th Hole Grille Appetizer Basket?</span>
                  <span className="text-[11px] text-[#5F5933]">Jumbo wings, truffle parmesan fries, and drink service staged at your bay upon arrival.</span>
                </div>
                <label className="flex items-center gap-2 cursor-pointer self-start sm:self-auto shrink-0 min-h-[36px]">
                  <input
                    type="checkbox"
                    checked={form.addGrillePackage}
                    onChange={(e) => setForm({ ...form, addGrillePackage: e.target.checked })}
                    className="w-4 h-4 rounded accent-[#6C844C]"
                  />
                  <span className="text-xs font-bold text-[#3C505C] sm:hidden">Add to Bay</span>
                </label>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full btn-primary-green"
                >
                  Confirm Simulator Bay Reservation &rarr;
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
