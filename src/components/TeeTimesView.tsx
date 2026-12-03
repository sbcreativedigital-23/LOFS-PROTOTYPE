import React, { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle2, QrCode, Phone, ShieldCheck, ArrowRight, Printer } from 'lucide-react';
import { COURSE_INFO } from '../data/golfData';

export const TeeTimesView: React.FC = () => {
  const [booking, setBooking] = useState({
    date: '2026-06-15',
    timeSlot: '08:00 AM',
    players: 4,
    rateTier: 'championship',
    cartType: 'riding',
    name: '',
    email: '',
    phone: '',
    isPropertyOwner: false,
    specialNotes: ''
  });

  const [confirmedReservation, setConfirmedReservation] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Rate calculation
  const getBaseRate = () => {
    if (booking.isPropertyOwner) return 55;
    if (booking.rateTier === 'twilight') return 45;
    if (booking.rateTier === 'nine') return 35;
    if (booking.rateTier === 'senior') return 60;
    return 75; // Championship Prime
  };

  const getCartAdjustment = () => {
    if (booking.cartType === 'walking') return -15;
    return 0;
  };

  const perPlayerPrice = Math.max(20, getBaseRate() + getCartAdjustment());
  const totalPrice = perPlayerPrice * booking.players;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!booking.name.trim() || !booking.email.trim()) {
      setErrorMessage("Please provide lead golfer name and email address.");
      return;
    }
    setErrorMessage('');

    const confCode = "LOFS-" + Math.floor(100000 + Math.random() * 900000);
    setConfirmedReservation({
      ...booking,
      confCode,
      perPlayerPrice,
      totalPrice,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="eyebrow-light mb-1">Instant Scheduling</div>
        <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-serif font-normal text-[#3C505C] mt-1">Real-Time Tee Time Reservations</h2>
        <p className="text-sm font-sans text-[#1A1A1A] mt-2">
          Reserve your round at Lakes of the Four Seasons. Choose your players, cart preference, and property owner status for immediate digital confirmation.
        </p>
        <div className="w-16 h-1 bg-[#6C844C] mx-auto mt-4 rounded-full"></div>
      </div>

      {confirmedReservation ? (
        /* Confirmation Pass Card (Light Feature Card Container) */
        <div className="card-light-feature max-w-2xl mx-auto p-8 sm:p-12 shadow-xl border-2 border-[#6C844C]">
          <div className="text-center space-y-3 pb-6 border-b border-[#9CACA7]/30">
            <div className="w-16 h-16 bg-[#3C505C] text-[#F9E6BF] border-2 border-[#6C844C] rounded-full flex items-center justify-center mx-auto text-2xl font-serif font-bold">
              ✓
            </div>
            <div className="eyebrow-light">Reservation Secured</div>
            <h3 className="font-serif text-3xl text-[#3C505C]">Tee Time Confirmed!</h3>
            <p className="text-sm text-[#1A1A1A] font-sans">
              Confirmation Code: <strong className="font-mono text-[#3C505C] bg-[#FAF5E8] border border-[#9CACA7]/40 px-2 py-0.5 rounded">{confirmedReservation.confCode}</strong>
            </p>
          </div>

          <div className="py-6 space-y-4 font-sans text-sm border-b border-[#9CACA7]/30">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[#5F5933] uppercase block font-bold">Lead Golfer</span>
                <span className="font-bold text-[#1A1A1A] text-sm">{confirmedReservation.name}</span>
              </div>
              <div>
                <span className="text-[#5F5933] uppercase block font-bold">Party Size</span>
                <span className="font-bold text-[#1A1A1A] text-sm">{confirmedReservation.players} Players</span>
              </div>
              <div>
                <span className="text-[#5F5933] uppercase block font-bold">Date</span>
                <span className="font-bold text-[#1A1A1A] text-sm">{confirmedReservation.date}</span>
              </div>
              <div>
                <span className="text-[#5F5933] uppercase block font-bold">Tee Time Slot</span>
                <span className="font-bold text-[#1A1A1A] text-sm">{confirmedReservation.timeSlot}</span>
              </div>
              <div>
                <span className="text-[#5F5933] uppercase block font-bold">Cart Preference</span>
                <span className="font-bold text-[#1A1A1A] text-sm capitalize">{confirmedReservation.cartType}</span>
              </div>
              <div>
                <span className="text-[#5F5933] uppercase block font-bold">Total Due at Check-in</span>
                <span className="font-bold text-[#3C505C] text-base">${confirmedReservation.totalPrice} (${confirmedReservation.perPlayerPrice}/player)</span>
              </div>
            </div>
          </div>

          <div className="pt-6 space-y-4">
            <div className="lofs-callout text-xs text-[#1A1A1A] flex items-start gap-3 font-sans">
              <ShieldCheck className="w-5 h-5 text-[#6C844C] shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-[#3C505C]">Check-In Instructions with Matt &amp; Kelley:</p>
                <p className="text-gray-700 mt-0.5">Please check in at the LOFS Pro Shop 20 minutes prior to your tee time. Driving range balls are ready on the practice tier. Confirmation dispatched to {confirmedReservation.email}.</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={() => window.print()}
                className="flex-1 btn-primary-green"
              >
                <Printer className="w-4 h-4 mr-2" /> Print Reservation Pass
              </button>
              <button
                onClick={() => setConfirmedReservation(null)}
                className="flex-1 border border-[#9CACA7] text-[#1A1A1A] py-3 rounded-[4px] text-xs font-sans font-bold uppercase tracking-wider hover:bg-white transition min-h-[48px]"
              >
                Book Another Time
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Reservation Intake Form (Light Feature Card Container) */
        <div className="card-light-feature max-w-4xl mx-auto p-6 sm:p-10">
          {errorMessage && (
            <div className="mb-6 p-4 bg-red-50 border border-red-300 rounded-[6px] text-red-800 text-xs font-bold">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8 font-sans">
            {/* Step 1: Date & Time */}
            <div>
              <h3 className="text-[19px] font-sans font-bold text-[#3C505C] mb-4 pb-2 border-b border-[#9CACA7]/30 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#3C505C] text-[#F9E6BF] text-xs flex items-center justify-center font-bold">1</span>
                Select Date &amp; Tee Time
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Play Date</label>
                  <input
                    type="date"
                    value={booking.date}
                    onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Available Tee Slots</label>
                  <select
                    value={booking.timeSlot}
                    onChange={(e) => setBooking({ ...booking, timeSlot: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  >
                    <option value="07:10 AM">07:10 AM — Early Bird Championship Prime</option>
                    <option value="07:50 AM">07:50 AM — Championship Prime</option>
                    <option value="08:00 AM">08:00 AM — Championship Prime</option>
                    <option value="09:20 AM">09:20 AM — Morning Flight</option>
                    <option value="11:40 AM">11:40 AM — Midday Open</option>
                    <option value="01:10 PM">01:10 PM — Afternoon Flight</option>
                    <option value="02:40 PM">02:40 PM — Twilight Special ($45)</option>
                    <option value="04:15 PM">04:15 PM — Sunset 9 &amp; Dine ($35)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Step 2: Rate Category & Players */}
            <div>
              <h3 className="text-[19px] font-sans font-bold text-[#3C505C] mb-4 pb-2 border-b border-[#9CACA7]/30 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#3C505C] text-[#F9E6BF] text-xs flex items-center justify-center font-bold">2</span>
                Player Details &amp; Pricing
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Player Count</label>
                  <select
                    value={booking.players}
                    onChange={(e) => setBooking({ ...booking, players: Number(e.target.value) })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  >
                    <option value={1}>1 Golfer (Single)</option>
                    <option value={2}>2 Golfers (Twosome)</option>
                    <option value={3}>3 Golfers (Threesome)</option>
                    <option value={4}>4 Golfers (Full Foursome)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Rate Tier</label>
                  <select
                    value={booking.rateTier}
                    onChange={(e) => setBooking({ ...booking, rateTier: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  >
                    <option value="championship">18-Hole Championship ($75)</option>
                    <option value="senior">Senior Rate 60+ ($60)</option>
                    <option value="twilight">Afternoon Twilight ($45)</option>
                    <option value="nine">9-Hole Rate ($35)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Cart Option</label>
                  <select
                    value={booking.cartType}
                    onChange={(e) => setBooking({ ...booking, cartType: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  >
                    <option value="riding">Shared Riding Cart (Included)</option>
                    <option value="walking">Walking Round (-$15 discount)</option>
                  </select>
                </div>
              </div>

              {/* Property Owner Toggle */}
              <div className="mt-4 p-4 bg-[#FAF5E8] border border-[#9CACA7]/40 rounded-[6px] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-[#3C505C] block">Are you a Lakes of the Four Seasons Property Owner / Member?</span>
                  <span className="text-[11px] text-[#5F5933]">Property owners receive our preferred $55/round rate. Member ID verified at check-in.</span>
                </div>
                <label className="flex items-center gap-2 cursor-pointer min-h-[40px] shrink-0 self-start sm:self-auto">
                  <input
                    type="checkbox"
                    checked={booking.isPropertyOwner}
                    onChange={(e) => setBooking({ ...booking, isPropertyOwner: e.target.checked })}
                    className="w-4 h-4 text-[#3C505C] rounded accent-[#6C844C]"
                  />
                  <span className="text-xs font-bold text-[#3C505C]">LOFS Owner Rate</span>
                </label>
              </div>
            </div>

            {/* Step 3: Golfer Info */}
            <div>
              <h3 className="text-[19px] font-sans font-bold text-[#3C505C] mb-4 pb-2 border-b border-[#9CACA7]/30 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#3C505C] text-[#F9E6BF] text-xs flex items-center justify-center font-bold">3</span>
                Lead Golfer Contact Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Harrison Davis"
                    value={booking.name}
                    onChange={(e) => setBooking({ ...booking, name: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="harrison@example.com"
                    value={booking.email}
                    onChange={(e) => setBooking({ ...booking, email: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="(219) 555-0182"
                    value={booking.phone}
                    onChange={(e) => setBooking({ ...booking, phone: e.target.value })}
                    className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  />
                </div>
              </div>
            </div>

            {/* Live Pricing Summary & Submit (Dark Accent Container) */}
            <div className="container-dark-accent p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#F9E6BF] font-bold block">Total Estimated Green Fees</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="font-serif text-3xl sm:text-4xl text-white font-bold">${totalPrice}</span>
                  <span className="text-xs text-gray-200 font-mono">(${perPlayerPrice} per player · {booking.players} golfers)</span>
                </div>
                <span className="text-[11px] text-[#F9E6BF] block mt-1">Payment is processed upon arrival at the LOFS Pro Shop with Matt or Kelley.</span>
              </div>

              <button
                type="submit"
                className="btn-primary-green w-full sm:w-auto text-center justify-center shrink-0"
              >
                Confirm Reservation Online &rarr;
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
