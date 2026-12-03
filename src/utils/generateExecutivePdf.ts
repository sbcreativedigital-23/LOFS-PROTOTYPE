import { jsPDF } from 'jspdf';
import { COURSE_INFO, STUDIO_INFO } from '../data/golfData';

export const generateExecutiveProjectBriefPdf = (): void => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 40;
  const contentWidth = pageWidth - (margin * 2);

  // Palette constants (Official LOFS Digital Style Guide)
  const cForest = [60, 80, 92];       // #3C505C Deep Slate Lake
  const cEmerald = [46, 63, 73];      // #2E3F49 Dark Slate
  
  // Dynamic Accent: Reads from active CSS theme (--theme-accent-rgb), defaults to Deep Slate Lake Blue #3C505C
  let cAccent = [60, 80, 92]; // [60, 80, 92] Deep Slate Lake Blue
  try {
    if (typeof window !== 'undefined') {
      const rgbStr = getComputedStyle(document.documentElement).getPropertyValue('--theme-accent-rgb').trim();
      if (rgbStr) {
        const parts = rgbStr.split(',').map(n => parseInt(n.trim(), 10));
        if (parts.length === 3 && !parts.some(isNaN)) {
          cAccent = [parts[0], parts[1], parts[2]];
        }
      }
    }
  } catch {
    // fallback to Deep Slate Lake Blue
  }

  const cCharcoal = [26, 26, 26];    // #1A1A1A Dark Charcoal
  const cGray = [90, 90, 90];        // #5A5A5A Mid Gray
  const cLightBg = [250, 245, 232];  // #FAF5E8 Canvas Sand

  let y = margin;

  // --- PAGE 1: EXECUTIVE BRIEF & STRATEGIC CONTEXT ---

  // Top Accent Bar
  doc.setFillColor(cAccent[0], cAccent[1], cAccent[2]);
  doc.rect(0, 0, pageWidth, 6, 'F');

  // Header Banner
  doc.setFillColor(cForest[0], cForest[1], cForest[2]);
  doc.rect(margin, y, contentWidth, 75, 'F');

  // Header Text
  doc.setTextColor(cAccent[0], cAccent[1], cAccent[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('LAKES OF THE FOUR SEASONS GOLF CLUB  ·  EXECUTIVE PROJECT BRIEF', margin + 18, y + 22);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text('Digital Flagship & Course Experience Redesign', margin + 18, y + 46);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(210, 220, 215);
  doc.text('Grounding the LOFS Golf Club in 2026 Modern Digital Architecture', margin + 18, y + 62);

  // Agency Co-Brand Box in Header (Right Side)
  doc.setFillColor(0, 0, 0);
  doc.roundedRect(pageWidth - margin - 145, y + 14, 130, 48, 3, 3, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('creativetech', pageWidth - margin - 135, y + 33);
  doc.setTextColor(cAccent[0], cAccent[1], cAccent[2]);
  doc.text('.studio', pageWidth - margin - 68, y + 33);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(180, 180, 180);
  doc.text('Digital Strategy & Engineering', pageWidth - margin - 135, y + 48);

  y += 90;

  // Meta Information Bar
  doc.setFillColor(cLightBg[0], cLightBg[1], cLightBg[2]);
  doc.setDrawColor(210, 210, 210);
  doc.roundedRect(margin, y, contentWidth, 38, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(cForest[0], cForest[1], cForest[2]);
  doc.text('PROJECT SPONSORS:', margin + 12, y + 15);
  doc.text('PREPARED BY:', margin + 195, y + 15);
  doc.text('DATE & VERSION:', margin + 375, y + 15);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(cCharcoal[0], cCharcoal[1], cCharcoal[2]);
  doc.text('Matt Meneghetti, PGA & Kelley', margin + 12, y + 28);
  doc.text('CreativeTech Studio (219-669-0042)', margin + 195, y + 28);
  doc.text('October 2026 · Board Brief v2.4', margin + 375, y + 28);

  y += 50;

  // Section 1: Executive Overview
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  doc.text('1. EXECUTIVE SUMMARY & STRATEGIC PURPOSE', margin, y);
  doc.setDrawColor(cAccent[0], cAccent[1], cAccent[2]);
  doc.setLineWidth(1);
  doc.line(margin, y + 4, margin + 40, y + 4);

  y += 18;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(cCharcoal[0], cCharcoal[1], cCharcoal[2]);
  const summaryText = 
    'LOFS Golf Club boasts a premier 18-hole championship course, bentgrass greens, and an indoor TrackMan 4 studio. ' +
    'However, its public-facing digital presence relies on legacy 2004 ASP.NET pages. This creates severe staff friction, ' +
    'conceals prime high-margin amenities, and fails to reflect the prestige of Lakes of the Four Seasons. ' +
    'CreativeTech Studio has engineered a complete, interactive, mobile-optimized digital flagship prototype—fully ' +
    'aligned with the official LOFS Master Brand & Communications Playbook—designed to deploy seamlessly with zero POA disruption.';
  const summaryLines = doc.splitTextToSize(summaryText, contentWidth);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 12 + 10;

  // Section 2: Core Pain Points vs. Engineered Solutions (Comparison Table)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  doc.text('2. THE CORE BOTTLENECKS VS. ENGINEERED SOLUTIONS', margin, y);
  doc.line(margin, y + 4, margin + 40, y + 4);

  y += 18;

  const comparisons = [
    {
      problem: 'Staff Phone Deluges (15+ hrs/wk): Pro shop repeatedly answering cart rules, frost delays, and stimpmeter speed.',
      solution: '15-Second Mobile Staff Quick-Ticker: Matt or Kelley update daily course rules in two taps from their phone.'
    },
    {
      problem: 'Concealed TrackMan 4 Studio: Elite winter simulator buried in static text, forfeiting off-season bookings.',
      solution: 'Dedicated TrackMan Simulator Hub: Live rates, winter league schedules, and 1-tap simulator bay reservations.'
    },
    {
      problem: 'Static & Outdated Outing PDFs: Corporate event planners must call or hunt through outdated static documents.',
      solution: 'Interactive Outing & Tournament Estimator: Self-service pricing calculator and digital hole sponsor showcase.'
    },
    {
      problem: 'Friction at the Turn (Dining): Golfers struggle to find dining options or phone numbers while on the 8th green.',
      solution: 'Mobile 19th Hole Turn Menu: Streamlined lunch specials with instant call-ahead ordering for fast pickup.'
    }
  ];

  comparisons.forEach((item) => {
    // Problem box
    const colW = (contentWidth - 12) / 2;
    doc.setFillColor(254, 242, 242);
    doc.setDrawColor(252, 165, 165);
    doc.roundedRect(margin, y, colW, 38, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(185, 28, 28);
    doc.text('EXISTING BOTTLENECK', margin + 8, y + 11);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(60, 60, 60);
    const pLines = doc.splitTextToSize(item.problem, colW - 16);
    doc.text(pLines, margin + 8, y + 21);

    // Solution box
    doc.setFillColor(240, 253, 244);
    doc.setDrawColor(134, 239, 172);
    doc.roundedRect(margin + colW + 12, y, colW, 38, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(21, 128, 61);
    doc.text('2026 DIGITAL REDESIGN', margin + colW + 20, y + 11);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(40, 40, 40);
    const sLines = doc.splitTextToSize(item.solution, colW - 16);
    doc.text(sLines, margin + colW + 20, y + 21);

    y += 44;
  });

  y += 6;

  // Section 3: Master Brand Alignment Callout
  doc.setFillColor(cLightBg[0], cLightBg[1], cLightBg[2]);
  doc.setDrawColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  doc.rect(margin, y, contentWidth, 54, 'FD');
  // Left border accent
  doc.setFillColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  doc.rect(margin, y, 4, 54, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  doc.text('OFFICIAL LOFS MASTER BRAND PLAYBOOK COMPLIANCE', margin + 14, y + 15);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(cCharcoal[0], cCharcoal[1], cCharcoal[2]);
  const brandComplianceText = 
    'Built from the official "LOFS Golf Club Digital Style Guide". Strictly adheres to tokenized Deep Slate ' +
    'Lake (#3C505C) & Fairway Green (#6C844C), official community tagline ("Play where you live. Live where you play."), ' +
    'Chapter 3: Golf & Recreation narrative spine ("The Rhythm of LOFS"), 4px button radii, and 12-16px container discipline.';
  const bLines = doc.splitTextToSize(brandComplianceText, contentWidth - 24);
  doc.text(bLines, margin + 14, y + 28);

  y += 68;

  // Footer of Page 1
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(cGray[0], cGray[1], cGray[2]);
  doc.text('LOFS Golf Club · Executive Project Brief · Page 1 of 2', margin, pageHeight - 20);
  doc.text('Prepared by CreativeTech Studio (creativetech.studio)', pageWidth - margin - 200, pageHeight - 20);

  // --- PAGE 2: FINANCIAL ROI, ROLLOUT ROADMAP & SIGN-OFF ---
  doc.addPage();
  y = margin;

  // Top Accent Bar
  doc.setFillColor(cAccent[0], cAccent[1], cAccent[2]);
  doc.rect(0, 0, pageWidth, 6, 'F');

  // Page 2 Mini Header
  doc.setFillColor(cForest[0], cForest[1], cForest[2]);
  doc.rect(margin, y, contentWidth, 34, 'F');
  doc.setTextColor(cAccent[0], cAccent[1], cAccent[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('LOFS GOLF CLUB REDESIGN', margin + 14, y + 21);
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'normal');
  doc.text('·   Financial Impact, Deployment Architecture & Next Steps', margin + 160, y + 21);

  y += 48;

  // Section 4: Projected Annual Value & ROI Model
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  doc.text('3. PROJECTED ANNUAL VALUE & OPERATIONAL ROI', margin, y);
  doc.line(margin, y + 4, margin + 40, y + 4);

  y += 18;

  // ROI Table Header
  doc.setFillColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  doc.rect(margin, y, contentWidth, 22, 'F');
  doc.setTextColor(cAccent[0], cAccent[1], cAccent[2]);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('REVENUE / SAVINGS CATEGORY', margin + 10, y + 14);
  doc.text('OPERATIONAL IMPACT', margin + 200, y + 14);
  doc.text('ESTIMATED ANNUAL VALUE', margin + 380, y + 14);

  y += 22;

  const roiRows = [
    {
      category: 'TrackMan 4 Winter Simulator',
      impact: '16-week winter season at 12 additional booked hours/wk @ $45/hr',
      value: '+$14,400 / yr'
    },
    {
      category: 'Pro Shop Phone Hours Recovered',
      impact: '15+ staff hours saved weekly across 50 weeks (750 staff hours)',
      value: '+$13,500 / yr value'
    },
    {
      category: 'Corporate Outings & Tournaments',
      impact: '3 to 4 additional corporate or charity event bookings via self-serve quote',
      value: '+$11,200 / yr'
    },
    {
      category: 'Tee Box & Scorecard Sponsorships',
      impact: 'Digital sponsor tier showcase and transparent package promotion',
      value: '+$4,500 / yr'
    },
    {
      category: '19th Hole Turn-Dining Sales',
      impact: 'Mobile turn-menu call-in captures 10-15 additional orders per weekend',
      value: '+$6,000 / yr'
    }
  ];

  roiRows.forEach((row, i) => {
    doc.setFillColor(i % 2 === 0 ? 255 : 248, i % 2 === 0 ? 255 : 246, i % 2 === 0 ? 255 : 242);
    doc.rect(margin, y, contentWidth, 22, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(cCharcoal[0], cCharcoal[1], cCharcoal[2]);
    doc.text(row.category, margin + 10, y + 14);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(cGray[0], cGray[1], cGray[2]);
    doc.text(row.impact, margin + 200, y + 14);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(21, 128, 61);
    doc.text(row.value, margin + 380, y + 14);

    y += 22;
  });

  // Table Total Row
  doc.setFillColor(cForest[0], cForest[1], cForest[2]);
  doc.rect(margin, y, contentWidth, 24, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('TOTAL ESTIMATED ANNUAL VALUE CREATED', margin + 10, y + 16);
  doc.setTextColor(cAccent[0], cAccent[1], cAccent[2]);
  doc.setFontSize(10);
  doc.text('+$49,600 / year', margin + 380, y + 16);

  y += 38;

  // Section 5: Technical Architecture & Zero POA Disruption
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  doc.text('4. TECHNICAL DEPLOYMENT & ZERO POA DISRUPTION', margin, y);
  doc.line(margin, y + 4, margin + 40, y + 4);

  y += 18;

  const techPoints = [
    {
      title: 'Zero Risk to Central POA System:',
      desc: 'Can deploy under a dedicated subdomain (e.g. golf.lofs.org) or via direct prominent link from LOFS.org. No database or credential overlap required.'
    },
    {
      title: 'Ultra-Fast Performance:',
      desc: 'Built on React 19 and modern client-side caching. Loads in under 0.8 seconds on 4G cellular connections on the golf course.'
    },
    {
      title: 'Instant Pro Shop Controls:',
      desc: 'Protected lightweight admin controls allow pro shop staff to modify daily course status, cart paths, and stimp rating in seconds.'
    },
    {
      title: 'Mobile-First Design:',
      desc: 'Over 82% of golfers view tee times and weather on mobile devices; full touch-first responsive design engineered for iOS and Android.'
    }
  ];

  techPoints.forEach((tp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(cForest[0], cForest[1], cForest[2]);
    doc.text('•  ' + tp.title, margin + 6, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(cCharcoal[0], cCharcoal[1], cCharcoal[2]);
    const dLines = doc.splitTextToSize(tp.desc, contentWidth - 140);
    doc.text(dLines, margin + 130, y);

    y += Math.max(dLines.length * 10, 14) + 4;
  });

  y += 8;

  // Section 6: Next Steps & Endorsement Block
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  doc.text('5. IMMEDIATE NEXT STEPS & BOARD PRESENTATION', margin, y);
  doc.line(margin, y + 4, margin + 40, y + 4);

  y += 18;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(cCharcoal[0], cCharcoal[1], cCharcoal[2]);
  const nextSteps = 
    '1. 10-Minute Live Demo: Review the working prototype on smartphone and laptop with Matt Meneghetti & Kelley.\n' +
    '2. POA Board Submission: Present this brief and interactive preview at the upcoming LOFS Board of Directors meeting.\n' +
    '3. Turnkey Launch: CreativeTech Studio completes domain setup, brand asset validation, and staff onboarding in 14 days.';
  const nLines = doc.splitTextToSize(nextSteps, contentWidth);
  doc.text(nLines, margin, y);
  y += nLines.length * 11 + 14;

  // Contact / Signoff Box
  doc.setFillColor(cLightBg[0], cLightBg[1], cLightBg[2]);
  doc.setDrawColor(cAccent[0], cAccent[1], cAccent[2]);
  doc.setLineWidth(1.2);
  doc.roundedRect(margin, y, contentWidth, 58, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(cEmerald[0], cEmerald[1], cEmerald[2]);
  doc.text('PREPARED & PRESENTED BY CREATIVETECH STUDIO', margin + 14, y + 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(cCharcoal[0], cCharcoal[1], cCharcoal[2]);
  doc.text('Creative Technologist (Kelley\'s 30-Year Friend) · 20+ Years Digital Architecture Experience', margin + 14, y + 29);
  doc.text('Website: https://creativetech.studio/   ·   Email: sb.creative.digital@gmail.com   ·   Direct Phone: 219-669-0042', margin + 14, y + 42);

  // Bottom Footer
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(cGray[0], cGray[1], cGray[2]);
  doc.text('LOFS Golf Club · Executive Project Brief · Page 2 of 2 · Confidential for LOFS POA Review', margin, pageHeight - 20);

  // Save / Trigger Download
  doc.save('LOFS-Golf-Club-Executive-Project-Brief.pdf');
};
