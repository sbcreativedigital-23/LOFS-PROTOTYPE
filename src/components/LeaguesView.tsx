import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { LEAGUES_DATA, TOURNAMENTS_DATA } from '../data/golfData';

export const LeaguesView: React.FC = () => {
  const [leagueInquiry, setLeagueInquiry] = useState({
    leagueId: 'mens-tuesday',
    name: '',
    email: '',
    phone: '',
    handicap: '12.4'
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leagueInquiry.name.trim() || !leagueInquiry.email.trim()) {
      setErrorMessage("Please provide your name and email address to submit your inquiry.");
      return;
    }
    setErrorMessage(null);
    setSubmitted(true);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="eyebrow-light text-[#5F5933] block mb-2">Community Competition</span>
        <h2 className="text-[32px] sm:text-[36px] font-serif font-normal text-[#3C505C] mt-1">Leagues &amp; Tournament Scoreboards</h2>
        <p className="text-sm font-sans text-[#1A1A1A] mt-2">
          Join one of Northwest Indiana's most vibrant golf communities. Weekly handicap flights, social couple's formats, and championship majors.
        </p>
        <div className="w-16 h-1 bg-[#6C844C] mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-start">
        {/* Active Leagues Card (Light Feature Card Container) */}
        <div className="lg:col-span-7 card-light-feature p-6 sm:p-8 space-y-6">
          <div className="flex justify-between items-center pb-3 border-b border-[#9CACA7]/30">
            <div>
              <span className="eyebrow-light text-[#5F5933] block">Community Standings</span>
              <h3 className="font-serif text-2xl text-[#3C505C]">Active 2026 LOFS Golf Leagues</h3>
            </div>
            <span className="text-xs font-sans text-[#3C505C] font-semibold bg-[#FAF5E8] border border-[#9CACA7]/40 px-2.5 py-1 rounded-[4px]">
              Managed by Matt &amp; Kelley
            </span>
          </div>

          <div className="space-y-4 font-sans">
            {LEAGUES_DATA.map((league) => (
              <div 
                key={league.id} 
                className="p-5 rounded-[8px] bg-[#FAF5E8] border border-[#9CACA7]/50 hover:border-[#6C844C] transition space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h4 className="font-serif text-xl text-[#3C505C] font-bold">{league.name}</h4>
                  <span className="text-[11px] font-mono bg-[#3C505C] text-[#F9E6BF] px-2.5 py-1 rounded-[4px] self-start sm:self-auto font-semibold border border-[#6C844C]/40">
                    {league.schedule}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
                  <p><strong>Format:</strong> {league.format}</p>
                  <p><strong>Coordinator:</strong> {league.director}</p>
                </div>

                {league.id === 'ladies-wednesday' && (
                  <div className="pt-1 flex flex-col sm:flex-row items-center gap-3 bg-white p-2.5 rounded-[6px] border border-[#9CACA7]/40">
                    <img
                      src="./images/lofs_wga_clock_1791653892224.jpg"
                      alt="Historic Est. 1969 LOFS WGA Clock Tower"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = './images/lofs_wga_clock_1791653892224.jpg';
                      }}
                      className="w-full sm:w-28 h-20 object-cover rounded-[4px] shrink-0"
                    />
                    <div className="text-[11px] text-gray-600 space-y-0.5">
                      <span className="font-bold text-[#3C505C] block">
                        Est. 1969 LOFS WGA Memorial Clock
                      </span>
                      <p>
                        The iconic two-sided post clock on the putting green was dedicated in honor of the LOFS Women's Golf Association, surrounded by blooming floral gardens.
                      </p>
                    </div>
                  </div>
                )}

                <div className="pt-2 border-t border-[#9CACA7]/30 flex flex-wrap justify-between items-center text-xs">
                  <span className="text-[#3C505C] font-semibold">
                    Current Leader: <strong>{league.standingsLeader}</strong>
                  </span>
                  <span className="font-mono text-[#3C505C] font-bold bg-white px-2.5 py-0.5 rounded-[4px] border border-[#9CACA7]/40">
                    {league.pointsOrScore}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2026 Tournament Majors Calendar (Dark Accent Section Container) */}
        <div className="lg:col-span-5 container-dark-accent p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#6C844C]/50 pb-3">
            <span className="eyebrow-dark text-[#F9E6BF] block mb-1">Calendar of Events</span>
            <h3 className="font-serif text-2xl text-white mt-1">2026 Major Tournaments</h3>
          </div>

          <div className="space-y-4 font-sans text-xs">
            {TOURNAMENTS_DATA.map((tourney, idx) => (
              <div key={idx} className="bg-[#2E3F49] p-4 rounded-[8px] border border-[#9CACA7]/30 space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="font-serif text-base text-white font-bold">{tourney.title}</h4>
                  <span className="text-[10px] bg-[#6C844C] text-[#000000] font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wider shrink-0">
                    {tourney.status}
                  </span>
                </div>
                <div className="text-[#FAF5E8] space-y-0.5 text-[11px]">
                  <p><strong>Date:</strong> {tourney.date}</p>
                  <p><strong>Format:</strong> {tourney.format}</p>
                  <p className="text-[#F9E6BF] font-semibold">Entry: {tourney.entryFee}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* League Placement Inquiry (Light Feature Card Container) */}
      <div className="card-light-feature p-6 sm:p-10 max-w-3xl mx-auto font-sans">
        <div className="text-center mb-6">
          <span className="eyebrow-light text-[#5F5933] block mb-1">Join the Roster</span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#3C505C] mt-1">League Flight Registration Inquiry</h3>
          <p className="text-xs text-gray-600 mt-1">Kelley will reach out with roster openings, handicap flights, and schedule details.</p>
        </div>

        {errorMessage && (
          <div className="mb-4 bg-red-100 border border-red-300 text-red-800 text-xs p-3 rounded-[4px]">
            {errorMessage}
          </div>
        )}

        {submitted ? (
          <div className="lofs-callout p-6 rounded-[8px] text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#6C844C] mx-auto" />
            <h4 className="font-serif text-xl text-[#3C505C]">Registration Submitted!</h4>
            <p className="text-xs text-gray-700">
              Thank you, <strong className="text-[#3C505C]">{leagueInquiry.name}</strong>. Your inquiry has been sent to Kelley for flight pairing.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Select League</label>
                <select
                  value={leagueInquiry.leagueId}
                  onChange={(e) => setLeagueInquiry({ ...leagueInquiry, leagueId: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                >
                  <option value="mens-tuesday">Tuesday Night Men's Competitive</option>
                  <option value="ladies-wednesday">WGA Ladies Wednesday Morning</option>
                  <option value="couples-thursday">Thursday Sunset Couple's League</option>
                  <option value="junior-saturday">PGA Junior Development Academy</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Golfer Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Thomas Becker"
                  value={leagueInquiry.name}
                  onChange={(e) => setLeagueInquiry({ ...leagueInquiry, name: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="thomas@example.com"
                  value={leagueInquiry.email}
                  onChange={(e) => setLeagueInquiry({ ...leagueInquiry, email: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="(219) 555-0189"
                  value={leagueInquiry.phone}
                  onChange={(e) => setLeagueInquiry({ ...leagueInquiry, phone: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary-green w-full flex items-center justify-center gap-2"
            >
              <span>Submit League Inquiry &rarr;</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
