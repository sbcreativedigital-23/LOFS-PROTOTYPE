import React, { useState } from 'react';
import { Utensils, Calendar, Clock, Phone, MessageSquare, CheckCircle, ArrowRight, X, CheckCircle2, Sparkles, MapPin, Wine } from 'lucide-react';
import { COURSE_INFO } from '../data/golfData';

export interface GrilleDiningViewProps {
  setActiveTab?: (tab: string) => void;
}

export default function GrilleDiningView({ setActiveTab }: GrilleDiningViewProps) {
  const [selectedDay, setSelectedDay] = useState<string>('Wednesday');
  const [reservationModal, setReservationModal] = useState<boolean>(false);
  const [guestCount, setGuestCount] = useState<string>('2 Guests');
  const [preferredTime, setPreferredTime] = useState<string>('6:00 PM');
  const [seatingPreference, setSeatingPreference] = useState<string>('Lakeview Outdoor Patio');
  const [contactName, setContactName] = useState<string>('');
  const [contactPhone, setContactPhone] = useState<string>('');
  const [reservationSubmitted, setReservationSubmitted] = useState<boolean>(false);
  const [textClubJoined, setTextClubJoined] = useState<boolean>(false);
  const [textPhoneInput, setTextPhoneInput] = useState<string>('');

  // Daily Specials Data reflecting official club standards (cleaned of research citations)
  const dailySpecials: Record<string, { name: string; highlight: string; priceNote: string }> = {
    'Sunday': { 
      name: '$18 Trash Can Nachos & $15 Domestic Buckets', 
      highlight: 'Jimmy Buffett Brunch Specials, Bloody Mary Bar & casual sunset dining overlooking the 18th green.',
      priceNote: 'Brunch Served 8:00 AM – 1:00 PM'
    },
    'Monday': { 
      name: '$14 Red, White & Berry Salad & $7 Domestic Pitchers', 
      highlight: 'Start the week with fresh summer field greens, artisan goat cheese, and ice-cold craft drafts.',
      priceNote: 'Draft Specials All Evening'
    },
    'Tuesday': { 
      name: '$3 Street Tacos & $4 Mexican Cervezas', 
      highlight: 'Taco Tuesday clubhouse favorite with cilantro lime rice, fresh guacamole, and house margaritas.',
      priceNote: 'Available 3:00 PM – 9:00 PM'
    },
    'Wednesday': { 
      name: '$15 Mongolian Beef Served with Crispy Egg Roll & $4 Lagunitas Drafts', 
      highlight: 'Chef special pairing: Slow-cooked Korean BBQ Ribs ($25) served with sesame slaw and jasmine rice.',
      priceNote: 'Chef Rotation Feature'
    },
    'Thursday': { 
      name: '$14 Homemade Nashville Hot Chicken Dinner & $9 Tall Jack Apple', 
      highlight: 'Cheese Raviolis with Pesto Cream ($19). Live DJ night on the lake patio after summer sunset rounds.',
      priceNote: 'Live Music & Patio Dining'
    },
    'Friday': { 
      name: '$18 All-You-Can-Eat Shrimp & $8 Prosecco Flutes', 
      highlight: 'Fresh Lake Michigan Walleye ($24) pan-seared with lemon cilantro butter and roasted garlic aioli.',
      priceNote: 'Fish Fry & Seafood Night'
    },
    'Saturday': { 
      name: '$21 Bits & Fixins Platter & $10 Hugo Spritz Cocktails', 
      highlight: '10 oz. Pan Blackened Ribeye ($27) topped with sweet caramelized onions, mushrooms, and bourbon glaze.',
      priceNote: 'Prime Cut Steak Night'
    }
  };

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReservationSubmitted(true);
  };

  const handleTextClubSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (textPhoneInput.trim()) {
      setTextClubJoined(true);
    }
  };

  return (
    <div className="bg-[#FCFAF5] text-[#021812] min-h-screen py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header Section */}
        <div className="border-b border-gray-200 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-[#006B3F] text-[#FCFAF5] px-3 py-1 text-xs font-bold tracking-widest uppercase rounded">
                Lakefront Dining &amp; Patio Lounge
              </span>
              <span className="text-xs text-gray-500 font-medium">Open to the Public &amp; LOFS Residents</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold mt-2 text-[#021812]">The 19th Hole Grille</h1>
            <p className="text-gray-600 text-sm mt-1 max-w-2xl leading-relaxed">
              Elevated casual dining, handcrafted cocktails, sunset draft beers, and scenic patio views overlooking the championship 18th hole layout.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2.5">
            <button 
              onClick={() => {
                setReservationSubmitted(false);
                setReservationModal(true);
              }}
              className="bg-[#006B3F] hover:bg-[#005431] text-[#FCFAF5] px-6 py-3 rounded text-sm font-semibold tracking-wide transition shadow-xs flex items-center justify-center space-x-2 cursor-pointer border border-[#10B981]/30"
            >
              <Calendar className="w-4 h-4 text-[#34D399]" />
              <span>Request Patio Table</span>
            </button>
            <a
              href={`tel:${COURSE_INFO.phoneGrille}`}
              className="bg-white hover:bg-gray-50 text-[#021812] border border-gray-300 px-4 py-3 rounded text-sm font-semibold flex items-center space-x-2 transition"
            >
              <Phone className="w-4 h-4 text-[#006B3F]" />
              <span>(219) 988-2282</span>
            </a>
          </div>
        </div>

        {/* Operating Hours & Quick Info Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-2">
            <div className="flex items-center space-x-2 text-[#006B3F] font-bold text-sm">
              <Clock className="w-4 h-4" />
              <span>Hours of Operation</span>
            </div>
            <div className="text-xs text-gray-700 leading-relaxed space-y-1 pt-1">
              <div className="flex justify-between border-b border-gray-100 pb-1">
                <span className="font-semibold">Sunday:</span>
                <span>8:00 AM – 8:00 PM (Brunch &amp; Dinner)</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-1">
                <span className="font-semibold">Monday – Tuesday:</span>
                <span>3:00 PM – 9:00 PM (Lounge &amp; Dinner)</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-1">
                <span className="font-semibold">Wednesday – Friday:</span>
                <span>11:00 AM – 9:00 PM (Lunch &amp; Dinner)</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Saturday:</span>
                <span>8:00 AM – 9:00 PM (All-Day Dining)</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xs space-y-2">
            <div className="flex items-center space-x-2 text-[#006B3F] font-bold text-sm">
              <Phone className="w-4 h-4" />
              <span>Direct Clubhouse Contacts</span>
            </div>
            <div className="text-xs text-gray-700 leading-relaxed space-y-2 pt-1">
              <div>
                <span className="text-gray-500 block">Grille Host &amp; To-Go Orders:</span>
                <a href="tel:2199882282" className="font-bold text-[#006B3F] text-sm hover:underline">
                  (219) 988-2282
                </a>
              </div>
              <div>
                <span className="text-gray-500 block">Restaurant Management Email:</span>
                <span className="font-mono text-gray-800">restmgr@lofs.org</span>
              </div>
              <div>
                <span className="text-gray-500 block">Banquets &amp; Private Outing Events:</span>
                <span className="font-medium text-gray-800">(219) 988-2201 • Pro Shop &amp; Events</span>
              </div>
            </div>
          </div>

          <div className="bg-[#021812] text-[#FCFAF5] p-6 rounded-xl shadow-xs space-y-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-[#34D399] font-bold text-sm">
                <MessageSquare className="w-4 h-4" />
                <span>Join VIP Text Club</span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed mt-2">
                Text <strong className="text-white font-mono bg-white/10 px-1.5 py-0.5 rounded">19HOLE</strong> to <strong className="text-white font-mono bg-white/10 px-1.5 py-0.5 rounded">833-880-0411</strong> to receive exclusive weekly chef specials, live acoustic patio announcements, and draft discounts.
              </p>
            </div>

            {!textClubJoined ? (
              <form onSubmit={handleTextClubSubmit} className="flex gap-2 pt-1">
                <input
                  type="tel"
                  placeholder="Your mobile phone #"
                  value={textPhoneInput}
                  onChange={(e) => setTextPhoneInput(e.target.value)}
                  className="bg-white/10 border border-white/20 rounded px-2.5 py-1.5 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#34D399] flex-1"
                />
                <button
                  type="submit"
                  className="bg-[#006B3F] hover:bg-[#005431] text-white px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap cursor-pointer transition"
                >
                  Join
                </button>
              </form>
            ) : (
              <div className="bg-emerald-950/80 border border-[#34D399]/40 p-2 rounded text-xs text-[#34D399] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>You're enrolled in 19th Hole VIP mobile updates!</span>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Daily Specials Explorer */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-gray-100">
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#021812]">Weekly Feature &amp; Chef Special Rotation</h2>
              <p className="text-sm text-gray-600">Select a day below to view chef-curated evening specials and craft pairings.</p>
            </div>
            <span className="text-xs font-bold text-[#006B3F] bg-emerald-50 px-3 py-1 rounded border border-emerald-100 self-start sm:self-auto">
              Updated for 2026 Season
            </span>
          </div>

          {/* Day Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {Object.keys(dailySpecials).map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  selectedDay === day 
                    ? 'bg-[#006B3F] text-[#FCFAF5] shadow-xs' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Active Day Card */}
          <div className="bg-[#FAF5E8] p-6 rounded-xl border border-[#6C844C]/30 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#006B3F] bg-white px-2 py-0.5 rounded border border-[#6C844C]/40">
                  {selectedDay} Featured Special
                </span>
                <span className="text-xs text-gray-500 font-medium">
                  {dailySpecials[selectedDay].priceNote}
                </span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#021812]">
                {dailySpecials[selectedDay].name}
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {dailySpecials[selectedDay].highlight}
              </p>
            </div>

            <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col justify-end gap-2.5">
              <button 
                onClick={() => {
                  setReservationSubmitted(false);
                  setReservationModal(true);
                }}
                className="bg-[#021812] hover:bg-[#006B3F] text-[#FCFAF5] px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition text-center cursor-pointer shadow-xs"
              >
                Reserve Table for {selectedDay}
              </button>
              <a
                href={`tel:${COURSE_INFO.phoneGrille}`}
                className="bg-white hover:bg-gray-50 text-[#021812] border border-gray-300 px-4 py-2 rounded-lg text-xs font-semibold text-center transition flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-[#006B3F]" />
                <span>Call Ahead To-Go</span>
              </a>
            </div>
          </div>
        </div>

        {/* Visual Clubhouse Dining & Patio Photography Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="group relative rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-white">
            <div className="relative aspect-16/10 overflow-hidden bg-slate-900">
              <img
                src="./images/lofs_clubhouse_patio_1791121325531.jpg"
                alt="The 19th Hole Grille Lakeview Patio Overlook"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = './images/lofs_clubhouse_patio_1791121325531.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="bg-[#006B3F] text-white text-[11px] font-bold px-2.5 py-1 rounded shadow-xs uppercase tracking-wider">
                  Lakefront Patio
                </span>
                <span className="bg-white/90 text-gray-900 text-[11px] font-medium px-2 py-0.5 rounded shadow-xs backdrop-blur-xs">
                  18th Green Overlook
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h4 className="font-serif text-lg font-bold">Panoramic Outdoor Dining</h4>
                <p className="text-xs text-gray-200 mt-0.5">
                  Shaded umbrella tables, fire features, and cool lake breezes after your 18-hole championship round.
                </p>
              </div>
            </div>
          </div>

          <div className="group relative rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-white">
            <div className="relative aspect-16/10 overflow-hidden bg-slate-900">
              <img
                src="./images/lofs_grille_burger_1791121357105.jpg"
                alt="LOFS Double Smash Burger and Seasoned Fries"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = './images/lofs_grille_burger_1791121357105.jpg';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="bg-[#B91C1C] text-white text-[11px] font-bold px-2.5 py-1 rounded shadow-xs uppercase tracking-wider">
                  Chef Signature
                </span>
                <span className="bg-white/90 text-gray-900 text-[11px] font-medium px-2 py-0.5 rounded shadow-xs backdrop-blur-xs">
                  Angus Smash Burger
                </span>
              </div>
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h4 className="font-serif text-lg font-bold">Scratch Kitchen Delights</h4>
                <p className="text-xs text-gray-200 mt-0.5">
                  House-ground Angus smash patties, melted American cheese, caramelized onions, and crisp golden fries.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Signature Menu Highlights Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 sm:p-7 rounded-xl border border-gray-200 shadow-xs space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h3 className="font-serif text-lg font-bold text-[#021812]">Clubhouse Classics</h3>
              <span className="text-xs font-bold text-[#006B3F] uppercase tracking-wider">Lunch &amp; Dinner Favorites</span>
            </div>
            
            <div className="space-y-4 text-sm divide-y divide-gray-100">
              <div className="flex justify-between items-start pt-2 first:pt-0">
                <div>
                  <span className="font-bold block text-gray-900">LOFS Double Smash Burger</span>
                  <span className="text-xs text-gray-500">Dual Angus patties, melted American cheese, caramelized onions, house pickles, special sauce on toasted brioche.</span>
                </div>
                <span className="font-bold text-[#006B3F] shrink-0 ml-3">$16.50</span>
              </div>
              
              <div className="flex justify-between items-start pt-3">
                <div>
                  <span className="font-bold block text-gray-900">Harvest Field Salad</span>
                  <span className="text-xs text-gray-500">Mixed artisan greens, dried cranberries, candied walnuts, crumbled gorgonzola, granny smith apples, maple cider vinaigrette.</span>
                </div>
                <span className="font-bold text-[#006B3F] shrink-0 ml-3">$14.00</span>
              </div>
              
              <div className="flex justify-between items-start pt-3">
                <div>
                  <span className="font-bold block text-gray-900">Classic Clubhouse Turkey Club</span>
                  <span className="text-xs text-gray-500">Sliced roasted turkey breast, applewood smoked bacon, crisp butter lettuce, ripe tomato, herb aioli on triple sourdough.</span>
                </div>
                <span className="font-bold text-[#006B3F] shrink-0 ml-3">$15.00</span>
              </div>

              <div className="flex justify-between items-start pt-3">
                <div>
                  <span className="font-bold block text-gray-900">Crispy Jumbo Wings (10 Count)</span>
                  <span className="text-xs text-gray-500">Choice of Mild Buffalo, Nashville Hot, Honey Chipotle, or Garlic Parmesan with house-made buttermilk ranch.</span>
                </div>
                <span className="font-bold text-[#006B3F] shrink-0 ml-3">$16.00</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-7 rounded-xl border border-gray-200 shadow-xs space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h3 className="font-serif text-lg font-bold text-[#021812]">Cross-Amenity Synergy</h3>
                <span className="text-xs font-bold text-[#006B3F] uppercase tracking-wider">Golf &amp; Dine Package</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed">
                Pair your round on the 18-hole championship layout or your session in the TrackMan Indoor Simulator Studio directly with reserved patio dining overlooking the water. Order ahead at the 9th hole turn for instant pick-up or have cold brews waiting when your foursome finishes hole 18.
              </p>

              <div className="bg-[#FAF5E8] p-4 rounded-lg border border-[#6C844C]/30 space-y-2 text-xs">
                <div className="font-bold text-[#021812]">Turn Orders &amp; Patio Pairing:</div>
                <ul className="space-y-1 text-gray-700">
                  <li>• Call the Grille at Hole #8 green for rapid turn pick-up.</li>
                  <li>• TrackMan simulator suites feature full food &amp; cocktail service inside bays.</li>
                  <li>• Outings and league banquets custom tailored with chef consultation.</li>
                </ul>
              </div>
            </div>

            <div className="pt-2">
              {/* Adjusted: No alert, cleanly transitions to golf/simulator booking */}
              <button 
                onClick={() => {
                  if (setActiveTab) {
                    setActiveTab('golf');
                  }
                }}
                className="w-full bg-[#021812] hover:bg-[#006B3F] text-[#FCFAF5] py-3 rounded-lg font-semibold text-sm transition text-center flex items-center justify-center space-x-2 cursor-pointer shadow-xs"
              >
                <span>Book Tee Time or Simulator Studio First</span>
                <ArrowRight className="w-4 h-4 text-[#34D399]" />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Reservation Request Modal (Adjusted: No alert, interactive confirmation screen) */}
      {reservationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-xl p-6 shadow-2xl space-y-5 border border-gray-200">
            <div className="flex justify-between items-center border-b border-gray-200 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#006B3F] text-white flex items-center justify-center font-bold text-sm">
                  🍴
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#021812]">Request Patio Table</h3>
                  <span className="text-[10px] text-gray-500">The 19th Hole Grille • LOFS</span>
                </div>
              </div>
              <button 
                onClick={() => setReservationModal(false)} 
                className="text-gray-400 hover:text-gray-600 font-bold text-lg p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            {!reservationSubmitted ? (
              <form onSubmit={handleReservationSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-gray-700 uppercase mb-1">Party Size</label>
                  <select 
                    value={guestCount} 
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full border border-gray-300 rounded p-2.5 focus:outline-none focus:border-[#006B3F] text-xs bg-white"
                  >
                    <option>1 Guest</option>
                    <option>2 Guests</option>
                    <option>4 Guests</option>
                    <option>6 Guests</option>
                    <option>8+ Guests (Large Banquet / Outing)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-gray-700 uppercase mb-1">Preferred Time</label>
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full border border-gray-300 rounded p-2.5 focus:outline-none focus:border-[#006B3F] text-xs bg-white"
                    >
                      <option>11:30 AM (Lunch)</option>
                      <option>12:30 PM (Lunch)</option>
                      <option>5:00 PM (Early Dinner)</option>
                      <option>6:00 PM (Dinner)</option>
                      <option>6:30 PM (Dinner)</option>
                      <option>7:30 PM (Sunset Patio)</option>
                      <option>8:00 PM (Late Dinner)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-gray-700 uppercase mb-1">Seating Preference</label>
                    <select
                      value={seatingPreference}
                      onChange={(e) => setSeatingPreference(e.target.value)}
                      className="w-full border border-gray-300 rounded p-2.5 focus:outline-none focus:border-[#006B3F] text-xs bg-white"
                    >
                      <option>Lakeview Outdoor Patio</option>
                      <option>Main Dining Room</option>
                      <option>19th Hole Bar Area</option>
                      <option>First Available</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 uppercase mb-1">Guest Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. John Miller"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full border border-gray-300 rounded p-2.5 focus:outline-none focus:border-[#006B3F] text-xs" 
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 uppercase mb-1">Contact Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="e.g. 219-555-0199"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full border border-gray-300 rounded p-2.5 focus:outline-none focus:border-[#006B3F] text-xs" 
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setReservationModal(false)}
                    className="w-1/2 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded font-semibold transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="w-1/2 bg-[#006B3F] hover:bg-[#005431] text-white py-2.5 rounded font-semibold transition shadow-xs cursor-pointer"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-4 space-y-4">
                <div className="w-12 h-12 bg-emerald-100 text-[#006B3F] rounded-full mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg text-[#021812]">Table Request Received!</h4>
                  <p className="text-xs text-gray-600 mt-1">
                    Request for <strong>{guestCount}</strong> at <strong>{preferredTime}</strong> ({seatingPreference}) for <strong>{contactName || 'Guest'}</strong>.
                  </p>
                </div>

                <div className="bg-[#FAF5E8] p-3 rounded border border-[#6C844C]/30 text-xs text-gray-700">
                  The Grille host desk will hold your reservation request. For immediate confirmation or party adjustments, call <strong>(219) 988-2282</strong>.
                </div>

                <button
                  onClick={() => setReservationModal(false)}
                  className="w-full bg-[#006B3F] hover:bg-[#005431] text-white py-2.5 rounded font-semibold text-xs cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
