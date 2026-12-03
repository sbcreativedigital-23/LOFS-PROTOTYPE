import React, { useState } from 'react';
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  FileText, 
  Calendar, 
  Users, 
  Download, 
  Search, 
  Bike, 
  Car, 
  X, 
  CheckCircle2, 
  Phone, 
  Clock, 
  Lock,
  ArrowRight,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  LifeBuoy,
  Printer,
  Copy,
  Sparkles,
  ExternalLink,
  MapPin,
  Flame,
  Radio,
  Snowflake,
  Compass
} from 'lucide-react';
import { COURSE_INFO } from '../data/golfData';
import { CreativeTechLogo } from './CreativeTechLogo';

export interface PoaSecurityViewProps {
  initialTab?: 'overview' | 'ebike' | 'covenants' | 'faq';
  onOpenMemberPortal?: () => void;
  setActiveTab?: (tab: string) => void;
}

export interface FAQItem {
  id: string;
  category: 'ebike' | 'gate' | 'emergency';
  categoryLabel: string;
  codeRef?: string;
  question: string;
  answer: string;
  bulletPoints?: string[];
  actionLabel?: string;
  actionTab?: 'overview' | 'ebike' | 'covenants' | 'faq';
  actionType?: 'ebike-modal' | 'covenants-modal' | 'member-portal' | 'call-dispatch';
  isCritical?: boolean;
}

export default function PoaSecurityView({ 
  initialTab = 'faq',
  onOpenMemberPortal,
  setActiveTab 
}: PoaSecurityViewProps) {
  const [activeTab, setActiveTabState] = useState<'overview' | 'ebike' | 'covenants' | 'faq'>(initialTab);
  const [isEBikeModalOpen, setIsEBikeModalOpen] = useState(false);
  const [isCovenantsModalOpen, setIsCovenantsModalOpen] = useState(false);
  const [isPrintPreviewModalOpen, setIsPrintPreviewModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // FAQ state
  const [faqSearchQuery, setFaqSearchQuery] = useState('');
  const [faqSelectedCategory, setFaqSelectedCategory] = useState<'all' | 'ebike' | 'gate' | 'emergency'>('all');
  const [expandedFaqIds, setExpandedFaqIds] = useState<Record<string, boolean>>({
    'ebike-class': true,
    'gate-tailgating': true,
    'emergency-911-vs-gate': true
  });

  const toggleFaq = (id: string) => {
    setExpandedFaqIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const expandAllFaqs = () => {
    const allExpanded: Record<string, boolean> = {};
    faqItems.forEach(item => {
      allExpanded[item.id] = true;
    });
    setExpandedFaqIds(allExpanded);
  };

  const collapseAllFaqs = () => {
    setExpandedFaqIds({});
  };

  // E-Bike registration form state
  const [riderName, setRiderName] = useState('');
  const [parentName, setParentName] = useState('');
  const [lotNumber, setLotNumber] = useState('');
  const [bikeMake, setBikeMake] = useState('');
  const [bikeRegistered, setBikeRegistered] = useState(false);

  const boardMembers = [
    { name: "Brad Zupan", role: "President", focus: "Executive & Legal Oversight" },
    { name: "Herb Rogers", role: "Vice President", focus: "Infrastructure & Road Operations" },
    { name: "Jackie Katz", role: "Secretary", focus: "Communications & Bylaws" },
    { name: "Anthony Mansch", role: "Treasurer", focus: "Finance, Reserves & Golf Budget" },
    { name: "Tim O'Hanlon", role: "Director at Large", focus: "Lakes & Security Committee Liaison" },
  ];

  const finesSchedule = [
    { offense: "Unauthorized Fireworks Discharge", penalty: "$250 Fine", code: "LOFS Code §14.2", note: "Immediate citation to property owner lot account" },
    { offense: "Exceeding 20 MPH Speed Limit", penalty: "State Citation + Insurance Points", code: "Sheriff Radar Patrol", note: "Sheriff issues moving violations with Crown Point court dates" },
    { offense: "Gate Tailgating / Assisting Unauthorized Cars", penalty: "$150 Fine + Gate Decal Review", code: "Security Code §8.4", note: "Video-recorded at all 3 automated gate lanes" },
    { offense: "Unregistered E-Bike Operation", penalty: "Warning → $25 Fine → Suspension", code: "Youth Directive §4.1", note: "14-day amenity suspension for repeat infractions" },
    { offense: "Golf Cart Guest Lane Violation", penalty: "$50 Citation", code: "Gate Access §3.1", note: "All golf carts re-entering must check in at guest window" },
    { offense: "Unleashed Domestic Pets", penalty: "$50 Fine", code: "Animal Control §5.2", note: "Leash required at all times on common ground" },
    { offense: "E-Bike Operation on Golf Paths / Fairways", penalty: "$200 Fine + Turf Restitution", code: "Recreation Code §9.3", note: "Trespassing citation; strictly restricted to paved road shoulders" },
    { offense: "Street Parking During Snow Emergency (>2\")", penalty: "$75 Citation + Tow Risk", code: "Winter Ops §11.1", note: "Ensures unobstructed passage for community snowplows" }
  ];

  // Comprehensive FAQ list covering e-bikes, gate access, and emergency procedures
  const faqItems: FAQItem[] = [
    // ----------------------------------------------------
    // Category 1: E-Bike & Youth Regulations
    // ----------------------------------------------------
    {
      id: 'ebike-class',
      category: 'ebike',
      categoryLabel: 'E-Bike Regulations',
      codeRef: 'LOFS §4.1',
      question: 'What classes of electric bicycles (e-bikes) are legal to ride on LOFS private roads?',
      answer: 'Only Class 1 and Class 2 electric bicycles with an electric motor output of 750 Watts or less and an assisted top speed not exceeding 20 MPH are permitted on community roads.',
      bulletPoints: [
        'Class 1: Pedal-assist only up to 20 MPH — Fully Permitted.',
        'Class 2: Throttle-actuated up to 20 MPH — Fully Permitted.',
        'Class 3: Motor-assisted speeds up to 28 MPH — Strictly Banned on all LOFS streets.',
        'Electric dirt bikes (e.g., Sur-Ron, Talaria, Segway Dirt eBike) and gas-powered mini-bikes are strictly prohibited on all community streets, parks, and trails.'
      ],
      actionLabel: 'Register Your E-Bike Online',
      actionType: 'ebike-modal'
    },
    {
      id: 'ebike-helmets',
      category: 'ebike',
      categoryLabel: 'E-Bike Regulations',
      codeRef: 'POA Safety Res. #24',
      question: 'Are safety helmets mandatory for children and teenagers riding e-bikes?',
      answer: 'Yes. By official LOFS POA Board safety resolution, ANSI or CPSC-certified safety helmets are mandatory for all riders under 18 years of age operating bicycles, e-bikes, or non-motorized scooters on all community roads and common grounds.',
      bulletPoints: [
        'Riders under 18 observed without properly strapped helmets will be stopped by security patrol officers.',
        'Parents/guardians are contacted directly for safety compliance and verification.',
        'Bicycles and e-bikes must operate single-file and yield to pedestrians at all times.'
      ]
    },
    {
      id: 'ebike-decal',
      category: 'ebike',
      categoryLabel: 'E-Bike Regulations',
      codeRef: 'LOFS §4.2',
      question: 'How do residents register an e-bike, and what is the fee?',
      answer: 'E-bike registration is 100% free of charge. Every resident-owned e-bike operated within the community must be registered with the LOFS Security Department to receive an official barcode compliance decal.',
      bulletPoints: [
        'Register online via this portal or in person at the Main Gate Security office 24/7.',
        'Decals must be affixed to the front frame fork or center handlebar stem.',
        'Registration connects bike serial numbers with household lot contacts in case of accidents or recovery.'
      ],
      actionLabel: 'Open E-Bike Registration Form',
      actionType: 'ebike-modal'
    },
    {
      id: 'ebike-paths',
      category: 'ebike',
      categoryLabel: 'E-Bike Regulations',
      codeRef: 'LOFS §9.3',
      question: 'Can e-bikes or electric scooters be ridden on the 18-hole golf cart paths or lake parks?',
      answer: 'No. E-bikes, scooters, and motorized vehicles of any kind are strictly forbidden on the championship 18-hole golf cart paths, fairway corridors, athletic fields, and lake beaches.',
      bulletPoints: [
        'Golf cart paths are reserved exclusively for active golfers in authorized golf carts and grounds maintenance equipment.',
        'Riding on golf fairways or bentgrass greens will result in immediate property trespassing citations ($200 fine) plus full restitution for turf repair.',
        'E-bikes may use paved community road shoulders and designated multi-use park paths at reduced pedestrian speeds.'
      ]
    },
    {
      id: 'ebike-penalties',
      category: 'ebike',
      categoryLabel: 'E-Bike Regulations',
      codeRef: 'Enforce. Sched. B',
      question: 'What penalties apply if an e-bike is caught speeding or operated recklessly?',
      answer: 'Penalties are assessed to the homeowner household lot rather than minors directly through an escalating three-step enforcement framework.',
      bulletPoints: [
        '1st Infraction: Official written safety violation notice sent to parents/property owners.',
        '2nd Infraction: Mandatory $25 fine billed directly to the homeowner lot assessment.',
        'Repeat Infractions: $50–$100 escalating fines and an automatic 14-day suspension of household recreational amenities (pool, clubhouse, sports courts).'
      ],
      actionLabel: 'View Complete Citation Fine Schedule',
      actionTab: 'covenants'
    },
    {
      id: 'ebike-night',
      category: 'ebike',
      categoryLabel: 'E-Bike Regulations',
      codeRef: 'Indiana Code §9-21-11',
      question: 'What are the lighting and visibility requirements for riding after dusk?',
      answer: 'Indiana state traffic statute and LOFS safety bylaws require all e-bikes operated between sunset and sunrise to be equipped with active lighting.',
      bulletPoints: [
        'Front: White headlight emitting light visible from a distance of at least 500 feet.',
        'Rear: Red taillight or red reflector visible from at least 100 to 600 feet.',
        'Reflective clothing or vest is strongly urged on unlit road sections along Lake Shore Drive.'
      ]
    },

    // ----------------------------------------------------
    // Category 2: Gate Access & Decals
    // ----------------------------------------------------
    {
      id: 'gate-decals',
      category: 'gate',
      categoryLabel: 'Gate Access & Decals',
      codeRef: 'Security Directive §3.1',
      question: 'How do new residents obtain RFID vehicle barcode entry decals?',
      answer: 'New residents should visit the POA Administration Office during regular business hours (Monday–Friday, 8:00 AM – 4:00 PM) to obtain RFID barcode decals for each registered household vehicle.',
      bulletPoints: [
        'Required items: Current vehicle registration matching homeowner or approved tenant name, and valid driver\'s license.',
        'Decals are permanently affixed by office staff to the bottom driver-side corner of the windshield.',
        'Automated barcode scanning works at all three entrances: Main Gate (117th), East Gate (County Line Rd), and South Gate (SR 231).'
      ]
    },
    {
      id: 'gate-tailgating',
      category: 'gate',
      categoryLabel: 'Gate Access & Decals',
      codeRef: 'Security Code §8.4',
      question: 'What is the community policy regarding tailgating or letting cars follow behind through gate arms?',
      answer: 'Tailgating through gate arms is strictly prohibited and monitored 24/7 by high-definition optical surveillance at all three community entrances.',
      bulletPoints: [
        'Each individual vehicle must register its own scan or keypad code before passing.',
        'Piggybacking or waving unauthorized vehicles through risks gate arm mechanical damage and breaches perimeter security.',
        'Violations result in an automatic $150 security fine assessed to the offending property owner lot, plus potential gate access suspension.'
      ],
      actionLabel: 'View Gate Covenants & Fine Rules',
      actionTab: 'covenants'
    },
    {
      id: 'gate-golf-carts',
      category: 'gate',
      categoryLabel: 'Gate Access & Decals',
      codeRef: 'Gate Access §3.1',
      question: 'Can golf carts enter through the automated resident RFID gate lanes?',
      answer: 'No. When returning into LOFS via golf cart through the Main Entrance, drivers must pull through the guest lane and check in with the security guard at the booth window.',
      bulletPoints: [
        'Automated barcode vehicular lanes are calibrated for standard passenger automobiles only.',
        'Golf carts attempting to pass automated arms risk sensor failure and rapid gate arm descent.',
        'Drivers of golf carts on community roads must possess a valid state driver\'s license.'
      ]
    },
    {
      id: 'gate-guests',
      category: 'gate',
      categoryLabel: 'Gate Access & Decals',
      codeRef: 'Member Services §2.4',
      question: 'How do I pre-authorize guest, delivery, or contractor entry to avoid guard booth delays?',
      answer: 'Residents can pre-authorize visitor clearance 24/7 through the Resident Member Portal or by calling the Security Dispatch desk directly at (219) 988-2111.',
      bulletPoints: [
        'Dispatching guests in advance syncs your visitor\'s name to the guard terminal for fast clearance.',
        'Provide guest full name, expected arrival window, and preferred entrance gate.',
        'Commercial contractors must enter exclusively through the 24/7 staffed Main Gate on Lake Shore Drive.'
      ],
      actionLabel: 'Issue Guest Pass in Member Portal',
      actionType: 'member-portal'
    },
    {
      id: 'gate-malfunction',
      category: 'gate',
      categoryLabel: 'Gate Access & Decals',
      codeRef: 'Security Maint. §1.2',
      question: 'What should I do if my gate decal stops scanning or the gate arm does not rise?',
      answer: 'Do not attempt to push through or force the gate arm mechanism. Safely maneuver to the staffed Main Gate visitor lane on Lake Shore Drive.',
      bulletPoints: [
        'The on-duty security guard will verify your lot credentials and manually actuate the gate.',
        'Guard staff can inspect your barcode decal for glass tint interference, road grime, or physical damage.',
        'Replacement decals can be re-issued at the POA Office for a $5 replacement charge.'
      ]
    },
    {
      id: 'gate-contractors',
      category: 'gate',
      categoryLabel: 'Gate Access & Decals',
      codeRef: 'ACC Contractor Code §6.1',
      question: 'What hours are commercial contractors, moving trucks, and landscapers permitted to enter?',
      answer: 'Commercial contractors and construction crews are permitted entry Monday through Saturday between 7:00 AM and 7:00 PM. No commercial work is permitted on Sundays or major federal holidays without emergency POA authorization.',
      bulletPoints: [
        'All commercial vehicles exceeding two axles must enter through the Main Gate on 117th Avenue.',
        'Heavy equipment and concrete haulers must check in with dispatch for route clearance.',
        'Moving vans and freight deliveries arriving outside normal hours require 24-hour advance dispatch notice.'
      ]
    },

    // ----------------------------------------------------
    // Category 3: Emergency Procedures & Public Safety
    // ----------------------------------------------------
    {
      id: 'emergency-911-vs-gate',
      category: 'emergency',
      categoryLabel: 'Emergency & Sheriff',
      codeRef: 'Emergency Protocol §1.1',
      question: 'When should I dial 911 versus calling LOFS Security Dispatch (219) 988-2111?',
      answer: 'Always dial 911 first for immediate life-threatening medical distress, fires, crimes in progress, or domestic emergencies. Call LOFS Security Dispatch for non-emergency property issues.',
      bulletPoints: [
        'Dial 911: Heart attacks, vehicle crashes with injury, structure fires, active burglaries, or water rescues. Lake County 911 coordinates fire, EMS, and sheriff response.',
        'Dial LOFS Dispatch (219-988-2111): Gate barcode issues, guest pass authorizations, noise complaints, barking dogs, golf cart traffic inquiries, or suspicious parked vehicles.',
        'The Security Gate is staffed 24 hours a day, 365 days a year.'
      ],
      isCritical: true,
      actionLabel: 'Call LOFS Dispatch: (219) 988-2111',
      actionType: 'call-dispatch'
    },
    {
      id: 'emergency-sheriff',
      category: 'emergency',
      categoryLabel: 'Emergency & Sheriff',
      codeRef: 'Intergov. Agreement 2024-08',
      question: 'What authority do Lake County Sheriff deputies have inside our gated community?',
      answer: 'LOFS maintains a formal intergovernmental contract with the Lake County Sheriff\'s Department authorizing deputies to patrol private community streets and enforce Indiana motor vehicle laws.',
      bulletPoints: [
        'Deputies conduct mobile radar speed enforcement, stop-sign compliance checks, and DUI patrols in marked squad cars.',
        'Moving violations issued by sheriff deputies are official legal state citations.',
        'Fines and points apply directly to Indiana driving records and insurance profiles, separate from POA internal rules.'
      ]
    },
    {
      id: 'emergency-speed-limit',
      category: 'emergency',
      categoryLabel: 'Emergency & Sheriff',
      codeRef: 'LOFS Speed Code §3.1',
      question: 'What is the subdivision speed limit, and how is it enforced across 35+ miles of roads?',
      answer: 'The speed limit is 20 MPH on every road throughout Lakes of the Four Seasons, 24 hours a day.',
      bulletPoints: [
        'Enforced by LOFS Security roving patrol units equipped with calibrated radar.',
        'Lake County Sheriff cruisers patrol unpredictably during school bus hours and peak commute times.',
        'Radar speed-feedback digital signs are rotated across high-traffic community corridors to log speed data.'
      ]
    },
    {
      id: 'emergency-fireworks',
      category: 'emergency',
      categoryLabel: 'Emergency & Sheriff',
      codeRef: 'LOFS Code §14.2',
      question: 'What is the community policy regarding fireworks and open burning?',
      answer: 'Personal fireworks of all classes are strictly prohibited anywhere inside Lakes of the Four Seasons without an express POA Board permit.',
      bulletPoints: [
        'A mandatory, non-negotiable $250 fine is assessed immediately to the property owner\'s lot account for unauthorized firework discharge.',
        'This rule protects dense residential wood construction, dry lake vegetation, and veterans/pets sensitive to noise.',
        'Open burning of leaves and yard debris is also banned; please utilize the seasonal LOFS compost facility.'
      ],
      actionLabel: 'Review Fireworks Ordinance Code',
      actionTab: 'covenants'
    },
    {
      id: 'emergency-lake',
      category: 'emergency',
      categoryLabel: 'Emergency & Sheriff',
      codeRef: 'Lake Holiday Water Code §7.2',
      question: 'Who handles boat safety, wake rules, and watercraft distress on Lake Holiday?',
      answer: 'The LOFS Security Division operates a certified water safety boat patrol on Lake Holiday and secondary lakes during open watercraft season.',
      bulletPoints: [
        'Lake Holiday traffic moves in a strict counter-clockwise pattern. Speed boat hours conclude at dusk.',
        'For disabled watercraft towing or wake violations, call Security Dispatch at (219) 988-2111.',
        'For boating collisions or persons in water distress, call 911 immediately; security boat will deploy concurrently.'
      ]
    },
    {
      id: 'emergency-snow',
      category: 'emergency',
      categoryLabel: 'Emergency & Sheriff',
      codeRef: 'Winter Ops §11.1',
      question: 'What are the on-street parking rules during winter snowstorms?',
      answer: 'A mandatory street parking ban automatically takes effect whenever snow accumulation exceeds 2 inches, and remains in force until plowing is completed.',
      bulletPoints: [
        'All resident and guest vehicles must be parked fully inside driveways to allow municipal plows safe passage.',
        'Vehicles parked on roadways obstructing plows are subject to immediate $75 citation and towing at owner expense.',
        'Salt and plowing priority routes: Main entrance corridors, school bus intersections, and steep lake hill grades.'
      ]
    },
    {
      id: 'emergency-pets',
      category: 'emergency',
      categoryLabel: 'Emergency & Sheriff',
      codeRef: 'Animal Control §5.2',
      question: 'What should I do if a domestic pet is lost, found, or roaming off-leash?',
      answer: 'LOFS Security patrol vehicles are equipped with universal microchip scanners to assist in identifying and returning lost dogs and cats to resident lots.',
      bulletPoints: [
        'Contact Security Dispatch at (219) 988-2111 immediately with description and last seen location.',
        'Community leash law requires all domestic pets to be on a physical hand-held leash when on common ground.',
        'Unleashed pet violations carry a $50 fine to preserve pedestrian safety on road shoulders.'
      ]
    }
  ];

  const handleEBikeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBikeRegistered(true);
  };

  const handleCopyFaqText = () => {
    const headerText = `
================================================================================
LAKES OF THE FOUR SEASONS (LOFS) POA & SECURITY DIVISION
RESIDENT SAFETY, E-BIKE REGULATIONS & GATE ACCESS CODEX (2026 EDITION)
DOCUMENT REF: LOFS-POA-FAQ-2026 | DATE: OCTOBER 2026
EMERGENCY DISPATCH: (219) 988-2111 | POLICE / FIRE / MEDICAL: 911
================================================================================

`;
    const bodyText = faqItems.map((item, idx) => {
      const bullets = item.bulletPoints ? item.bulletPoints.map(b => `  • ${b}`).join('\n') : '';
      return `${idx + 1}. [${item.categoryLabel.toUpperCase()} - ${item.codeRef || 'LOFS'}]
QUESTION: ${item.question}
ANSWER: ${item.answer}
${bullets ? `RULES:\n${bullets}\n` : ''}`;
    }).join('\n--------------------------------------------------------------------------------\n');

    const fullExport = headerText + bodyText;
    navigator.clipboard.writeText(fullExport).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const filteredFaqs = faqItems.filter(item => {
    const matchesCategory = faqSelectedCategory === 'all' || item.category === faqSelectedCategory;
    const matchesSearch = faqSearchQuery.trim() === '' || 
      item.question.toLowerCase().includes(faqSearchQuery.toLowerCase()) || 
      item.answer.toLowerCase().includes(faqSearchQuery.toLowerCase()) ||
      (item.codeRef && item.codeRef.toLowerCase().includes(faqSearchQuery.toLowerCase())) ||
      (item.bulletPoints && item.bulletPoints.some(b => b.toLowerCase().includes(faqSearchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-[#FAF5E8] text-[#1A1A1A] min-h-screen py-6 sm:py-10 px-3 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-[1200px] mx-auto space-y-6 sm:space-y-8">
        
        {/* ===================================================================
            EXECUTIVE LETTERHEAD HEADER (Official LOFS Digital Style Guide)
            =================================================================== */}
        <div className="bg-white rounded-[14px] border border-[#9CACA7]/40 shadow-sm overflow-hidden text-[#1A1A1A] print-clean-card">
          
          {/* Top 6px Accent Bar */}
          <div className="h-1.5 w-full bg-[#6C844C]" />

          {/* Letterhead Header Bar */}
          <div className="bg-[#3C505C] text-[#FAF5E8] p-5 sm:p-7 border-b border-[#2E3F49] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-[4px] bg-[#2E3F49] text-[#F9E6BF] flex items-center justify-center font-serif font-bold text-sm border border-[#6C844C]">
                  4S
                </div>
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-white">
                  LOFS PUBLIC SAFETY &amp; POA GOVERNANCE
                </span>
                <span className="text-[10px] bg-[#6C844C] text-[#000000] font-sans font-bold px-2 py-0.5 rounded-[4px] uppercase tracking-wider hidden sm:inline-block">
                  Codified 2026
                </span>
              </div>
              <p className="eyebrow-dark text-[#F9E6BF] text-xs">
                Official Resident Safety, Youth E-Bike &amp; Perimeter Gate Security Hub
              </p>
            </div>

            {/* Quick Action Buttons: 1-Click Save PDF / Print & Copy */}
            <div className="flex flex-wrap items-center gap-2 print-hide">
              <button
                onClick={handlePrint}
                className="btn-primary-green text-xs"
                title="Print official resident safety codex or save as PDF"
              >
                <Printer className="w-4 h-4 text-[#000000] mr-1.5" />
                <span>1-Click Save as PDF</span>
              </button>

              <button
                onClick={handleCopyFaqText}
                className="bg-[#2E3F49] border border-[#6C844C] text-[#FAF5E8] px-3.5 py-2.5 rounded-[4px] font-sans font-semibold text-xs hover:bg-[#344650] transition flex items-center gap-1.5 min-h-[48px] cursor-pointer"
                title="Copy all rules and regulations to clipboard"
              >
                {copied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#6C844C]" />
                    <span>Copied Rules!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#F9E6BF]" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Meta Information Bar (Canvas Sand Letterhead Block) */}
          <div className="bg-[#FAF5E8] p-4 sm:p-5 border-b border-[#9CACA7]/30 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <span className="eyebrow-light text-[#5F5933] block">Governing Authority</span>
              <p className="font-semibold text-[#1A1A1A] mt-0.5">
                POA Board of Directors &amp; Security Division
              </p>
            </div>
            <div>
              <span className="eyebrow-light text-[#5F5933] block">Statutory Reference</span>
              <p className="font-semibold text-[#1A1A1A] mt-0.5">
                LOFS Codified Bylaws &amp; Lake County Sheriff Traffic Pact
              </p>
            </div>
            <div>
              <span className="eyebrow-light text-[#5F5933] block">Document Specification</span>
              <p className="font-mono text-[#3C505C] font-bold mt-0.5">
                REF: LOFS-POA-FAQ-2026 · V2.6
              </p>
            </div>
          </div>

          {/* Sub-Navigation Tabs Strip */}
          <div className="p-3 sm:p-4 bg-white flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 print-hide">
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => setActiveTabState('faq')} 
                className={`px-4 py-2.5 rounded-[4px] text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'faq' 
                    ? 'btn-primary-slate text-white' 
                    : 'bg-[#FAF5E8] text-[#3C505C] hover:bg-[#F0EAD6] border border-[#9CACA7]/40'
                }`}
              >
                <HelpCircle className="w-4 h-4 text-[#6C844C]" />
                <span>Safety &amp; Rules FAQ</span>
              </button>

              <button 
                onClick={() => setActiveTabState('overview')} 
                className={`px-4 py-2.5 rounded-[4px] text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'overview' 
                    ? 'btn-primary-slate text-white' 
                    : 'bg-[#FAF5E8] text-[#3C505C] hover:bg-[#F0EAD6] border border-[#9CACA7]/40'
                }`}
              >
                <Shield className="w-4 h-4 text-[#3C505C]" />
                <span>Dashboard Overview</span>
              </button>

              <button 
                onClick={() => setActiveTabState('ebike')} 
                className={`px-4 py-2.5 rounded-[4px] text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'ebike' 
                    ? 'btn-primary-slate text-white' 
                    : 'bg-[#FAF5E8] text-[#3C505C] hover:bg-[#F0EAD6] border border-[#9CACA7]/40'
                }`}
              >
                <Bike className="w-4 h-4 text-[#6C844C]" />
                <span>E-Bike &amp; Youth Rules</span>
              </button>

              <button 
                onClick={() => setActiveTabState('covenants')} 
                className={`px-4 py-2.5 rounded-[4px] text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'covenants' 
                    ? 'btn-primary-slate text-white' 
                    : 'bg-[#FAF5E8] text-[#3C505C] hover:bg-[#F0EAD6] border border-[#9CACA7]/40'
                }`}
              >
                <FileText className="w-4 h-4 text-[#3C505C]" />
                <span>Fine Schedule &amp; Bylaws</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-gray-500 hidden md:inline">Need immediate help?</span>
              <a
                href="tel:2199882111"
                className="bg-[#2E3F49] text-[#FAF5E8] hover:bg-[#3C505C] px-3 py-1.5 rounded-[4px] font-bold text-xs flex items-center gap-1 transition"
              >
                <Phone className="w-3.5 h-3.5 text-[#6C844C]" />
                <span>Gate: (219) 988-2111</span>
              </a>
            </div>
          </div>
        </div>

        {/* ===================================================================
            TAB 1: COMPREHENSIVE RESIDENT SAFETY, E-BIKE & GATE FAQ
            =================================================================== */}
        {activeTab === 'faq' && (
          <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
            
            {/* Search, Filter & Quick-Expand Control Panel */}
            <div className="card-light-feature space-y-4 print-hide">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-[#9CACA7]/30">
                <div>
                  <span className="eyebrow-light text-[#5F5933]">Direct Knowledge Directory</span>
                  <h2 className="font-serif text-2xl font-bold text-[#3C505C] mt-0.5">
                    Frequently Asked Questions &amp; Enforcement Rules
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={expandAllFaqs}
                    className="bg-[#FAF5E8] hover:bg-[#F0EAD6] text-[#3C505C] border border-[#9CACA7]/40 text-xs font-bold px-3 py-2 rounded-[4px] transition cursor-pointer"
                  >
                    Expand All
                  </button>
                  <button
                    onClick={collapseAllFaqs}
                    className="bg-[#FAF5E8] hover:bg-[#F0EAD6] text-[#3C505C] border border-[#9CACA7]/40 text-xs font-bold px-3 py-2 rounded-[4px] transition cursor-pointer"
                  >
                    Collapse All
                  </button>
                  <button
                    onClick={() => setIsEBikeModalOpen(true)}
                    className="btn-primary-green text-xs"
                  >
                    <Bike className="w-3.5 h-3.5 mr-1" />
                    <span>Register E-Bike</span>
                  </button>
                </div>
              </div>

              {/* Live Search Input */}
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={faqSearchQuery}
                  onChange={(e) => setFaqSearchQuery(e.target.value)}
                  placeholder="Search FAQ regulations (e.g., e-bike speed, helmets, gate tailgating, 911 vs dispatch, sheriff tickets, golf paths, fireworks)..."
                  className="w-full bg-[#FAF5E8]/60 border border-[#9CACA7] rounded-[6px] pl-10 pr-10 py-2.5 text-sm text-[#1A1A1A] placeholder-gray-500 focus:outline-none focus:border-[#3C505C] focus:bg-white transition"
                />
                {faqSearchQuery && (
                  <button
                    onClick={() => setFaqSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 text-xs p-1 cursor-pointer"
                    aria-label="Clear Search"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Category Filter Buttons (Official Palette Styling) */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-gray-600 font-bold uppercase tracking-wider text-[11px] mr-1">
                    Filter by Subject:
                  </span>
                  
                  <button
                    onClick={() => setFaqSelectedCategory('all')}
                    className={`px-3 py-1.5 rounded-[4px] font-bold uppercase text-[11px] tracking-wider transition cursor-pointer ${
                      faqSelectedCategory === 'all'
                        ? 'bg-[#3C505C] text-white shadow-xs'
                        : 'bg-[#FAF5E8] text-[#3C505C] hover:bg-[#F0EAD6] border border-[#9CACA7]/40'
                    }`}
                  >
                    All Questions ({faqItems.length})
                  </button>

                  <button
                    onClick={() => setFaqSelectedCategory('ebike')}
                    className={`px-3 py-1.5 rounded-[4px] font-bold uppercase text-[11px] tracking-wider transition cursor-pointer flex items-center gap-1 ${
                      faqSelectedCategory === 'ebike'
                        ? 'bg-[#6C844C] text-[#000000] shadow-xs'
                        : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200'
                    }`}
                  >
                    <Bike className="w-3.5 h-3.5" />
                    <span>E-Bikes &amp; Youth ({faqItems.filter(f => f.category === 'ebike').length})</span>
                  </button>

                  <button
                    onClick={() => setFaqSelectedCategory('gate')}
                    className={`px-3 py-1.5 rounded-[4px] font-bold uppercase text-[11px] tracking-wider transition cursor-pointer flex items-center gap-1 ${
                      faqSelectedCategory === 'gate'
                        ? 'bg-[#2E3F49] text-white shadow-xs'
                        : 'bg-blue-50 text-blue-900 hover:bg-blue-100 border border-blue-200'
                    }`}
                  >
                    <Car className="w-3.5 h-3.5" />
                    <span>Gate Access &amp; Decals ({faqItems.filter(f => f.category === 'gate').length})</span>
                  </button>

                  <button
                    onClick={() => setFaqSelectedCategory('emergency')}
                    className={`px-3 py-1.5 rounded-[4px] font-bold uppercase text-[11px] tracking-wider transition cursor-pointer flex items-center gap-1 ${
                      faqSelectedCategory === 'emergency'
                        ? 'bg-[#B91C1C] text-white shadow-xs'
                        : 'bg-red-50 text-red-900 hover:bg-red-100 border border-red-200'
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Emergency &amp; Sheriff ({faqItems.filter(f => f.category === 'emergency').length})</span>
                  </button>
                </div>

                <span className="text-gray-500 font-mono text-[11px]">
                  Showing {filteredFaqs.length} of {faqItems.length} codified entries
                </span>
              </div>
            </div>

            {/* Official Callout: Emergency Hotline Matrix */}
            <div className="lofs-callout grid grid-cols-1 md:grid-cols-3 gap-4 text-xs border-l-4 border-[#6C844C] bg-[#FAF5E8] shadow-xs">
              <div className="space-y-1">
                <span className="font-bold text-red-800 uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-red-700 shrink-0" />
                  Life-Threatening Emergency:
                </span>
                <p className="text-gray-700">
                  Dial <strong>911</strong> immediately. Lake &amp; Porter County 911 dispatch handles medical distress, structure fires, active crime &amp; lake rescues.
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-[#3C505C] uppercase tracking-wider flex items-center gap-1.5">
                  <Phone className="w-4 h-4 text-[#6C844C] shrink-0" />
                  24/7 Security Gate Dispatch:
                </span>
                <p className="text-gray-700">
                  Call <a href="tel:2199882111" className="font-mono font-bold text-[#3C505C] hover:underline">(219) 988-2111</a> for visitor clearance, gate barcode issues, noise complaints &amp; patrol assistance.
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-bold text-[#5F5933] uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#5F5933] shrink-0" />
                  POA Office Administration:
                </span>
                <p className="text-gray-700">
                  Call <a href={`tel:${COURSE_INFO.phoneMainPOA}`} className="font-mono font-bold text-[#5F5933] hover:underline">(219) 988-2581</a> (Mon–Fri 8am–4pm) for RFID vehicle window decals &amp; dues.
                </p>
              </div>
            </div>

            {/* Accordion List of FAQ Questions */}
            {filteredFaqs.length > 0 ? (
              <div className="space-y-3.5">
                {filteredFaqs.map((faq) => {
                  const isExpanded = !!expandedFaqIds[faq.id];
                  return (
                    <div
                      key={faq.id}
                      className={`bg-white rounded-[14px] border transition-all duration-200 overflow-hidden shadow-xs ${
                        isExpanded 
                          ? 'border-2 border-[#6C844C] ring-2 ring-[#6C844C]/15' 
                          : 'border-[#9CACA7]/50 hover:border-[#3C505C]/70'
                      }`}
                    >
                      {/* Accordion Header */}
                      <button
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {/* Category Pill */}
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-[4px] ${
                                faq.category === 'ebike'
                                  ? 'bg-[#6C844C]/15 text-[#374923] border border-[#6C844C]/30'
                                  : faq.category === 'gate'
                                  ? 'bg-[#3C505C]/15 text-[#2E3F49] border border-[#3C505C]/30'
                                  : 'bg-red-100 text-red-900 border border-red-200'
                              }`}
                            >
                              {faq.categoryLabel}
                            </span>

                            {/* Official Code Reference Pill */}
                            {faq.codeRef && (
                              <span className="text-[10px] font-mono font-bold text-[#5F5933] bg-[#FAF5E8] border border-[#9CACA7]/40 px-2 py-0.5 rounded-[4px]">
                                {faq.codeRef}
                              </span>
                            )}

                            {faq.isCritical && (
                              <span className="text-[10px] font-bold text-red-700 bg-red-100 px-1.5 py-0.5 rounded-[4px] uppercase tracking-wider">
                                Urgent Safety Protocol
                              </span>
                            )}
                          </div>

                          <h3 className="font-serif text-base sm:text-lg font-bold text-[#3C505C] leading-snug">
                            {faq.question}
                          </h3>
                        </div>

                        <div className="p-1 rounded-[4px] bg-[#FAF5E8] text-[#3C505C] mt-1 shrink-0 border border-[#9CACA7]/40">
                          {isExpanded ? <ChevronUp className="w-5 h-5 text-[#6C844C]" /> : <ChevronDown className="w-5 h-5" />}
                        </div>
                      </button>

                      {/* Accordion Body */}
                      {isExpanded && (
                        <div className="px-4 pb-5 sm:px-6 pt-0 border-t border-[#9CACA7]/20 animate-in fade-in duration-150">
                          <div className="pt-3 text-xs sm:text-sm text-[#1A1A1A] leading-relaxed space-y-3">
                            <p className="font-medium text-gray-800">
                              {faq.answer}
                            </p>

                            {/* Detailed Rule Bullet Points Container (PDF Callout Standard) */}
                            {faq.bulletPoints && (
                              <div className="lofs-callout space-y-1.5 text-xs">
                                <span className="font-bold text-[#3C505C] block uppercase tracking-wider text-[11px]">
                                  Key Compliance Directives:
                                </span>
                                {faq.bulletPoints.map((point, pIdx) => (
                                  <div key={pIdx} className="flex items-start gap-2 text-gray-800">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#6C844C] shrink-0 mt-0.5" />
                                    <span>{point}</span>
                                  </div>
                                ))}
                              </div>
                            )}

                            {/* Interactive Action Hook */}
                            {faq.actionLabel && (
                              <div className="pt-1">
                                <button
                                  onClick={() => {
                                    if (faq.actionType === 'ebike-modal') {
                                      setIsEBikeModalOpen(true);
                                    } else if (faq.actionType === 'covenants-modal') {
                                      setIsCovenantsModalOpen(true);
                                    } else if (faq.actionType === 'member-portal' && onOpenMemberPortal) {
                                      onOpenMemberPortal();
                                    } else if (faq.actionType === 'call-dispatch') {
                                      window.location.href = 'tel:2199882111';
                                    } else if (faq.actionTab) {
                                      setActiveTabState(faq.actionTab);
                                    }
                                  }}
                                  className="text-xs font-bold text-[#3C505C] hover:text-[#6C844C] flex items-center gap-1.5 hover:underline cursor-pointer"
                                >
                                  <span>{faq.actionLabel}</span>
                                  <span>&rarr;</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="card-light-feature text-center py-10 space-y-3">
                <Search className="w-8 h-8 text-gray-400 mx-auto" />
                <h4 className="font-serif text-lg font-bold text-[#3C505C]">
                  No Regulations Matched "{faqSearchQuery}"
                </h4>
                <p className="text-xs text-gray-600 max-w-md mx-auto">
                  Try searching for keywords such as "helmet", "speed", "guest pass", "sheriff", "decal", or "patrol".
                </p>
                <button
                  onClick={() => {
                    setFaqSearchQuery('');
                    setFaqSelectedCategory('all');
                  }}
                  className="btn-primary-slate text-xs"
                >
                  Reset FAQ Filter
                </button>
              </div>
            )}

            {/* Dark Accent Section: Direct Resident Safety Inquiries */}
            <div className="container-dark-accent flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-sm">
              <div className="space-y-1.5">
                <span className="eyebrow-dark text-[#F9E6BF] block">
                  Official Security Division Support
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  Have a Safety Concern or Unlisted Regulation Question?
                </h3>
                <p className="text-xs text-[#F9E6BF]/90 max-w-xl">
                  Contact on-duty Security Dispatch for 24/7 gate and patrol assistance, or reach the POA Administration Office during weekday business hours.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="tel:2199882111"
                  className="btn-primary-green text-xs whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 mr-1" />
                  <span>Call Security: (219) 988-2111</span>
                </a>
                <a
                  href={`tel:${COURSE_INFO.phoneMainPOA}`}
                  className="btn-secondary-ghost text-xs whitespace-nowrap"
                >
                  <span>POA Office: (219) 988-2581</span>
                </a>
              </div>
            </div>

          </div>
        )}

        {/* ===================================================================
            TAB 2: DASHBOARD OVERVIEW (Styled to PDF Guidelines)
            =================================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-200">
            
            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="card-light-feature">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="eyebrow-light text-[#5F5933] block">Community Speed Limit</span>
                    <h3 className="text-3xl font-bold font-serif mt-1 text-[#3C505C]">20 MPH</h3>
                  </div>
                  <div className="p-2.5 bg-red-50 text-red-700 rounded-[4px] border border-red-200">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-xs text-red-700 mt-3 font-bold">
                  Strictly enforced via Sheriff mobile radar
                </p>
              </div>

              <div className="card-light-feature">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="eyebrow-light text-[#5F5933] block">Security Gate Line</span>
                    <a href="tel:2199882111" className="text-xl font-bold font-mono mt-1 text-[#3C505C] hover:text-[#6C844C] block">
                      (219) 988-2111
                    </a>
                  </div>
                  <div className="p-2.5 bg-[#6C844C]/15 text-[#374923] rounded-[4px] border border-[#6C844C]/30">
                    <Shield className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-xs text-gray-600 mt-3 font-medium">
                  Staffed 24/7 for gate dispatch &amp; road patrol
                </p>
              </div>

              <div className="card-light-feature">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="eyebrow-light text-[#5F5933] block">Board Election Seats</span>
                    <h3 className="text-3xl font-bold font-serif mt-1 text-[#3C505C]">3 of 5</h3>
                  </div>
                  <div className="p-2.5 bg-blue-50 text-blue-700 rounded-[4px] border border-blue-200">
                    <Users className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-xs text-[#3C505C] mt-3 font-semibold">
                  2026 Biennial Homeowner Election Cycle
                </p>
              </div>

              <div className="card-light-feature">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="eyebrow-light text-[#5F5933] block">Fireworks Fine Policy</span>
                    <h3 className="text-3xl font-bold font-serif mt-1 text-[#3C505C]">$250</h3>
                  </div>
                  <div className="p-2.5 bg-amber-50 text-amber-700 rounded-[4px] border border-amber-200">
                    <Flame className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-xs text-amber-800 mt-3 font-semibold">
                  Immediate lot citation for personal discharge
                </p>
              </div>
            </div>

            {/* Board Leadership & Sheriff Pact Information */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
              
              <div className="lg:col-span-7 card-light-feature space-y-5">
                <div>
                  <span className="eyebrow-light text-[#5F5933] block">Elected Governance</span>
                  <h3 className="font-serif text-xl font-bold text-[#3C505C]">
                    POA Board of Directors &amp; Leadership
                  </h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    Official monthly trustee meetings held 3rd Monday at 7:00 PM in the Clubhouse Ballroom.
                  </p>
                </div>

                <div className="container-dark-accent space-y-2">
                  <div className="flex items-center space-x-2 text-[#F9E6BF] font-bold text-xs uppercase tracking-wider">
                    <Shield className="w-4 h-4 text-[#6C844C]" />
                    <span>Lake County Sheriff Enforcement Partnership</span>
                  </div>
                  <p className="text-xs text-[#FAF5E8] leading-relaxed">
                    Under Indiana intergovernmental agreement, marked Lake County Sheriff cruisers actively patrol private community roads to enforce Indiana Title 9 motor vehicle laws. Violations carry state moving ticket points and court appearances.
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-[#3C505C] uppercase tracking-wider">
                      Current Board Trustees
                    </h4>
                    <span className="text-xs text-[#5F5933] font-bold">5 Homeowner Members</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {boardMembers.map((member, i) => (
                      <div key={i} className="p-3 bg-[#FAF5E8] rounded-[6px] border border-[#9CACA7]/40">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#1A1A1A]">{member.name}</span>
                          <span className="text-[10px] font-bold text-[#3C505C] bg-white px-2 py-0.5 rounded-[4px] border border-[#9CACA7]/40">
                            {member.role}
                          </span>
                        </div>
                        <span className="text-[11px] text-gray-600 mt-1 block">{member.focus}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Gate Access Summary Column */}
              <div className="lg:col-span-5 card-light-feature space-y-5 flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <span className="eyebrow-light text-[#5F5933] block">Perimeter Security</span>
                    <h3 className="font-serif text-xl font-bold text-[#3C505C]">
                      Gate Protocols &amp; Access Reminders
                    </h3>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-[6px] bg-red-50/70 border border-red-200 text-red-900 space-y-1">
                      <span className="font-bold block text-xs flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-700" />
                        Zero-Tolerance Anti-Tailgating ($150 Fine)
                      </span>
                      <p className="text-gray-700 leading-relaxed text-[11px]">
                        Allowing unrecognized vehicles to piggyback behind you breaches subdivision security. Each vehicle must register its own scan.
                      </p>
                    </div>

                    <div className="p-3 rounded-[6px] bg-[#FAF5E8] border border-[#9CACA7]/40 text-[#1A1A1A] space-y-1">
                      <span className="font-bold block text-xs flex items-center gap-1.5 text-[#3C505C]">
                        <CheckCircle className="w-3.5 h-3.5 text-[#6C844C]" />
                        Golf Cart Guest Lane Procedure
                      </span>
                      <p className="text-gray-700 leading-relaxed text-[11px]">
                        Golf carts re-entering LOFS must pull through the staffed guest lane on Lake Shore Drive to check in with the guard window.
                      </p>
                    </div>

                    <div className="p-3 rounded-[6px] bg-[#FAF5E8] border border-[#9CACA7]/40 text-[#1A1A1A] space-y-1">
                      <span className="font-bold block text-xs flex items-center gap-1.5 text-[#3C505C]">
                        <Lock className="w-3.5 h-3.5 text-[#6C844C]" />
                        Windshield Barcode Decals
                      </span>
                      <p className="text-gray-700 leading-relaxed text-[11px]">
                        Issued free at the POA Office with vehicle registration and driver's license proof.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 space-y-2">
                  <button 
                    onClick={() => setIsCovenantsModalOpen(true)}
                    className="w-full btn-primary-slate text-xs"
                  >
                    <FileText className="w-4 h-4 mr-1.5" />
                    <span>View Codified Restrictive Covenants</span>
                  </button>

                  {onOpenMemberPortal && (
                    <button
                      onClick={onOpenMemberPortal}
                      className="w-full bg-[#FAF5E8] hover:bg-[#F0EAD6] text-[#3C505C] border border-[#9CACA7]/50 py-2.5 rounded-[4px] font-bold text-xs uppercase tracking-wider transition text-center cursor-pointer"
                    >
                      Issue Guest Gate Pass in Portal &rarr;
                    </button>
                  )}
                </div>
              </div>

            </div>

            {/* Community Amenities & Lakes Photo Spotlight */}
            <div className="card-light-feature space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#9CACA7]/30">
                <div>
                  <span className="eyebrow-light text-[#5F5933] block">Community Natural Assets</span>
                  <h3 className="font-serif text-xl font-bold text-[#3C505C]">
                    LOFS Lakes, Beaches &amp; Recreation Grounds
                  </h3>
                </div>
                <span className="text-xs text-gray-500 font-medium">
                  Protected &amp; patrolled by LOFS Security Division
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-3 bg-[#FAF5E8] rounded-[10px] border border-[#9CACA7]/40 space-y-3">
                  <div className="relative aspect-video rounded-[8px] overflow-hidden bg-black/5">
                    <img
                      src="./images/lofs_holiday_beach_1791653882540.jpg"
                      alt="Lake Holiday Sandy Beach and Marina"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = './images/lofs_holiday_beach_1791653882540.jpg';
                      }}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white bg-[#3C505C]/90 px-2 py-0.5 rounded-[4px] uppercase">
                      Lake Holiday Beach
                    </span>
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#3C505C]">
                      Swimming Beach &amp; Watercraft Launches
                    </h4>
                    <p className="text-xs text-gray-700 leading-relaxed mt-1">
                      White sand swimming beach, roped swim buoys, kayak/paddleboard staging, and private boat launch access for registered residents.
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-[#FAF5E8] rounded-[10px] border border-[#9CACA7]/40 space-y-3">
                  <div className="relative aspect-video rounded-[8px] overflow-hidden bg-black/5">
                    <img
                      src="./images/lofs_lake_fountain_1791653902296.jpg"
                      alt="Serene Lake Fountain and Fishing Pier"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = './images/lofs_lake_fountain_1791653902296.jpg';
                      }}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white bg-[#3C505C]/90 px-2 py-0.5 rounded-[4px] uppercase">
                      Lake Conservation
                    </span>
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-base text-[#3C505C]">
                      Aerating Fountains &amp; Community Fishing Docks
                    </h4>
                    <p className="text-xs text-gray-700 leading-relaxed mt-1">
                      Continuous water aeration systems, catch-and-release fishing piers, and peaceful waterfowl preserves across community retaining basins.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ===================================================================
            TAB 3: E-BIKE & YOUTH RULES FOCUS
            =================================================================== */}
        {activeTab === 'ebike' && (
          <div className="card-light-feature space-y-6 sm:space-y-8 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#9CACA7]/30">
              <div>
                <span className="eyebrow-light text-[#5F5933] block">HOA Compliance Framework</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3C505C] mt-0.5">
                  E-Bike &amp; Youth Rider Enforcement Protocol
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm mt-1 max-w-2xl">
                  Structured community regulations designed to prevent high-speed collisions, protect pedestrians, and ensure orderly operation on private roads.
                </p>
              </div>

              <button
                onClick={() => setIsEBikeModalOpen(true)}
                className="btn-primary-green text-xs"
              >
                <Bike className="w-4 h-4 mr-1.5" />
                <span>Register E-Bike Now</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="p-5 rounded-[10px] bg-[#FAF5E8] border border-[#9CACA7]/40 space-y-2.5">
                <div className="w-8 h-8 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <h3 className="font-serif font-bold text-base text-[#3C505C]">
                  Mandatory Barcode Decals
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed">
                  Every resident e-bike ridden on community roads must display an official registered barcode decal. Decals are free and connect bike serial numbers to household contact numbers.
                </p>
              </div>

              <div className="p-5 rounded-[10px] bg-[#FAF5E8] border border-[#9CACA7]/40 space-y-2.5">
                <div className="w-8 h-8 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <h3 className="font-serif font-bold text-base text-[#3C505C]">
                  Escalating Household Citations
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed">
                  Citations are billed to homeowner lot assessments rather than juveniles directly: 1st warning notice → $25 initial fine → 14-day amenity and pool suspension for repeat violations.
                </p>
              </div>

              <div className="p-5 rounded-[10px] bg-[#FAF5E8] border border-[#9CACA7]/40 space-y-2.5">
                <div className="w-8 h-8 rounded-[4px] bg-[#3C505C] text-[#F9E6BF] flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <h3 className="font-serif font-bold text-base text-[#3C505C]">
                  Strict Golf Turf Prohibition
                </h3>
                <p className="text-xs text-gray-700 leading-relaxed">
                  E-bikes and scooters are strictly prohibited on the 18-hole golf cart paths, greens, fairways, and lake beaches. Trespassing citations carry $200 penalties and repair restitution.
                </p>
              </div>
            </div>

            {/* Quick Summary Grid */}
            <div className="lofs-callout space-y-3">
              <h4 className="font-bold text-sm text-[#3C505C] uppercase tracking-wider flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#6C844C]" />
                <span>LOFS Youth E-Bike Rules at a Glance</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-gray-800">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6C844C] shrink-0" />
                  <span>Maximum assisted speed on subdivision roads: 20 MPH</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6C844C] shrink-0" />
                  <span>ANSI/CPSC helmets mandatory for all riders under 18</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6C844C] shrink-0" />
                  <span>White headlight (500ft) and rear red light/reflector after dusk</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#6C844C] shrink-0" />
                  <span>Class 3 (28 MPH) and electric dirt bikes (Sur-Ron/Talaria) strictly banned</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            TAB 4: FINE SCHEDULE & COVENANTS TABLE
            =================================================================== */}
        {activeTab === 'covenants' && (
          <div className="card-light-feature space-y-6 sm:space-y-8 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#9CACA7]/30">
              <div>
                <span className="eyebrow-light text-[#5F5933] block">Legal Code of Regulations</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#3C505C] mt-0.5">
                  LOFS POA Citation &amp; Fine Schedule
                </h2>
                <p className="text-gray-600 text-xs sm:text-sm mt-1 max-w-2xl">
                  Codified penalties enforced across all 35+ miles of private roads and common grounds by POA Security and Lake County Sheriff deputies.
                </p>
              </div>

              <button
                onClick={() => setIsCovenantsModalOpen(true)}
                className="btn-primary-slate text-xs"
              >
                <Download className="w-4 h-4 mr-1.5 text-[#F9E6BF]" />
                <span>Download Bylaws Codex</span>
              </button>
            </div>

            <div className="border border-[#9CACA7]/40 rounded-[8px] overflow-hidden text-xs">
              <div className="bg-[#3C505C] text-[#FAF5E8] px-4 py-3 grid grid-cols-12 font-bold uppercase tracking-wider text-[11px]">
                <span className="col-span-4">Offense / Violation</span>
                <span className="col-span-3 text-[#F9E6BF]">Penalty / Fine</span>
                <span className="col-span-2">Code Section</span>
                <span className="col-span-3">Enforcement Protocol</span>
              </div>
              <div className="divide-y divide-[#9CACA7]/20 bg-white">
                {finesSchedule.map((fine, idx) => (
                  <div key={idx} className="px-4 py-3.5 grid grid-cols-12 items-center hover:bg-[#FAF5E8]/60 transition">
                    <div className="col-span-4 font-bold text-[#1A1A1A]">
                      {fine.offense}
                    </div>
                    <div className="col-span-3 font-bold text-red-800">
                      {fine.penalty}
                    </div>
                    <div className="col-span-2 font-mono text-[#5F5933] font-semibold text-[11px]">
                      {fine.code}
                    </div>
                    <div className="col-span-3 text-gray-700 text-[11px]">
                      {fine.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* =====================================================================
          MODAL 1: Interactive E-Bike Permit Registration Form
          ===================================================================== */}
      {isEBikeModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#FAF5E8] text-[#1A1A1A] rounded-[14px] max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border-2 border-[#6C844C] flex flex-col">
            <div className="bg-[#3C505C] text-[#FAF5E8] p-5 flex items-start justify-between border-b border-[#2E3F49]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[4px] bg-[#6C844C] text-[#000000] flex items-center justify-center font-bold text-lg">
                  <Bike className="w-5 h-5 text-[#000000]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#F9E6BF]">Public Safety Division</span>
                  <h3 className="text-xl font-bold font-serif text-white">Resident E-Bike Permit Registry</h3>
                </div>
              </div>
              <button 
                onClick={() => {
                  setIsEBikeModalOpen(false);
                  setBikeRegistered(false);
                }}
                className="p-1.5 rounded-[4px] text-gray-300 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 flex-1">
              {!bikeRegistered ? (
                <form onSubmit={handleEBikeSubmit} className="space-y-3.5 text-xs">
                  <p className="text-gray-700 leading-relaxed">
                    Registering your household e-bike ensures compliance with the 2026 LOFS Youth Directive and prevents impounding. Your compliance decal will be waiting at the Main Gate Security window within 24 hours.
                  </p>

                  <div>
                    <label className="block font-bold text-[#3C505C] uppercase mb-1">Rider Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Dylan Miller"
                      value={riderName}
                      onChange={(e) => setRiderName(e.target.value)}
                      className="w-full bg-white border border-[#9CACA7] rounded-[4px] px-3 py-2 text-sm focus:outline-none focus:border-[#3C505C]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-[#3C505C] uppercase mb-1">Parent / Guardian Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Susan Miller"
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        className="w-full bg-white border border-[#9CACA7] rounded-[4px] px-3 py-2 text-sm focus:outline-none focus:border-[#3C505C]"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-[#3C505C] uppercase mb-1">LOFS Lot #</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Lot 4821"
                        value={lotNumber}
                        onChange={(e) => setLotNumber(e.target.value)}
                        className="w-full bg-white border border-[#9CACA7] rounded-[4px] px-3 py-2 text-sm focus:outline-none focus:border-[#3C505C]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-[#3C505C] uppercase mb-1">E-Bike Make / Model / Serial #</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., RadRover 6 Plus (Serial: W1298481)"
                      value={bikeMake}
                      onChange={(e) => setBikeMake(e.target.value)}
                      className="w-full bg-white border border-[#9CACA7] rounded-[4px] px-3 py-2 text-sm focus:outline-none focus:border-[#3C505C]"
                    />
                  </div>

                  <div className="lofs-callout space-y-1">
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" required className="mt-0.5 rounded text-[#6C844C]" />
                      <span className="text-gray-800 text-[11px] leading-tight">
                        I certify this e-bike obeys the 20 MPH community speed limit, will not be ridden on golf cart paths, and all riders under 18 will wear an ANSI/CPSC certified helmet.
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary-green min-h-[48px]"
                  >
                    Submit Registration &amp; Request Decal
                  </button>
                </form>
              ) : (
                <div className="text-center py-5 space-y-3">
                  <div className="w-12 h-12 bg-emerald-100 text-[#6C844C] rounded-full mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif font-bold text-lg text-[#3C505C]">
                    E-Bike Permit Registered
                  </h4>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    Registration confirmed for <strong>{riderName}</strong> ({bikeMake}). Permit sticker <strong>#EBIKE-{Math.floor(1000 + Math.random() * 9000)}</strong> will be waiting at the Main Gate window.
                  </p>
                  <button
                    onClick={() => {
                      setIsEBikeModalOpen(false);
                      setBikeRegistered(false);
                    }}
                    className="btn-primary-slate text-xs"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: Full Covenants & Restrictive Bylaws Viewer
          ===================================================================== */}
      {isCovenantsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#FAF5E8] text-[#1A1A1A] rounded-[14px] max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border-2 border-[#6C844C] flex flex-col">
            <div className="bg-[#3C505C] text-[#FAF5E8] p-5 flex items-start justify-between border-b border-[#2E3F49]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-[4px] bg-[#6C844C] text-[#000000] flex items-center justify-center font-bold text-lg">
                  <FileText className="w-5 h-5 text-[#000000]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#F9E6BF]">Official Legal Documents</span>
                  <h3 className="text-xl font-bold font-serif text-white">LOFS Codified Covenants &amp; Bylaws</h3>
                </div>
              </div>
              <button 
                onClick={() => setIsCovenantsModalOpen(false)}
                className="p-1.5 rounded-[4px] text-gray-300 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 flex-1 text-xs">
              <div className="bg-white p-4 rounded-[8px] border border-[#9CACA7]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
                <div>
                  <div className="font-serif font-bold text-sm text-[#3C505C]">
                    Master Restrictive Covenants &amp; Fine Codex (2026 Edition)
                  </div>
                  <div className="text-gray-600 mt-0.5">
                    Includes Sheriff enforcement pact, youth directives, and lake navigation rules.
                  </div>
                </div>
                <button
                  onClick={() => {
                    const blob = new Blob([`Lakes of the Four Seasons Property Owners Association
Master Restrictive Covenants & Safety Codex (Codified 2026)

Article I: Organization & Common Properties
Article II: Private Roads & 20 MPH Speed Limit (Lake County Sheriff Traffic Pact)
Article III: Gate Access, Barcode RFID Decals & $150 Tailgating Fine
Article IV: E-Bike Regulations (Class 1 & 2 only, Mandatory Helmets under 18)
Article V: Lake Holiday Watercraft Safety & Boating Hours
Article VI: Fireworks Ordinance ($250 Lot Citation)
Article VII: Winter Snow Emergencies & Street Parking Restrictions`], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = 'LOFS-Covenants-and-Bylaws-2026.txt';
                    a.click();
                  }}
                  className="btn-primary-green text-xs whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 mr-1" />
                  <span>Download Text Codex</span>
                </button>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 bg-white rounded-[6px] border border-[#9CACA7]/40">
                  <div className="font-bold text-[#3C505C] text-sm">Article III — Private Roads &amp; Sheriff Enforcement</div>
                  <p className="text-gray-700 mt-1 leading-relaxed">
                    20 MPH speed limit on all community roads. Marked Lake County Sheriff units issue legally binding state traffic tickets. Unregistered motorized ATVs and dirt bikes are strictly prohibited.
                  </p>
                </div>

                <div className="p-3.5 bg-white rounded-[6px] border border-[#9CACA7]/40">
                  <div className="font-bold text-[#3C505C] text-sm">Article VIII — Gated Perimeter &amp; Tailgating</div>
                  <p className="text-gray-700 mt-1 leading-relaxed">
                    Passing gate arms without scanning, piggybacking, or waving unrecognized vehicles into the subdivision incurs an automatic $150 fine and entry decal suspension.
                  </p>
                </div>

                <div className="p-3.5 bg-white rounded-[6px] border border-[#9CACA7]/40">
                  <div className="font-bold text-[#3C505C] text-sm">Article XIV — Environmental Peace &amp; Fireworks</div>
                  <p className="text-gray-700 mt-1 leading-relaxed">
                    Personal fireworks are strictly prohibited at all times. A non-negotiable $250 fine is assessed to property owner lot accounts for unauthorized discharges to protect residential homes and pets.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF5E8] border-t border-[#9CACA7]/30 px-6 py-3.5 flex justify-between items-center text-xs text-gray-600">
              <span>Lakes of the Four Seasons POA · Crown Point, Indiana</span>
              <button 
                onClick={() => setIsCovenantsModalOpen(false)}
                className="btn-primary-slate text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
