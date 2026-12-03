import React, { useState } from 'react';
import { Phone, Sparkles, CheckCircle2 } from 'lucide-react';
import { MENU_CATEGORIES, COURSE_INFO } from '../data/golfData';

export const DiningView: React.FC = () => {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  
  // "Order at the Turn" state
  const [turnOrder, setTurnOrder] = useState<{ [itemName: string]: number }>({});
  const [turnOrderSubmitted, setTurnOrderSubmitted] = useState(false);
  const [turnError, setTurnError] = useState<string | null>(null);
  const [golferCartNum, setGolferCartNum] = useState('Cart #14');
  const [golferHole, setGolferHole] = useState('Approaching Hole #8');

  // Patio table request state
  const [patioForm, setPatioForm] = useState({ name: '', guests: '4 Guests', time: '06:30 PM', phone: '' });
  const [patioSubmitted, setPatioSubmitted] = useState(false);
  const [patioError, setPatioError] = useState<string | null>(null);

  const handleAddTurnItem = (itemName: string) => {
    setTurnError(null);
    setTurnOrder(prev => ({
      ...prev,
      [itemName]: (prev[itemName] || 0) + 1
    }));
  };

  const handleRemoveTurnItem = (itemName: string) => {
    setTurnOrder(prev => {
      const current = prev[itemName] || 0;
      if (current <= 1) {
        const copy = { ...prev };
        delete copy[itemName];
        return copy;
      }
      return { ...prev, [itemName]: current - 1 };
    });
  };

  const totalTurnItems = Object.values(turnOrder).reduce((a, b) => a + b, 0);

  const handleTurnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalTurnItems === 0) {
      setTurnError("Please select at least one item from the menu to place an order for the turn.");
      return;
    }
    setTurnError(null);
    setTurnOrderSubmitted(true);
  };

  const handlePatioSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patioForm.name.trim()) {
      setPatioError("Please provide your name for the reservation.");
      return;
    }
    setPatioError(null);
    setPatioSubmitted(true);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
        <span className="eyebrow-light text-[#5F5933] block mb-2">Chapter 4: Dining &amp; Gathering</span>
        <h2 className="text-[28px] sm:text-[34px] lg:text-[36px] font-serif font-normal text-[#3C505C] mt-1">The 19th Hole Grille &amp; Patio</h2>
        <p className="text-xs sm:text-sm font-sans text-[#1A1A1A] mt-2">
          Sun 11am–8pm · Mon 3pm–9pm · Tue–Sat 11am–9pm | Direct Grille Phone:{' '}
          <a href={`tel:${COURSE_INFO.phoneGrille}`} className="underline font-bold text-[#3C505C] hover:text-[#6C844C]">
            {COURSE_INFO.phoneGrille}
          </a>
        </p>
        <div className="w-16 h-1 bg-[#6C844C] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Culinary Showcase with Photo & Turn Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
        <div className="lg:col-span-7 relative rounded-[14px] overflow-hidden border border-[#9CACA7]/40 shadow-md">
          <img
            src="./images/lofs_grille_burger_1791121357105.jpg"
            alt="19th Hole Grille Double Smash Burger"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = './images/lofs_grille_burger_1791121357105.jpg';
            }}
            className="w-full h-full min-h-[360px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/90 via-black/30 to-transparent"></div>
          <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
            <span className="inline-block text-[11px] font-sans uppercase tracking-widest bg-[#6C844C] text-[#000000] px-2.5 py-0.5 rounded-[4px] font-bold">
              Chef's Signature
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white">The 19th Hole Double Smash Burger</h3>
            <p className="text-xs text-[#F9E6BF] mt-1 max-w-xl">
              Fresh Angus beef smashed crispy on the flat-top, aged white cheddar, bourbon caramelized onions, and house dijonnaise.
            </p>
          </div>
        </div>

        {/* Turn Ordering Highlight Box (Light Feature Card Container) */}
        <div className="lg:col-span-5 bg-white border-2 border-[#6C844C] rounded-[14px] p-6 sm:p-8 space-y-5 flex flex-col justify-between shadow-md text-[#1A1A1A]">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#6C844C]" />
              <span className="eyebrow-light text-[#5F5933]">New Mobile Feature for Golfers</span>
            </div>
            <h4 className="font-serif text-2xl text-[#3C505C]">Call-Ahead Order for the Turn</h4>
            <p className="text-xs font-sans text-gray-700 leading-relaxed">
              Playing holes #8 or #9? Golfers can order handhelds, hot dogs, and ice-cold drafts straight from their phone. Everything is packaged and waiting at the turn window with zero pace-of-play delay!
            </p>
          </div>

          <div className="pt-2">
            <a
              href="#turn-order-tool"
              className="btn-primary-green w-full flex items-center justify-center gap-2"
            >
              <span>Try "Order at the Turn" Tool Below ↓</span>
            </a>
          </div>
        </div>
      </div>

      {/* Menu Categories Tab Bar */}
      <div className="flex justify-center mb-8">
        <div className="inline-flex p-1.5 bg-white border border-[#9CACA7]/40 rounded-[8px] text-xs font-sans font-semibold overflow-x-auto max-w-full shadow-sm gap-1">
          {MENU_CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategoryIndex(idx)}
              className={`px-5 py-2.5 rounded-[4px] transition whitespace-nowrap uppercase tracking-wider text-xs cursor-pointer min-h-[40px] flex items-center ${
                selectedCategoryIndex === idx
                  ? 'bg-[#3C505C] text-[#F9E6BF] shadow-sm font-bold border border-[#6C844C]'
                  : 'text-[#1A1A1A] hover:text-[#3C505C] hover:bg-[#FAF5E8]'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Menu Category Items (Light Feature Card Container) */}
      <div className="card-light-feature p-6 sm:p-10 mb-16">
        <div className="mb-8 pb-4 border-b border-[#9CACA7]/30">
          <span className="eyebrow-light text-[#5F5933] block mb-1">Seasonal Clubhouse Fare</span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#3C505C]">
            {MENU_CATEGORIES[selectedCategoryIndex].category}
          </h3>
          <p className="text-xs font-sans text-[#5F5933] mt-1">
            {MENU_CATEGORIES[selectedCategoryIndex].tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MENU_CATEGORIES[selectedCategoryIndex].items.map((item, idx) => (
            <div key={idx} className="flex justify-between items-start gap-4 pb-6 border-b border-[#9CACA7]/20 last:border-none">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-serif text-lg text-[#3C505C] font-bold">{item.name}</h4>
                  {item.badge && (
                    <span className="text-[10px] font-sans bg-[#6C844C]/20 text-[#3C505C] border border-[#6C844C]/40 px-2 py-0.5 rounded-[4px] font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs font-sans text-gray-600 leading-relaxed">{item.desc}</p>
              </div>

              <div className="text-right shrink-0 flex flex-col items-end gap-2">
                <span className="font-serif text-xl font-bold text-[#3C505C]">{item.price}</span>
                <button
                  onClick={() => handleAddTurnItem(item.name)}
                  className="text-[11px] font-sans font-bold uppercase text-[#3C505C] bg-[#FAF5E8] border border-[#9CACA7] hover:bg-[#3C505C] hover:text-white px-3 py-1.5 rounded-[4px] transition cursor-pointer min-h-[36px]"
                  title="Add to Turn Order"
                >
                  + Add to Turn
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Feature: "Order at the Turn" Demo Tool (Light Feature Card Container) */}
      <div id="turn-order-tool" className="card-light-feature border-2 border-[#6C844C] p-6 sm:p-10 mb-16 font-sans shadow-lg">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <span className="eyebrow-light text-[#5F5933] block mb-1">Live Golfer Feature</span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#3C505C] mt-1">Order Ahead for The Turn Window</h3>
            <p className="text-xs text-gray-600 mt-1">
              Add items from the menu above, enter your cart number, and our grill staff prepares it fresh for your arrival at the 9th green.
            </p>
          </div>

          {turnError && (
            <div className="mb-4 bg-red-50 border border-red-300 text-red-800 text-xs p-3 rounded-[4px] font-medium">
              {turnError}
            </div>
          )}

          {turnOrderSubmitted ? (
            <div className="bg-[#FAF5E8] border-2 border-[#6C844C] p-6 rounded-[12px] text-center space-y-3">
              <div className="w-12 h-12 bg-white text-[#6C844C] border border-[#6C844C] rounded-full flex items-center justify-center mx-auto text-xl font-serif font-bold shadow-xs">
                ✓
              </div>
              <h4 className="font-serif text-2xl text-[#3C505C]">Order Dispatched to 19th Hole Kitchen!</h4>
              <p className="text-xs text-gray-700">
                Ticket confirmed for <strong className="text-[#3C505C]">{golferCartNum}</strong> ({golferHole}).
              </p>
              <div className="text-xs text-gray-800 bg-white p-3 rounded-[6px] text-left max-w-sm mx-auto border border-[#9CACA7]/40 shadow-xs">
                {Object.entries(turnOrder).map(([name, qty]) => (
                  <div key={name} className="flex justify-between py-0.5">
                    <span>{name}</span>
                    <span className="font-bold text-[#3C505C]">x{qty}</span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-gray-600">Pick up at the turn window right behind the 9th green!</p>
              <button
                onClick={() => {
                  setTurnOrder({});
                  setTurnOrderSubmitted(false);
                }}
                className="mt-2 text-xs font-bold text-[#3C505C] hover:text-[#6C844C] underline cursor-pointer"
              >
                Start New Order
              </button>
            </div>
          ) : (
            <form onSubmit={handleTurnSubmit} className="space-y-4">
              {/* Selected Items summary */}
              <div className="bg-[#FAF5E8] p-4 rounded-[8px] border border-[#9CACA7]/40 text-xs">
                <span className="font-bold text-[#3C505C] block mb-2 uppercase tracking-wider">
                  Current Cart ({totalTurnItems} items selected):
                </span>
                {totalTurnItems === 0 ? (
                  <p className="text-gray-600 italic">No items added yet. Click "+ Add to Turn" next to any food item above!</p>
                ) : (
                  <div className="space-y-1.5">
                    {Object.entries(turnOrder).map(([name, qty]) => (
                      <div key={name} className="flex justify-between items-center bg-white px-3 py-2 rounded-[4px] border border-[#9CACA7]/30 shadow-2xs">
                        <span className="text-[#1A1A1A] font-medium">{name}</span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleRemoveTurnItem(name)}
                            className="w-6 h-6 rounded-[2px] bg-[#FAF5E8] hover:bg-gray-200 text-[#1A1A1A] flex items-center justify-center font-bold text-xs cursor-pointer border border-[#9CACA7]/40"
                          >
                            -
                          </button>
                          <span className="font-bold text-[#3C505C] w-4 text-center">{qty}</span>
                          <button
                            type="button"
                            onClick={() => handleAddTurnItem(name)}
                            className="w-6 h-6 rounded-[2px] bg-[#FAF5E8] hover:bg-gray-200 text-[#1A1A1A] flex items-center justify-center font-bold text-xs cursor-pointer border border-[#9CACA7]/40"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Your Riding Cart Number</label>
                  <input
                    type="text"
                    value={golferCartNum}
                    onChange={(e) => setGolferCartNum(e.target.value)}
                    className="w-full bg-white border border-[#9CACA7] rounded-[4px] p-3 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                    placeholder="e.g. Cart #18"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Current On-Course Location</label>
                  <select
                    value={golferHole}
                    onChange={(e) => setGolferHole(e.target.value)}
                    className="w-full bg-white border border-[#9CACA7] rounded-[4px] p-3 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  >
                    <option>Teeing off on Hole #8 (~15 mins out)</option>
                    <option>Approaching Hole #9 Green (~5 mins out)</option>
                    <option>At the Turn</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={totalTurnItems === 0}
                className="btn-primary-green w-full disabled:opacity-50"
              >
                Send Order to Kitchen Window &rarr;
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Patio Dining Table Request (Light Feature Card Container) */}
      <div className="card-light-feature p-6 sm:p-10 max-w-3xl mx-auto font-sans">
        <div className="text-center mb-6">
          <span className="eyebrow-light text-[#5F5933] block mb-1">Evening &amp; Sunset Reservations</span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#3C505C] mt-1">Reserve an Outdoor Patio Table</h3>
          <p className="text-xs text-gray-600 mt-1">Enjoy twilight views of the 18th hole green while dining al fresco.</p>
        </div>

        {patioError && (
          <div className="mb-4 bg-red-100 border border-red-300 text-red-800 text-xs p-3 rounded-[4px]">
            {patioError}
          </div>
        )}

        {patioSubmitted ? (
          <div className="lofs-callout p-6 rounded-[8px] text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#6C844C] mx-auto" />
            <h4 className="font-serif text-xl text-[#3C505C]">Table Request Logged!</h4>
            <p className="text-xs text-gray-700">
              Thank you, <strong className="text-[#3C505C]">{patioForm.name}</strong>. Our host desk has received your inquiry for <strong className="text-[#3C505C]">{patioForm.guests}</strong> at <strong className="text-[#3C505C]">{patioForm.time}</strong> and will confirm via phone at {patioForm.phone || '(219) 988-2201'}.
            </p>
          </div>
        ) : (
          <form onSubmit={handlePatioSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rachel Adams"
                  value={patioForm.name}
                  onChange={(e) => setPatioForm({ ...patioForm, name: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Party Size</label>
                <select
                  value={patioForm.guests}
                  onChange={(e) => setPatioForm({ ...patioForm, guests: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                >
                  <option>2 Guests</option>
                  <option>4 Guests</option>
                  <option>6 Guests</option>
                  <option>Large Party (8+ Guests)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Preferred Time</label>
                <select
                  value={patioForm.time}
                  onChange={(e) => setPatioForm({ ...patioForm, time: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                >
                  <option>05:30 PM</option>
                  <option>06:00 PM</option>
                  <option>06:30 PM (Sunset)</option>
                  <option>07:00 PM (Twilight)</option>
                  <option>07:30 PM</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#1A1A1A] font-bold mb-1">Phone Number</label>
                <input
                  type="tel"
                  placeholder="(219) 555-0144"
                  value={patioForm.phone}
                  onChange={(e) => setPatioForm({ ...patioForm, phone: e.target.value })}
                  className="w-full bg-[#FAF5E8] border border-[#9CACA7] rounded-[4px] p-3 text-sm focus:outline-none focus:border-[#3C505C] min-h-[48px]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary-green w-full flex items-center justify-center gap-2"
            >
              <span>Submit Patio Reservation Request &rarr;</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
