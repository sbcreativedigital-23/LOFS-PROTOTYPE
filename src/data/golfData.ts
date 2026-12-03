import { HoleData, LeagueInfo, TournamentInfo, MenuCategory, DailyConditions, TeeInfo } from '../types';

export const COURSE_INFO = {
  name: "LOFS Golf Club",
  legalName: "Lakes of the Four Seasons Golf Club",
  tagline: "Play where you live. Live where you play.",
  chapterArc: "Chapter 3: Golf & Recreation — The Rhythm of LOFS",
  brandPositioning: "Chicagoland’s hidden gem—a private, gated Northwest Indiana sanctuary offering an all-inclusive resort lifestyle, generational stability, and year-round recreation just minutes from everyday conveniences.",
  narrativeSpine: "LOFS is a vibrant lake community where tradition, volunteerism, and family life create belonging, stability, and shared identity.",
  mantras: [
    "You belong here.",
    "We take care of each other.",
    "Our traditions matter.",
    "Local is who we are."
  ],
  tonePillars: "Warm, neighborly, proud, inclusive, and forward-looking.",
  location: "Crown Point, Indiana",
  address: "1286 Lake Shore Drive, Crown Point, IN 46307",
  phoneProShop: "(219) 988-2201",
  phoneGrille: "(219) 988-2282",
  phoneMainPOA: "(219) 988-2581",
  established: 1968,
  holes: 18,
  par: 72,
  courseType: "Championship Parkland",
  grassTeesFairways: "Bentgrass / Kentucky Bluegrass",
  grassGreens: "High-Purity Bentgrass",
  headPro: "Matt Meneghetti, PGA",
  assistantPro: "Kelley",
  oldWebsiteUrl: "https://www.lofs.org/Default.aspx?p=DynamicModule&pageid=45&ssid=100048&vnf=1"
};

export const STUDIO_INFO = {
  name: "CreativeTech Studio",
  brandName: "creativetech.studio",
  website: "https://creativetech.studio/",
  email: "sb.creative.digital@gmail.com",
  phone: "(219) 669-0042",
  tagline: "Strategy-First Digital Platforms & Creative Technology",
  founderRelationship: "30-Year Close Friend of Kelley",
  experience: "20+ Years in Digital Strategy, Publishing & Web Platforms"
};

export const INITIAL_CONDITIONS: DailyConditions = {
  status: "Course Open & Pristine",
  stimp: "10.8",
  wind: "8 MPH SW",
  cartRule: "90-Degree Rule on Fairways",
  pinPosition: "Pin Position #2 (Center-Back)",
  temp: "71°F Clear",
  lastUpdated: "Today at 6:45 AM by Pro Shop"
};

export const TEES_DATA: TeeInfo[] = [
  { name: "Championship (Blue)", yards: "6,450", rating: "71.2", slope: "128", colorHex: "#1E3A8A" },
  { name: "Member (White)", yards: "6,010", rating: "69.4", slope: "122", colorHex: "#E2E8F0" },
  { name: "Senior (Gold)", yards: "5,420", rating: "66.8", slope: "116", colorHex: "#D97706" },
  { name: "Forward (Red)", yards: "4,950", rating: "68.2", slope: "118", colorHex: "#DC2626" }
];

export const HOLES_DATA: HoleData[] = [
  {
    num: 1,
    par: 4,
    blue: 385,
    white: 365,
    gold: 330,
    red: 290,
    handicap: 7,
    desc: "A welcoming opening par-4 with generous landing areas framed by towering hardwoods. Favor the left center off the tee to take the fairway bunker on the right completely out of play.",
    tip: "Keep your approach shot below the hole. The green slopes noticeably back-to-front toward Lake Seasons.",
    greenSlope: "Back-to-Front (Severe)",
    hazardNote: "Right fairway sand bunker at 225 yards"
  },
  {
    num: 2,
    par: 3,
    blue: 175,
    white: 160,
    gold: 140,
    red: 115,
    handicap: 15,
    desc: "A picturesque downhill par-3 requiring precise distance control over mature oaks and sculpted native contours.",
    tip: "Take one less club due to the 25-foot elevation drop, but beware of swirling lakeside breezes.",
    greenSlope: "Subtle left-to-right break",
    hazardNote: "Greenside bunker guarding front left"
  },
  {
    num: 3,
    par: 5,
    blue: 520,
    white: 495,
    gold: 450,
    red: 410,
    handicap: 3,
    desc: "A sweeping dogleg left par-5 that tempts aggressive hitters to cut the corner over the tree line. Safe play is out toward the right corner.",
    tip: "Play this as a true three-shot hole. A lay-up to 100 yards sets up an attack angle into a two-tiered green.",
    greenSlope: "Two-tiered ridge across center",
    hazardNote: "Dense timber along left corner; swale at 120 yards"
  },
  {
    num: 4,
    par: 4,
    blue: 410,
    white: 390,
    gold: 350,
    red: 310,
    handicap: 1,
    desc: "The number one handicap hole on the course. A long, demanding par-4 usually playing directly into the prevailing summer wind.",
    tip: "A confident drive favoring the right side opens up the green entrance. Anything leaking into left trees makes par nearly impossible.",
    greenSlope: "Right to left with collection bowl",
    hazardNote: "Out-of-bounds stakes right; dense woods left"
  },
  {
    num: 5,
    par: 4,
    blue: 350,
    white: 335,
    gold: 305,
    red: 270,
    handicap: 11,
    desc: "A classic risk-reward short par-4 where accuracy trumps raw distance every time.",
    tip: "A long iron or hybrid off the tee leaves a comfortable full wedge into an elevated plateau putting surface.",
    greenSlope: "Plateau green sloping away on edges",
    hazardNote: "Deep pot bunker left; drop-off behind green"
  },
  {
    num: 6,
    par: 3,
    blue: 195,
    white: 180,
    gold: 155,
    red: 130,
    handicap: 9,
    desc: "A stout par-3 guarded by deep greenside bunkering and rolling mounds. Club selection is vital.",
    tip: "Aim for the fat center of the putting surface. Recovering from the deep left bunker is one of the toughest up-and-downs on the property.",
    greenSlope: "Crown running front-right to back-left",
    hazardNote: "Two deep sod-walled bunkers flanking green"
  },
  {
    num: 7,
    par: 5,
    blue: 540,
    white: 515,
    gold: 470,
    red: 425,
    handicap: 5,
    desc: "A majestic three-shot par-5 featuring a natural meandering creek crossing 80 yards short of the green.",
    tip: "Position your second shot carefully at the 100-yard marker. Don't gamble trying to carry the creek unless you have a clean lie.",
    greenSlope: "Gentle back-to-front tilt",
    hazardNote: "Meandering creek at 80 yards out"
  },
  {
    num: 8,
    par: 4,
    blue: 370,
    white: 355,
    gold: 320,
    red: 285,
    handicap: 13,
    desc: "An uphill par-4 requiring an extra club on your approach. The green is nestled into a natural wooded amphitheater.",
    tip: "Always take one extra club on the approach. Shots landing short will roll down the false front.",
    greenSlope: "Steep false front rolling 15 yards back",
    hazardNote: "Mounded rough right; woods left"
  },
  {
    num: 9,
    par: 4,
    blue: 405,
    white: 385,
    gold: 345,
    red: 300,
    handicap: 4,
    desc: "A memorable finishing hole for the front nine, sweeping back toward the clubhouse patio and 19th Hole terrace.",
    tip: "Avoid the majestic weeping willow on the left. The green is wider than it looks from the fairway.",
    greenSlope: "Subtle tier breaking toward clubhouse",
    hazardNote: "Greenside trap right; clubhouse OB line deep"
  },
  {
    num: 10,
    par: 4,
    blue: 390,
    white: 370,
    gold: 335,
    red: 295,
    handicap: 8,
    desc: "An inviting start to the inward nine. A straight fairway with out-of-bounds along the right boundary line.",
    tip: "A gentle fade off the tee keeps you safely in the prime landing zone. Long putts are true and fast.",
    greenSlope: "Gentle left-to-right grain",
    hazardNote: "Community boundary line right"
  },
  {
    num: 11,
    par: 3,
    blue: 165,
    white: 150,
    gold: 130,
    red: 110,
    handicap: 16,
    desc: "A gorgeous mid-length par-3 framed by seasonal flowering beds and mature pine trees.",
    tip: "Pay attention to the daily pin sheet. A front pin is easy to attack; a back pin hides behind a ridge.",
    greenSlope: "Bi-level surface divided by gentle saddle",
    hazardNote: "Deep grass hollow on left"
  },
  {
    num: 12,
    par: 5,
    blue: 530,
    white: 505,
    gold: 460,
    red: 415,
    handicap: 6,
    desc: "Reachable in two for long hitters who find the fairway slot between strategically staggered fairway bunkers.",
    tip: "The green is guarded in front by a steep false front. Fly your ball all the way to the putting surface.",
    greenSlope: "Fast back-to-front falloff",
    hazardNote: "Staggered fairway bunkers at 240 and 270 yards"
  },
  {
    num: 13,
    par: 4,
    blue: 420,
    white: 395,
    gold: 360,
    red: 315,
    handicap: 2,
    desc: "The second hardest hole on the card. A demanding tee shot through a chute of trees followed by a long iron into an elevated green.",
    tip: "Take your medicine if you miss the fairway. Pitching out to 50 yards and playing for bogey or an up-and-down par beats a double.",
    greenSlope: "Left-to-right crown",
    hazardNote: "Mounded perimeter; deep right bunker"
  },
  {
    num: 14,
    par: 4,
    blue: 340,
    white: 325,
    gold: 295,
    red: 260,
    handicap: 18,
    desc: "The shortest par-4 on the golf course, offering the best birdie chance on the back nine for smart players.",
    tip: "Leave the driver in the bag. A 200-yard utility club leaves a 54° or 58° wedge with clean spin into the pin.",
    greenSlope: "Flat center; subtle release toward rear",
    hazardNote: "Greenside bunker catching pulled wedge shots"
  },
  {
    num: 15,
    par: 3,
    blue: 185,
    white: 170,
    gold: 145,
    red: 120,
    handicap: 12,
    desc: "A testing par-3 carrying over natural wetlands and whispering native grasses toward a well-bunkered complex.",
    tip: "Swirling thermal winds off the lake usually knock balls down. Club up and hit a solid mid-iron.",
    greenSlope: "Front-right to back-left diagonal slope",
    hazardNote: "Wetland conservation area in front of tee"
  },
  {
    num: 16,
    par: 4,
    blue: 395,
    white: 375,
    gold: 340,
    red: 295,
    handicap: 10,
    desc: "A sharp dogleg right with mature oak timber defending the inner corner of the bend.",
    tip: "Resist the urge to cut the corner over the tree canopy. Aim at the 150-yard barber pole for a flat approach lie.",
    greenSlope: "Mild back-to-front break",
    hazardNote: "Overhanging oak branches on right dogleg"
  },
  {
    num: 17,
    par: 5,
    blue: 550,
    white: 520,
    gold: 475,
    red: 430,
    handicap: 14,
    desc: "The longest test on the property. A true three-shot par-5 with gentle rolling fairway swells.",
    tip: "Keep your third approach below the cup. Putting downhill on #17 can easily run off the front collar.",
    greenSlope: "Steep front apron and speedy top tier",
    hazardNote: "Lateral rough swales left and right"
  },
  {
    num: 18,
    par: 4,
    blue: 415,
    white: 390,
    gold: 355,
    red: 310,
    handicap: 4,
    desc: "A grand finale par-4 leading directly toward the clubhouse, patio gallery, and 19th Hole Grille spectators.",
    tip: "Do not miss to the right of the green into the deep amphitheater bunker. A shot to the left center of the green secures a safe 2-putt par.",
    greenSlope: "Breaks toward the 19th Hole terrace",
    hazardNote: "Deep gallery bunker right; spectator patio terrace"
  }
];

export const LEAGUES_DATA: LeagueInfo[] = [
  {
    id: "mens-tuesday",
    name: "Tuesday Night Men's Competitive League",
    schedule: "Tuesdays @ 4:30 PM (Shotgun Start)",
    format: "Gross & Net Stroke Play (Handicapped 9-Hole)",
    director: "Matt Meneghetti, PGA",
    standingsLeader: "T. Henderson & R. Miller",
    pointsOrScore: "42.5 Pts (-14 Net)",
    flight: "Flight A"
  },
  {
    id: "ladies-wednesday",
    name: "WGA Ladies Wednesday Morning League",
    schedule: "Wednesdays @ 8:30 AM (Tee Times)",
    format: "Stableford & 2-Lady Scramble Rotations",
    director: "Kelley & WGA Board",
    standingsLeader: "S. Vance & K. Abbott",
    pointsOrScore: "38 Pts (-11 Net)",
    flight: "Division 1"
  },
  {
    id: "couples-thursday",
    name: "Thursday Sunset Couple's League",
    schedule: "Thursdays @ 3:15 PM & 5:00 PM",
    format: "Modified Scramble followed by Dinner on Patio",
    director: "Kelley (Assistant Pro)",
    standingsLeader: "The Davis Family",
    pointsOrScore: "34 Pts (-9 Net)",
    flight: "Mixed Flight"
  },
  {
    id: "junior-saturday",
    name: "PGA Junior Development League",
    schedule: "Saturdays @ 3:30 PM",
    format: "2-Player Scramble Matches (Ages 7-16)",
    director: "Matt Meneghetti, PGA",
    standingsLeader: "Team LOFS Vanguard",
    pointsOrScore: "5-1 Match Record",
    flight: "Junior Flight"
  }
];

export const TOURNAMENTS_DATA: TournamentInfo[] = [
  {
    title: "LOFS Spring Member-Member Invitational",
    date: "May 16–17, 2026",
    status: "Registration Open",
    format: "36-Hole 2-Person Best Ball & Alternate Shot",
    entryFee: "$160 / Team"
  },
  {
    title: "Independence Flag Tournament & Cookout",
    date: "July 4, 2026",
    status: "Upcoming",
    format: "Individual Stroke Play with Par-Plus Handicap",
    entryFee: "$45 / Player"
  },
  {
    title: "58th Annual LOFS Club Championship",
    date: "August 8–9, 2026",
    status: "Open for Entries",
    format: "Gross Championship, Senior, and Super Senior Flights",
    entryFee: "$95 / Player"
  },
  {
    title: "LOFS Foundation Charity Classic & Dinner",
    date: "September 12, 2026",
    status: "Registration Open",
    format: "4-Person Corporate Scramble & Silent Auction",
    entryFee: "$500 / Foursome"
  }
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    category: "Clubhouse Starters & Greens",
    tagline: "Crafted fresh for golfers coming off the 9th or relaxing after 18.",
    items: [
      {
        name: "Four Seasons Jumbo Wings",
        desc: "Crispy jumbo wings tossed in signature house bourbon buffalo, sweet Thai chili, or dry garlic parmesan, served with celery & gorgonzola dip.",
        price: "$16",
        badge: "Crowd Favorite"
      },
      {
        name: "Truffle Parmesan Hand-Cut Fries",
        desc: "Idaho russets tossed in white truffle oil, shaved 24-month parmesan reggiano, and fresh chopped parsley with black garlic aioli.",
        price: "$12"
      },
      {
        name: "Crispy Calamari Rings",
        desc: "Lightly dusted calamari, sweet pepper relish, pickled Fresno chilies, grilled lemon, and lemon-herb remoulade.",
        price: "$17"
      },
      {
        name: "Harvest Lake Greens Salad",
        desc: "Mixed field greens, roasted butternut squash, candied pecans, tart cranberries, chèvre goat cheese, and honey apple cider vinaigrette.",
        price: "$15"
      }
    ]
  },
  {
    category: "Signature Handhelds & Burgers",
    tagline: "Served with hand-cut fries, house chips, or crisp side greens.",
    items: [
      {
        name: "The 19th Hole Double Smash",
        desc: "Two smashed custom angus beef patties, double aged white cheddar, caramelized bourbon onions, applewood bacon, and house dijonnaise on a toasted brioche bun.",
        price: "$18",
        badge: "Chef Signature"
      },
      {
        name: "Lake Seasons Turkey Club",
        desc: "Slow-roasted carved turkey breast, thick-cut applewood bacon, beefsteak tomato, crisp bibb lettuce, and herb basil aioli on thick toasted sourdough.",
        price: "$16"
      },
      {
        name: "Slow-Roasted Prime Rib Dip",
        desc: "Thinly shaved Certified Angus prime rib, melted aged provolone, crispy shallots, and rich house savory jus on a toasted French baguette.",
        price: "$20",
        badge: "Best Seller"
      },
      {
        name: "Crispy Buttermilk Chicken Sandwich",
        desc: "Brined chicken breast, sweet pickle slaw, spicy honey drizzle, and roasted garlic mayo on a warm potato bun.",
        price: "$17"
      }
    ]
  },
  {
    category: "Championship Entrees & Grille",
    tagline: "Available daily starting at 4:30 PM overlooking the 18th green.",
    items: [
      {
        name: "Pan-Seared Atlantic Salmon",
        desc: "Wild-caught salmon fillet over toasted wild rice pilaf, charred asparagus spears, and lemon caper beurre blanc.",
        price: "$28"
      },
      {
        name: "8oz Center-Cut Filet Mignon",
        desc: "Char-grilled prime tenderloin, roasted garlic whipped potatoes, grilled jumbo broccolini, and cabernet rosemary demi-glace.",
        price: "$42",
        badge: "Prime Reserve"
      },
      {
        name: "Four Seasons Chicken Piccata",
        desc: "Tender chicken cutlets lightly sauteed with capers, white wine, lemon butter sauce, and tossed angel hair pasta.",
        price: "$24"
      }
    ]
  }
];

export const SPONSORSHIP_TIERS = [
  {
    id: "bronze",
    name: "Bronze Tee-Box Partner",
    price: "$350",
    period: "Annual Season",
    desc: "Permanent metal yardage plaque featuring your company name, logo, and phone placed directly at an active tee box on Holes 1–18.",
    features: [
      "Custom anodized metal plaque at assigned tee box",
      "Over 22,000 player impressions per golf season",
      "Listing on the LOFS digital website sponsor directory",
      "Invitation to Annual Sponsors Tournament"
    ]
  },
  {
    id: "gold",
    name: "Gold Scorecard & Cart Partner",
    price: "$750",
    period: "Annual Season",
    popular: true,
    desc: "Premier prominent branding on every printed physical scorecard used during daily play, leagues, and member tournaments, plus digital recognition.",
    features: [
      "Full color display ad on official 18-hole scorecards (15,000+ cards)",
      "Digital banner on mobile tee-time booking confirmation",
      "1 Foursome with cart included per season ($300 value)",
      "Featured spotlight in LOFS monthly newsletter"
    ]
  },
  {
    id: "diamond",
    name: "Diamond 19th Hole Pavilion Partner",
    price: "$1,200",
    period: "Annual Season",
    desc: "Dominant high-visibility placement on the active 18th Hole terrace and pavilion, seen by golfers and outdoor dining patrons throughout the year.",
    features: [
      "Premium 4x2ft weatherproof banner on 19th Hole patio railing",
      "Prominent home page digital partner logo placement",
      "2 Complimentary Foursomes with carts ($600 value)",
      "Title sponsor rights on one weekly league night"
    ]
  }
];

export const PRO_SHOP_STAFF = [
  {
    name: "Matt Meneghetti",
    title: "PGA Head Golf Professional",
    bio: "PGA certified with over 15 years of tournament and club management leadership. Matt oversees course operations, tournament organization, club fittings, and private instruction for all skill levels.",
    phone: "(219) 988-2201",
    specialties: "Full-Swing Biomechanics, TrackMan Flight Analysis, Tournament Operations",
    rates: "$65 / 45-minute lesson • $240 / 4-lesson package"
  },
  {
    name: "Kelley",
    title: "Assistant to the Golf Professional",
    bio: "The heart of LOFS Golf Club operations. Kelley coordinates tee sheets, women's & couple's leagues, pro shop merchandising, outing logistics, and junior player development.",
    phone: "(219) 988-2201",
    specialties: "League Coordination, Pro Shop Merchandising, Junior Clinics, Member Hospitality",
    rates: "Clinics & League Consultations upon request"
  }
];

export const LOFS_COMMUNITY_PHOTOS = [
  {
    id: "fairway-tee",
    title: "Championship Fairway & Floral Gardens",
    location: "Hole #9 / Front 9 Parkland",
    category: "Championship Golf",
    badge: "Par 72 Course",
    caption: "Lush bentgrass tee box overlooking the tree-lined fairway with perennial flowerbeds, purple salvia, and stone borders.",
    src: "./images/lofs_fairway_tee_1791653873770.jpg",
    alt: "LOFS Championship Golf Course Tee Box and Tree-Lined Fairway with Flowers",
    aspectRatio: "16:9"
  },
  {
    id: "holiday-beach",
    title: "Lake Holiday Sandy Beach & Marina",
    location: "Lake Holiday Waterfront",
    category: "Lakes & Boating",
    badge: "Waterfront Life",
    caption: "Golden swimming beach, colorful beach towels, swim buoys, kayaks, paddleboards, and sailboats on the water.",
    src: "./images/lofs_holiday_beach_1791653882540.jpg",
    alt: "Lakes of the Four Seasons Lake Holiday Beach with Boats and Swimmers",
    aspectRatio: "16:9"
  },
  {
    id: "wga-clock",
    title: "Historic LOFS WGA Clock Tower",
    location: "Clubhouse Putting Green (Est. 1969)",
    category: "Club Heritage",
    badge: "Est. 1969 Landmark",
    caption: "The iconic post clock dedicated by the LOFS Women's Golf Association, surrounded by circular floral gardens.",
    src: "./images/lofs_wga_clock_1791653892224.jpg",
    alt: "Est. 1969 LOFS WGA Historic Clock Tower and Circular Flower Bed",
    aspectRatio: "4:3"
  },
  {
    id: "lake-fountain",
    title: "Serene Lake Fountain & Fishing Pier",
    location: "Lake Conservation Basin",
    category: "Lakes & Boating",
    badge: "Nature & Fishing",
    caption: "Water aeration fountain spraying over tranquil waters, with a green rowboat moored at the wooden dock amidst lily pads.",
    src: "./images/lofs_lake_fountain_1791653902296.jpg",
    alt: "Lakes of the Four Seasons Fountain with Fishing Dock and Rowboat",
    aspectRatio: "16:9"
  },
  {
    id: "aerial-lake",
    title: "Aerial Shoreline & Four Lakes Community",
    location: "Lake Holiday & Lake Four Seasons",
    category: "Lakes & Boating",
    badge: "Aerial View",
    caption: "Sweeping aerial panoramic view of Lakes of the Four Seasons, featuring private docks, forested coves, and pristine waters.",
    src: "./images/lofs_aerial_lake_1791472835261.jpg",
    alt: "Lakes of the Four Seasons Aerial Shoreline and Residential Lake Community",
    aspectRatio: "16:9"
  },
  {
    id: "clubhouse-patio",
    title: "19th Hole Grille Lakeview Patio",
    location: "Clubhouse 18th Green Overlook",
    category: "Dining & Ambiance",
    badge: "Sunset Patio",
    caption: "Scenic open-air patio dining with umbrellas, fire tables, and sunset views directly overlooking the championship 18th green.",
    src: "./images/lofs_clubhouse_patio_1791121325531.jpg",
    alt: "The 19th Hole Grille Outdoor Patio Overlooking Golf Course and Lake",
    aspectRatio: "16:9"
  },
  {
    id: "grille-burger",
    title: "Gourmet Double Smash Burger",
    location: "The 19th Hole Grille Kitchen",
    category: "Dining & Ambiance",
    badge: "Chef Signature",
    caption: "Signature LOFS Double Smash Burger with melted sharp cheese, caramelized onions, house pickles, and seasoned fries.",
    src: "./images/lofs_grille_burger_1791121357105.jpg",
    alt: "The 19th Hole Grille Signature Gourmet Double Smash Burger and Fries",
    aspectRatio: "16:9"
  },
  {
    id: "course-panorama",
    title: "Championship 18th Hole Panorama",
    location: "18th Fairway & Green Approach",
    category: "Championship Golf",
    badge: "Finishing Hole",
    caption: "Pristine bluegrass fairways and undulating bentgrass greens framed by mature oak trees and water hazard reflections.",
    src: "./images/lofs_hero_course_1791121314202.jpg",
    alt: "LOFS Championship 18th Hole Fairway Approach and Water Hazard",
    aspectRatio: "16:9"
  }
];
