import React, { useState } from 'react';
import { Calculator, CheckCircle2 } from 'lucide-react';
import { SPONSORSHIP_TIERS } from '../data/golfData';

export const OutingsView: React.FC = () => {
  // Outing Calculator State
  const [calcPlayers, setCalcPlayers] = useState(72);
  const [calcFood, setCalcFood] = useState<'none' | 'box' | 'buffet' | 'primerib'>('buffet');
  const [calcRange, setCalcRange] = useState(true);
  const [calcContestPackage, setCalcContestPackage] = useState(true);

  // Intake Form
  const [rfpForm, setRfpForm] = useState({
    company: '',
    contact: '',
    email: '',
    phone: '',
    date: '2026-08-20',
    type: 'Corporate Scramble',
    tierSelected: 'Gold Scorecard & Cart Partner ($750)'
  });
  const [rfpSubmitted, setRfpSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Calculate Outing Cost
  const greenCartPerPlayer = 55;
  const foodCostPerPlayer = calcFood === 'box' ? 14 : calcFood === 'buffet' ? 24 : calcFood === 'primerib' ? 38 : 0;
  const rangeCost = calcRange ? 5 : 0;
  const contestCost = calcContestPackage ? 250 : 0; // Closest to pin, long drive flags & scoring
  const totalPerPlayer = greenCartPerPlayer + foodCostPerPlayer + rangeCost;
  const estimatedTotal = (totalPerPlayer * calcPlayers) + contestCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfpForm.company.trim() || !rfpForm.email.trim()) {
      setErrorMessage("Please provide your company name and email address.");
      return;
    }
    setErrorMessage(null);
    setRfpSubmitted(true);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="eyebrow-light text-[#5F5933] block mb-2">Turnkey Tournaments &amp; Brand Partnerships</span>
        <h2 className="text-[32px] sm:text-[36px] font-serif font-normal text-[#3C505C] mt-1">Corporate Outings &amp; Annual Sponsorships</h2>
        <p className="text-sm font-sans text-[#1A1A1A] mt-2">
          From full 144-player shotgun charity scrambles to high-visibility permanent tee-box signage, connect your brand with Northwest Indiana’s most engaged golf audience.
        </p>
        <div className="w-16 h-1 bg-[#6C844C] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Visual Outings & Clubhouse Banquets Photo Feature */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="group relative rounded-xl overflow-hidden border border-[#9CACA7]/40 shadow-sm bg-white">
          <div className="relative aspect-16/9 overflow-hidden bg-slate-900">
            <img
              src="./images/lofs_fairway_tee_1791653873770.jpg"
              alt="LOFS Tournament Tee Box and Championship Fairway"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = './images/lofs_fairway_tee_1791653873770.jpg';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute top-3 left-3 flex gap-2">
              <span className="bg-[#6C844C] text-white text-[11px] font-bold px-2.5 py-1 rounded-[4px] uppercase tracking-wider">
                Tournament Course
              </span>
              <span className="bg-[#2E3F49] text-[#F9E6BF] text-[11px] font-medium px-2 py-0.5 rounded-[4px]">
                Shotgun Start Ready
              </span>
            </div>
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <h4 className="font-serif text-lg font-bold text-[#F9E6BF]">Pristine 18-Hole Parkland Layout</h4>
              <p className="text-xs text-[#FAF5E8] mt-0.5">
                Full-service outing staging with personalized cart signs, electronic scorecards, and contest flagsticks.
              </p>
            </div>
          </div>
        </div>

        <div className="group relative rounded-xl overflow-hidden border border-[#9CACA7]/40 shadow-sm bg-white">
          <div className="relative aspect-16/9 overflow-hidden bg-slate-900">
            <img
              src="./images/lofs_clubhouse_patio_1791121325531.jpg"
              alt="LOFS Post-Round Banquet Patio and Lake Overlook"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = './images/lofs_clubhouse_patio_1791121325531.jpg';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute top-3 left-3 flex gap-2">
              <span className="bg-[#3C505C] text-white text-[11px] font-bold px-2.5 py-1 rounded-[4px] uppercase tracking-wider">
                Post-Round Banquets
              </span>
              <span className="bg-[#6C844C] text-white text-[11px] font-medium px-2 py-0.5 rounded-[4px]">
                Lakefront Patio &amp; Ballroom
              </span>
            </div>
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <h4 className="font-serif text-lg font-bold text-[#F9E6BF]">Celebratory Award Banquets</h4>
              <p className="text-xs text-[#FAF5E8] mt-0.5">
                Indoor and open-air scenic catering options ranging from grilled burgers &amp; brats to chef-carved prime rib.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Outing Estimator (Dark Accent Section Container) */}
      <div className="container-dark-accent p-6 sm:p-10 shadow-xl mb-16 font-sans">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-[#6C844C]/40 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#F9E6BF] text-xs uppercase tracking-widest font-bold">
              <Calculator className="w-4 h-4 text-[#6C844C]" />
              <span className="eyebrow-dark text-[#F9E6BF]">Instant Event Planner</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1">Turn-Key Outing Budget Estimator</h3>
            <p className="text-xs text-[#FAF5E8] mt-1">Calculate your group rate with carts, practice range balls, and clubhouse banquets.</p>
          </div>
          <span className="text-xs bg-[#2E3F49] border border-[#6C844C] text-[#F9E6BF] px-3 py-1.5 rounded-[4px] font-semibold">
            Managed Directly by Matt &amp; Kelley
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <label className="text-xs uppercase text-[#FAF5E8] font-bold block mb-1">
                Estimated Player Field: <strong className="text-[#F9E6BF]">{calcPlayers} Golfers</strong> ({Math.round(calcPlayers / 4)} Foursomes)
              </label>
              <input
                type="range"
                min="24"
                max="144"
                step="4"
                value={calcPlayers}
                onChange={(e) => setCalcPlayers(Number(e.target.value))}
                className="w-full accent-[#6C844C] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#FAF5E8]/80 font-mono">
                <span>24 Players (Mini-Outing)</span>
                <span>72 Players (Half Field)</span>
                <span>144 Players (Full Shotgun)</span>
              </div>
            </div>

            <div>
              <label className="text-xs uppercase text-[#FAF5E8] font-bold block mb-1">Food &amp; Beverage Package</label>
              <select
                value={calcFood}
                onChange={(e) => setCalcFood(e.target.value as any)}
                className="w-full bg-[#2E3F49] border border-[#9CACA7]/50 rounded-[4px] p-3 text-xs text-white focus:outline-none focus:border-[#6C844C] min-h-[48px]"
              >
                <option value="none">Golf Only (No Catering)</option>
                <option value="box">Box Lunch at the Turn: Deli Sandwich, Chips, Fruit (+$14/golfer)</option>
                <option value="buffet">Post-Round Clubhouse Grill Buffet: Burgers, Brats, Sides (+$24/golfer)</option>
                <option value="primerib">Championship Prime Rib &amp; Salmon Banquet Dinner (+$38/golfer)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <label className="flex items-center gap-2 text-xs bg-[#2E3F49] p-3 rounded-[4px] border border-[#9CACA7]/30 cursor-pointer min-h-[48px]">
                <input
                  type="checkbox"
                  checked={calcRange}
                  onChange={(e) => setCalcRange(e.target.checked)}
                  className="rounded accent-[#6C844C]"
                />
                <span className="text-[#FAF5E8]">Include Unlimited Range Balls</span>
              </label>
              <label className="flex items-center gap-2 text-xs bg-[#2E3F49] p-3 rounded-[4px] border border-[#9CACA7]/30 cursor-pointer min-h-[48px]">
                <input
                  type="checkbox"
                  checked={calcContestPackage}
                  onChange={(e) => setCalcContestPackage(e.target.checked)}
                  className="rounded accent-[#6C844C]"
                />
                <span className="text-[#FAF5E8]">Official Scoring &amp; Contest Markers (+$250)</span>
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#2E3F49] p-6 rounded-[12px] border border-[#6C844C] text-center space-y-3">
            <span className="text-[11px] uppercase tracking-wider text-[#F9E6BF] block font-bold">Estimated Package Total</span>
            <div className="font-serif text-4xl sm:text-5xl text-white font-bold tabular-nums">
              ${estimatedTotal.toLocaleString()}
            </div>
            <p className="text-xs text-[#FAF5E8]">
              Approx. <strong className="text-[#F9E6BF]">${Math.round(estimatedTotal / calcPlayers)}</strong> per player for {calcPlayers} golfers
            </p>
            <div className="pt-2">
              <a
                href="#rfp-form"
                onClick={() => setRfpForm({ ...rfpForm, type: `Outing for ${calcPlayers} Golfers ($${estimatedTotal.toLocaleString()} est.)` })}
                className="btn-primary-green w-full flex items-center justify-center gap-2"
              >
                <span>Request Proposal for this Outing &rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Sponsorship Matrix */}
      <div className="mb-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="eyebrow-light text-[#5F5933] block mb-1">Annual Marketing ROI</span>
          <h3 className="font-serif text-[32px] text-[#3C505C] mt-1">Tee-Box &amp; Scorecard Sponsorship Matrix</h3>
          <p className="text-xs text-[#1A1A1A] font-sans mt-1">
            Over 22,000 rounds are played annually at LOFS. Reach active homeowners and decision-makers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans items-stretch">
          {SPONSORSHIP_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-[14px] p-6 sm:p-8 flex flex-col justify-between transition ${
                tier.popular
                  ? 'container-dark-accent border-2 border-[#6C844C] shadow-xl relative'
                  : 'card-light-feature text-[#1A1A1A]'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#6C844C] text-[#000000] text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-[4px]">
                  Most Popular
                </div>
              )}

              <div>
                <span className={`text-xs uppercase font-bold tracking-wider ${tier.popular ? 'text-[#F9E6BF]' : 'text-[#5F5933]'}`}>
                  {tier.period}
                </span>
                <h4 className={`font-serif text-2xl mt-1 mb-2 ${tier.popular ? 'text-white' : 'text-[#3C505C]'}`}>
                  {tier.name}
                </h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className={`font-serif text-3xl sm:text-4xl font-bold tabular-nums ${tier.popular ? 'text-white' : 'text-[#3C505C]'}`}>
                    {tier.price}
                  </span>
                  <span className={`text-xs ${tier.popular ? 'text-[#FAF5E8]' : 'text-gray-500'}`}>/ Season</span>
                </div>
                <p className={`text-xs leading-relaxed mb-6 ${tier.popular ? 'text-[#FAF5E8]' : 'text-gray-600'}`}>
                  {tier.desc}
                </p>

                <ul className="space-y-2.5 text-xs mb-6">
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#6C844C] font-bold">✓</span>
                      <span className={tier.popular ? 'text-gray-200' : 'text-gray-700'}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#rfp-form"
                onClick={() => setRfpForm({ ...rfpForm, tierSelected: `${tier.name} (${tier.price})` })}
                className={tier.popular ? "btn-primary-green w-full" : "btn-lofs-primary w-full"}
              >
                Select {tier.name.split(' ')[0]} Tier
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Corporate RFP Lead Capture Form (Light Feature Card Container) */}
      <div id="rfp-form" className="card-light-feature p-6 sm:p-10 shadow-lg max-w-3xl mx-auto font-sans">
        <div className="text-center mb-6">
          <span className="eyebrow-light text-[#5F5933] block mb-1">Direct Pro Shop Inquiry</span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#3C505C] mt-1">Outing &amp; Sponsorship Intake</h3>
          <p className="text-xs text-gray-600 mt-1">Submit your specifications and Matt or Kelley will prepare your formal contract within 24 hours.</p>
        </div>

        {errorMessage && (
          <div className="mb-4 bg-red-100 border border-red-300 text-red-800 text-xs p-3 rounded-[4px]">
            {errorMessage}
          </div>
        )}

        {rfpSubmitted ? (
          <div className="lofs-callout p-8 rounded-[8px] text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-[#6C844C] mx-auto" />
            <h4 className="font-serif text-2xl text-[#3C505C]">Inquiry Received by Kelley!</h4>
            <p className="text-xs text-gray-700">
              Thank you, <strong className="text-[#3C505C]">{rfpForm.contact}</strong> from <strong className="text-[#3C505C]">{rfpForm.company}</strong>. We have logged your request for <strong className="text-[#3C505C]">{rfpForm.tierSelected}</strong>.
            </p>
            <button
              onClick={() => setRfpSubmitted(false)}
              className="mt-2 text-xs font-bold text-[#3C505C] underline cursor-pointer"
            >
              Submit another inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Company / Organization Name</label>
                <input
                  type="text"
                  placeholder="e.g. Crown Point Chamber"
                  value={rfpForm.company}
                  onChange={(e) => setRfpForm({ ...rfpForm, company: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Contact Name</label>
                <input
                  type="text"
                  placeholder="e.g. Jonathan Edwards"
                  value={rfpForm.contact}
                  onChange={(e) => setRfpForm({ ...rfpForm, contact: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="jonathan@company.com"
                  value={rfpForm.email}
                  onChange={(e) => setRfpForm({ ...rfpForm, email: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="(219) 555-0145"
                  value={rfpForm.phone}
                  onChange={(e) => setRfpForm({ ...rfpForm, phone: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Preferred Outing Date / Window</label>
                <input
                  type="date"
                  value={rfpForm.date}
                  onChange={(e) => setRfpForm({ ...rfpForm, date: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Package / Sponsorship Interest</label>
                <input
                  type="text"
                  value={rfpForm.tierSelected}
                  onChange={(e) => setRfpForm({ ...rfpForm, tierSelected: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary-green w-full flex items-center justify-center gap-2"
            >
              <span>Submit RFP Inquiry to Matt &amp; Kelley &rarr;</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
