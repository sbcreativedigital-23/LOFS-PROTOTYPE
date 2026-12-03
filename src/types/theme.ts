export interface ColorSchemePreset {
  id: string;
  name: string;
  tagline: string;
  description: string;
  accent: string;       // Primary accent replacing yellow
  accentHover: string;  // Darker hover tone
  accentRgb: string;    // "r, g, b" for rgba opacity math
  primaryBg: string;    // Forest Green #002B19
  secondaryBg: string;  // Deep Augusta #003B23
  lightBg: string;      // Warm Cream #FAF8F5
  contrastText: string; // Text color on primary accent button
  swatchHex: string;    // Display swatch
}

export const COLOR_SCHEMES: ColorSchemePreset[] = [
  {
    id: 'official-style-guide',
    name: 'Official LOFS Style Guide',
    tagline: 'Deep Slate Lake Blue & Canvas Sand',
    description: 'The official digital style guide: Deep Slate Lake (#3C505C) primary CTAs with crisp white text, Canvas Sand (#F9E6BF) accents, Pure White (#FFFFFF) cards, and Sage Mist (#9CACA7) borders.',
    accent: '#3C505C',
    accentHover: '#2E3F49',
    accentRgb: '60, 80, 92',
    primaryBg: '#3C505C',
    secondaryBg: '#2E3F49',
    lightBg: '#FAF5E8',
    contrastText: '#FFFFFF',
    swatchHex: '#3C505C',
  },
  {
    id: 'bronze',
    name: 'Highland Burnished Bronze',
    tagline: 'Warm Copper & Scottish Pine',
    description: 'Replaces bright yellow with deep, distinguished burnished bronze and warm amber copper. Matches mahogany clubhouses, vintage leather, and championship bronze awards.',
    accent: '#C27D38',
    accentHover: '#A56223',
    accentRgb: '194, 125, 56',
    primaryBg: '#002B19',
    secondaryBg: '#003B23',
    lightBg: '#FAF8F5',
    contrastText: '#002B19',
    swatchHex: '#C27D38',
  },
  {
    id: 'champagne',
    name: 'Champagne Sandstone',
    tagline: 'Refined Sand Dune & Pine',
    description: 'Subtle, understated champagne-sandstone gold. Whispers private-club exclusivity without the harshness of canary yellow.',
    accent: '#C5A869',
    accentHover: '#AA8E4F',
    accentRgb: '197, 168, 105',
    primaryBg: '#002B19',
    secondaryBg: '#003B23',
    lightBg: '#FAF8F5',
    contrastText: '#002B19',
    swatchHex: '#C5A869',
  },
  {
    id: 'platinum',
    name: 'Tournament Platinum',
    tagline: 'Cool Modern Titanium & Emerald',
    description: 'Ultra-clean metallic platinum and ice silver. Creates a high-precision, PGA Tour leaderboard aesthetic with razor-sharp contrast.',
    accent: '#94A3B8',
    accentHover: '#64748B',
    accentRgb: '148, 163, 184',
    primaryBg: '#002B19',
    secondaryBg: '#003B23',
    lightBg: '#FAF8F5',
    contrastText: '#002B19',
    swatchHex: '#94A3B8',
  },
  {
    id: 'sage',
    name: 'Botanical Forest Sage',
    tagline: 'Monochromatic Greens & Fairway Sage',
    description: 'Organic fairway sage and vibrant mint emerald over deep dark pine. Puts all visual emphasis on pristine turfgrass and natural landscape.',
    accent: '#34D399',
    accentHover: '#10B981',
    accentRgb: '52, 211, 153',
    primaryBg: '#002B19',
    secondaryBg: '#003B23',
    lightBg: '#FAF8F5',
    contrastText: '#002B19',
    swatchHex: '#34D399',
  },
  {
    id: 'crimson',
    name: 'St. Andrews Crimson',
    tagline: 'Heritage Clubhouse Tartan & Pine',
    description: 'Historic Scottish links deep crimson and clubhouse wine. Traditional, stately, and reminiscent of heritage golf blazer insignias.',
    accent: '#A23B44',
    accentHover: '#852932',
    accentRgb: '162, 59, 68',
    primaryBg: '#002B19',
    secondaryBg: '#003B23',
    lightBg: '#FAF8F5',
    contrastText: '#FAF8F5',
    swatchHex: '#A23B44',
  },
  {
    id: 'gold',
    name: 'Classic Mustard Gold',
    tagline: 'Original LOFS Palette',
    description: 'The original high-visibility yellow/gold accent (#E1B132), provided for direct side-by-side comparison with the new variations.',
    accent: '#E1B132',
    accentHover: '#D4A017',
    accentRgb: '225, 177, 50',
    primaryBg: '#002B19',
    secondaryBg: '#003B23',
    lightBg: '#FAF8F5',
    contrastText: '#002B19',
    swatchHex: '#E1B132',
  },
];

export const DEFAULT_COLOR_SCHEME = COLOR_SCHEMES[0]; // Official LOFS Style Guide
