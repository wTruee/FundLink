export type Language = 'fr' | 'ar' | 'en';

export type UserRole = 'startup' | 'investor' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  image: string;
  mission: string;
  data: string; // Financials or Portfolios
  location: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
}

export interface Translation {
  title: string;
  subtitle: string;
  login: string;
  signup: string;
  roleStartup: string;
  roleInvestor: string;
  mission: string;
  financials: string;
  portfolio: string;
  chat: string;
  dashboard: string;
  subscribe: string;
  trial: string;
  plans: string;
  switchLang: string;
}
