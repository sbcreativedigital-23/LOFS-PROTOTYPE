export interface TeeInfo {
  name: string;
  yards: string;
  rating: string;
  slope: string;
  colorHex: string;
}

export interface HoleData {
  num: number;
  par: number;
  blue: number;
  white: number;
  gold: number;
  red: number;
  handicap: number;
  desc: string;
  tip: string;
  greenSlope?: string;
  hazardNote?: string;
}

export interface LeagueInfo {
  id: string;
  name: string;
  schedule: string;
  format: string;
  director: string;
  standingsLeader: string;
  pointsOrScore: string;
  flight: string;
}

export interface TournamentInfo {
  title: string;
  date: string;
  status: 'Registration Open' | 'Upcoming' | 'Full Field' | 'Open for Entries';
  format: string;
  entryFee: string;
}

export interface MenuItem {
  name: string;
  desc: string;
  price: string;
  badge?: string;
}

export interface MenuCategory {
  category: string;
  tagline: string;
  items: MenuItem[];
}

export interface DailyConditions {
  status: string;
  stimp: string;
  wind: string;
  cartRule: string;
  pinPosition: string;
  temp: string;
  lastUpdated: string;
}
