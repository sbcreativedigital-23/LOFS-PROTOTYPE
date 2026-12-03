import React, { useState } from 'react';
import { Award, CheckCircle2, Phone, Calendar, Sparkles, User, ShieldCheck } from 'lucide-react';
import { PRO_SHOP_STAFF, COURSE_INFO } from '../data/golfData';

export const ProShopView: React.FC = () => {
  const [inquiry, setInquiry] = useState({
    instructor: 'Matt Meneghetti, PGA',
    lessonType: 'Private 1-on-1 Lesson with TrackMan Video ($65)',
    name: '',
    email: '',
    phone: '',
    golferHandicap: '15 - 25 Handicap',
    notes: ''
  });

  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiry.name.trim() || !inquiry.email.trim()) {
      setErrorMessage("Please provide your name and email.");
      return;
    }
    setErrorMessage('');
    setInquirySubmitted(true);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="eyebrow-light mb-1">Instruction &amp; Equipment</div>
        <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-serif font-normal text-[#3C505C] mt-1">LOFS Pro Shop &amp; PGA Instruction</h2>
        <p className="text-sm font-sans text-[#1A1A1A] mt-2">
          From custom club fitting to tour-level video swing coaching, Matt and Kelley are dedicated to helping every golfer play their best round.
        </p>
        <div className="w-16 h-1 bg-[#6C844C] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Meet Matt & Kelley Showcase (Light Feature Card Containers) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {PRO_SHOP_STAFF.map((staff, idx) => (
          <div key={idx} className="card-light-feature flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full border-2 border-[#6C844C] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-serif text-2xl font-bold">
                  {staff.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-[20px] font-sans font-bold text-[#3C505C]">{staff.name}</h3>
                  <p className="text-xs font-sans font-bold text-[#5F5933] uppercase tracking-wider">{staff.title}</p>
                </div>
              </div>

              <p className="text-sm font-sans text-[#1A1A1A] leading-relaxed mb-4">
                {staff.bio}
              </p>

              <div className="lofs-callout space-y-2 text-xs font-sans text-[#1A1A1A]">
                <p><strong className="text-[#3C505C]">Primary Focus:</strong> {staff.specialties}</p>
                <p><strong className="text-[#3C505C]">Direct Line:</strong> {staff.phone}</p>
                <p className="text-[#3C505C] font-bold pt-1 border-t border-[#9CACA7]/30">
                  <strong>Rates / Availability:</strong> {staff.rates}
                </p>
              </div>
            </div>

            <div className="pt-6">
              <button
                onClick={() => setInquiry({ ...inquiry, instructor: staff.name })}
                className="w-full btn-primary-green"
              >
                Request Coaching with {staff.name.split(' ')[0]}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pro Shop Highlights (Dark Accent Section Containers per Style Guide Application) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 font-sans">
        <div className="container-dark-accent shadow-md">
          <span className="text-xs uppercase tracking-wider text-[#F9E6BF] font-bold block mb-1">Custom Club Fitting</span>
          <h4 className="font-serif text-xl text-white mb-2 font-medium">Authorized Fitting Carts</h4>
          <p className="text-xs text-[#F9E6BF] leading-relaxed">
            Test the newest drivers, fairways, and irons from Titleist, Callaway, TaylorMade, and PING with Matt using TrackMan launch monitor metrics.
          </p>
        </div>

        <div className="container-dark-accent shadow-md">
          <span className="text-xs uppercase tracking-wider text-[#F9E6BF] font-bold block mb-1">Junior Golf Academy</span>
          <h4 className="font-serif text-xl text-white mb-2 font-medium">Youth Summer Camps</h4>
          <p className="text-xs text-[#F9E6BF] leading-relaxed">
            PGA Junior League development programs teaching etiquette, swing fundamentals, and course strategy in a welcoming, fun environment.
          </p>
        </div>

        <div className="container-dark-accent shadow-md">
          <span className="text-xs uppercase tracking-wider text-[#F9E6BF] font-bold block mb-1">Pro Shop Apparel</span>
          <h4 className="font-serif text-xl text-white mb-2 font-medium">LOFS Crest Merchandising</h4>
          <p className="text-xs text-[#F9E6BF] leading-relaxed">
            Performance polos, wind vests, Titleist Pro V1 custom logo balls, and headwear managed and curated by Kelley for members and guests.
          </p>
        </div>
      </div>

      {/* Lesson / Fitting Intake Form (Light Feature Card Container) */}
      <div className="card-light-feature max-w-3xl mx-auto font-sans p-6 sm:p-10">
        <div className="text-center mb-8">
          <div className="eyebrow-light mb-1">Personalized Coaching</div>
          <h3 className="text-[20px] font-sans font-bold text-[#3C505C]">Book Instruction or Club Fitting</h3>
          <p className="text-xs text-[#5F5933] mt-1">Matt or Kelley will review your schedule and reach out within 24 hours.</p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-4 bg-red-50 border border-red-300 rounded-[6px] text-red-800 text-xs font-bold">
            {errorMessage}
          </div>
        )}

        {inquirySubmitted ? (
          <div className="lofs-callout p-8 text-center space-y-3">
            <div className="w-12 h-12 bg-[#3C505C] text-[#F9E6BF] border-2 border-[#6C844C] rounded-full flex items-center justify-center mx-auto text-xl font-serif font-bold">✓</div>
            <h4 className="font-serif text-2xl text-[#3C505C]">Inquiry Received by Pro Shop!</h4>
            <p className="text-xs text-[#1A1A1A]">
              Thank you, <strong className="text-[#3C505C]">{inquiry.name}</strong>. Your request for <strong className="text-[#3C505C]">{inquiry.lessonType}</strong> with <strong className="text-[#3C505C]">{inquiry.instructor}</strong> has been forwarded. We look forward to working on your game.
            </p>
            <button
              onClick={() => setInquirySubmitted(false)}
              className="mt-2 text-xs font-bold text-[#6C844C] underline cursor-pointer"
            >
              Submit another request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Select Professional</label>
                <select
                  value={inquiry.instructor}
                  onChange={(e) => setInquiry({ ...inquiry, instructor: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                >
                  <option>Matt Meneghetti, PGA (Head Pro)</option>
                  <option>Kelley (Assistant to the Pro)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Session Type</label>
                <select
                  value={inquiry.lessonType}
                  onChange={(e) => setInquiry({ ...inquiry, lessonType: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                >
                  <option>Private 1-on-1 Lesson with TrackMan Video ($65)</option>
                  <option>4-Lesson Player Development Series ($240)</option>
                  <option>Comprehensive Driver / Iron Fitting Session ($75)</option>
                  <option>WGA Ladies Clinic Series</option>
                  <option>Junior Academy Enrollment Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. David Caldwell"
                  value={inquiry.name}
                  onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="david@example.com"
                  value={inquiry.email}
                  onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="(219) 555-0133"
                  value={inquiry.phone}
                  onChange={(e) => setInquiry({ ...inquiry, phone: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Approximate Handicap</label>
                <select
                  value={inquiry.golferHandicap}
                  onChange={(e) => setInquiry({ ...inquiry, golferHandicap: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                >
                  <option>Scratch to 5 Handicap</option>
                  <option>6 to 14 Handicap</option>
                  <option>15 to 25 Handicap</option>
                  <option>Beginner / New Golfer</option>
                </select>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full btn-primary-green"
              >
                Send Request to Pro Shop &rarr;
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
