/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { 
  Globe, 
  LayoutDashboard, 
  MessageSquare, 
  Users, 
  TrendingUp, 
  CreditCard, 
  LogOut, 
  Menu, 
  X,
  ChevronRight,
  Send,
  PieChart,
  ShieldCheck,
  Search,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { translations } from './translations';
import { Language, UserRole, UserProfile, Message } from './types';

// Mock Data
const MOCK_STARTUPS: UserProfile[] = [
  { id: 's1', name: 'AgriTech Morocco', role: 'startup', image: 'https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop', mission: 'Optimisation de l\'irrigation via l\'intelligence artificielle pour les exploitations agrumicoles du Souss-Massa.', data: 'Série: Pré-Seed | Objectif: 5M MAD', location: 'Agadir' },
  { id: 's2', name: 'SolarOasis', role: 'startup', image: 'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop', mission: 'Déploiement de micro-réseaux solaires intelligents pour l\'électrification rurale dans le Haut Atlas.', data: 'Série: Seed | Objectif: 12M MAD', location: 'Marrakech' },
  { id: 's3', name: 'FinDarem', role: 'startup', image: 'https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop', mission: 'Inclusion financière via une plateforme de micro-crédit mobile dédiée aux coopératives d\'artisanat fassi.', data: 'Série: Série A | Objectif: 8M MAD', location: 'Fès' },
  { id: 's4', name: 'Atlas Logistix', role: 'startup', image: 'https://images.pexels.com/photos/6169056/pexels-photo-6169056.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop', mission: 'Plateforme de logistique "dernier kilomètre" optimisée pour les zones urbaines denses comme Casablanca.', data: 'Série: Seed | Objectif: 20M MAD', location: 'Casablanca' },
];

const MOCK_INVESTORS: UserProfile[] = [
  { id: 'i1', name: 'Atlas Ventures', role: 'investor', image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop', mission: 'Fonds d\'investissement dédié aux startups technologiques à fort impact en Afrique du Nord.', data: 'AUM: $100M | Focus: GreenTech, FinTech', location: 'Casablanca' },
  { id: 'i2', name: 'Maroc Angels', role: 'investor', image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop', mission: 'Réseau de Business Angels accompagnant les entrepreneurs audacieux dès la phase d\'idéation.', data: 'Portfolio: 45+ Startups | Ticket moyen: $50k-$200k', location: 'Rabat' },
  { id: 'i3', name: 'Al-Mada Inno', role: 'investor', image: 'https://images.pexels.com/photos/3182743/pexels-photo-3182743.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop', mission: 'Accélérateur corporate soutenant l\'innovation ouverte et la transformation digitale.', data: 'Support stratégique & Mentorat', location: 'Casablanca' },
];

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [role, setRole] = useState<UserRole | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<'browse' | 'chat' | 'dashboard' | 'admin'>('browse');
  const [showSubscription, setShowSubscription] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const t = translations[lang];
  const uiText = useMemo(() => ({
    fr: {
      browse: 'Parcourir',
      adminLabel: 'Admin',
      heroDesc: 'Connectez-vous avec les leaders de demain au Maroc.',
      startupCta: 'Je cherche un investissement',
      investorCta: 'Je cherche des startups',
      adminAccess: 'Accès Administration',
      footerRights: 'Tous droits réservés.',
      logout: 'Déconnexion',
      discoverStartups: 'Découvrez des Startups',
      findInvestors: 'Trouvez des Investisseurs',
      investorSubtitle: 'Projets innovants sélectionnés pour vous.',
      startupSubtitle: 'Partenaires stratégiques pour votre croissance.',
      pitch: 'Pitcher',
      filter: 'Filtrer',
      contact: 'Contact',
      lastMessage: 'Dernier message il y a 2h',
      liveChat: 'Chat Live',
      chatInput: 'Écrire un message...',
      chatMsg1: "Bonjour! J'aimerais discuter de votre dernier pitch.",
      chatMsg2: 'Avec plaisir. Nous sommes prêts pour une due diligence.',
      searchPlaceholder: 'Rechercher...',
      portfolioOrFunding: { investor: 'Portefeuille', startup: 'Financement' },
      monthGrowth: '+12% ce mois',
      profileRecord: 'Nouveau record',
      systemStable: 'SYSTEME: STABLE',
      totalRevenue: 'Revenu total',
      activeUsers: 'Utilisateurs actifs',
      adminRows: [
        { u: 'Salma El Fassi', a: 'Inscription Startup', s: 'Vérifié', sType: 'verified', d: "Aujourd'hui" },
        { u: 'Capital MA', a: 'Mise à jour Portfolio', s: 'Actif', sType: 'active', d: 'Il y a 2h' },
        { u: 'Youssef Ait', a: 'Nouveau Pitch', s: 'En attente', sType: 'pending', d: 'Il y a 4h' },
        { u: 'Innov8', a: 'Lead généré', s: 'Succès', sType: 'success', d: 'Hier' },
      ],
      profileViews: 'Vues Profil',
      activeResponse: 'Réponse Active',
      avgTime: 'Temps moy: 2h',
      ecosystemPerf: "Performance de l'écosystème",
      platformHealth: 'Santé de la plateforme',
      recentActivity: 'Activités Récentes',
      exportReport: 'Exporter le rapport',
      tableUser: 'UTILISATEUR',
      tableAction: 'ACTION',
      tableStatus: 'STATUT',
      tableDate: 'DATE',
      later: 'Plus tard',
      premiumName: 'Premium Connect',
      premiumFeatures: ['Mise en relation directe', 'Accès aux données financières', 'Analyse du marché IA', 'Support prioritaire'],
      choosePlan: 'Choisir ce plan',
      month: 'mois',
    },
    en: {
      browse: 'Browse',
      adminLabel: 'Admin',
      heroDesc: 'Connect with the leaders of tomorrow in Morocco.',
      startupCta: 'I am looking for investment',
      investorCta: 'I am looking for startups',
      adminAccess: 'Admin Access',
      footerRights: 'All rights reserved.',
      logout: 'Logout',
      discoverStartups: 'Discover Startups',
      findInvestors: 'Find Investors',
      investorSubtitle: 'Innovative projects selected for you.',
      startupSubtitle: 'Strategic partners for your growth.',
      pitch: 'Pitch',
      filter: 'Filter',
      contact: 'Contact',
      lastMessage: 'Last message 2h ago',
      liveChat: 'Live Chat',
      chatInput: 'Write a message...',
      chatMsg1: "Hi! I'd like to discuss your latest pitch.",
      chatMsg2: 'With pleasure. We are ready for due diligence.',
      searchPlaceholder: 'Search...',
      portfolioOrFunding: { investor: 'Portfolio', startup: 'Funding' },
      monthGrowth: '+12% this month',
      profileRecord: 'New record',
      systemStable: 'SYSTEM: STABLE',
      totalRevenue: 'Total Revenue',
      activeUsers: 'Active Users',
      adminRows: [
        { u: 'Salma El Fassi', a: 'Startup registration', s: 'Verified', sType: 'verified', d: 'Today' },
        { u: 'Capital MA', a: 'Portfolio update', s: 'Active', sType: 'active', d: '2h ago' },
        { u: 'Youssef Ait', a: 'New pitch', s: 'Pending', sType: 'pending', d: '4h ago' },
        { u: 'Innov8', a: 'Lead generated', s: 'Success', sType: 'success', d: 'Yesterday' },
      ],
      profileViews: 'Profile Views',
      activeResponse: 'Active Response',
      avgTime: 'Avg time: 2h',
      ecosystemPerf: 'Ecosystem Performance',
      platformHealth: 'Platform Health',
      recentActivity: 'Recent Activity',
      exportReport: 'Export Report',
      tableUser: 'USER',
      tableAction: 'ACTION',
      tableStatus: 'STATUS',
      tableDate: 'DATE',
      later: 'Later',
      premiumName: 'Premium Connect',
      premiumFeatures: ['Direct matchmaking', 'Financial data access', 'AI market analysis', 'Priority support'],
      choosePlan: 'Choose this plan',
      month: 'month',
    },
    ar: {
      browse: 'تصفح',
      adminLabel: 'الإدارة',
      heroDesc: 'تواصل مع قادة الغد في المغرب.',
      startupCta: 'أبحث عن استثمار',
      investorCta: 'أبحث عن شركات ناشئة',
      adminAccess: 'دخول الإدارة',
      footerRights: 'جميع الحقوق محفوظة.',
      logout: 'تسجيل الخروج',
      discoverStartups: 'اكتشف الشركات الناشئة',
      findInvestors: 'ابحث عن مستثمرين',
      investorSubtitle: 'مشاريع مبتكرة مختارة لك.',
      startupSubtitle: 'شركاء استراتيجيون لنموك.',
      pitch: 'اعرض مشروعك',
      filter: 'تصفية',
      contact: 'تواصل',
      lastMessage: 'آخر رسالة منذ ساعتين',
      liveChat: 'محادثة مباشرة',
      chatInput: 'اكتب رسالة...',
      chatMsg1: 'مرحبًا! أود مناقشة عرضكم الأخير.',
      chatMsg2: 'بكل سرور. نحن جاهزون لمرحلة الفحص النافي للجهالة.',
      searchPlaceholder: 'بحث...',
      portfolioOrFunding: { investor: 'المحفظة', startup: 'التمويل' },
      monthGrowth: '+12% هذا الشهر',
      profileRecord: 'رقم قياسي جديد',
      systemStable: 'النظام: مستقر',
      totalRevenue: 'إجمالي الإيرادات',
      activeUsers: 'المستخدمون النشطون',
      adminRows: [
        { u: 'Salma El Fassi', a: 'تسجيل شركة ناشئة', s: 'موثق', sType: 'verified', d: 'اليوم' },
        { u: 'Capital MA', a: 'تحديث المحفظة', s: 'نشط', sType: 'active', d: 'منذ ساعتين' },
        { u: 'Youssef Ait', a: 'عرض جديد', s: 'قيد الانتظار', sType: 'pending', d: 'منذ 4 ساعات' },
        { u: 'Innov8', a: 'توليد فرصة', s: 'نجاح', sType: 'success', d: 'أمس' },
      ],
      profileViews: 'مشاهدات الملف',
      activeResponse: 'الاستجابة النشطة',
      avgTime: 'متوسط الوقت: ساعتان',
      ecosystemPerf: 'أداء المنظومة',
      platformHealth: 'صحة المنصة',
      recentActivity: 'الأنشطة الأخيرة',
      exportReport: 'تصدير التقرير',
      tableUser: 'المستخدم',
      tableAction: 'الإجراء',
      tableStatus: 'الحالة',
      tableDate: 'التاريخ',
      later: 'لاحقًا',
      premiumName: 'باقة بريميوم',
      premiumFeatures: ['ربط مباشر', 'الوصول إلى البيانات المالية', 'تحليل السوق بالذكاء الاصطناعي', 'دعم ذو أولوية'],
      choosePlan: 'اختر هذه الخطة',
      month: 'شهريًا',
    },
  }), []);
  const copy = uiText[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const handleLogin = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setIsLoggedIn(true);
    setCurrentView(selectedRole === 'admin' ? 'admin' : 'browse');
  };

  const logout = () => {
    setIsLoggedIn(false);
    setRole(null);
    setCurrentView('browse');
  };

  const navItems = [
    { id: 'browse', label: copy.browse, icon: <Search size={20} />, roles: ['startup', 'investor'] },
    { id: 'chat', label: t.chat, icon: <MessageSquare size={20} />, roles: ['startup', 'investor'] },
    { id: 'dashboard', label: t.dashboard, icon: <LayoutDashboard size={20} />, roles: ['startup', 'investor'] },
    { id: 'admin', label: copy.adminLabel, icon: <ShieldCheck size={20} />, roles: ['admin'] },
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans">
        <header className="p-6 flex justify-between items-center bg-white shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-heritage-green rounded-lg flex items-center justify-center text-white font-serif font-bold text-xl">N</div>
            <h1 className="text-2xl font-serif font-bold text-heritage-green">{t.title}</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-slate-100 p-2 rounded-full text-slate-700">
              <Globe size={18} />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
                className="bg-transparent text-xs font-semibold uppercase focus:outline-none cursor-pointer"
                aria-label={t.switchLang}
              >
                <option value="fr">FR</option>
                <option value="ar">AR</option>
                <option value="en">EN</option>
              </select>
            </div>
          </div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <h2 className="text-5xl font-serif font-bold text-slate-900 mb-4">{t.subtitle}</h2>
            <p className="text-xl text-slate-600 mb-12">
              {copy.heroDesc}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-xl mx-auto">
              <button 
                onClick={() => handleLogin('startup')}
                className="group flex flex-col items-center p-8 bg-white border-2 border-slate-100 rounded-3xl hover:border-heritage-green transition-all shadow-sm hover:shadow-xl"
              >
                <div className="w-16 h-16 bg-emerald-50 text-heritage-green rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <TrendingUp size={32} />
                </div>
                <span className="text-xl font-bold text-slate-900">{t.roleStartup}</span>
                <span className="text-sm text-slate-500 mt-2">{copy.startupCta}</span>
              </button>

              <button 
                onClick={() => handleLogin('investor')}
                className="group flex flex-col items-center p-8 bg-white border-2 border-slate-100 rounded-3xl hover:border-heritage-green transition-all shadow-sm hover:shadow-xl"
              >
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users size={32} />
                </div>
                <span className="text-xl font-bold text-slate-900">{t.roleInvestor}</span>
                <span className="text-sm text-slate-500 mt-2">{copy.investorCta}</span>
              </button>
            </div>
            
            <button 
              onClick={() => handleLogin('admin')}
              className="mt-12 text-slate-400 hover:text-slate-600 text-sm underline underline-offset-4"
            >
              {copy.adminAccess}
            </button>
          </motion.div>
        </main>

        <footer className="p-8 text-center text-slate-400 text-xs border-t border-slate-100">
           &copy; 2026 Nexus Connect. {copy.footerRights}
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] flex font-sans">
      {/* Sidebar */}
      <aside className={`
        ${sidebarOpen ? 'translate-x-0' : (lang === 'ar' ? 'translate-x-full' : '-translate-x-full')} 
        lg:translate-x-0 fixed lg:static z-40 w-64 h-full bg-heritage-green text-white transition-transform duration-300
      `}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-8 bg-white text-heritage-green rounded flex items-center justify-center font-bold">N</div>
            <span className="text-xl font-serif font-bold tracking-tight">Nexus Connect</span>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.filter(item => item.roles.includes(role!)).map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id as any);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${currentView === item.id ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
              >
                {item.icon}
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/10 space-y-4">
            <button 
              onClick={() => setShowSubscription(true)}
              className="w-full flex items-center gap-3 p-3 text-white/80 hover:text-white"
            >
              <CreditCard size={20} />
              <span className="text-sm">{t.subscribe}</span>
            </button>
            <button 
              onClick={logout}
              className="w-full flex items-center gap-3 p-3 text-red-300 hover:text-red-100"
            >
              <LogOut size={20} />
              <span className="text-sm font-semibold">{copy.logout}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white h-16 border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2">
            <Menu size={24} />
          </button>

          <div className="flex-1 flex items-center px-4 max-w-xl">
             <div className="bg-slate-50 rounded-full flex items-center px-4 py-2 w-full gap-2 border border-slate-100">
               <Search size={18} className="text-slate-400" />
               <input 
                type="text" 
                placeholder={copy.searchPlaceholder}
                className="bg-transparent border-none focus:outline-none text-sm w-full"
               />
             </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-2 py-1 bg-slate-50 rounded-lg text-xs font-bold uppercase text-slate-600 border border-slate-200 flex items-center gap-2">
              <Globe size={14} />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
                className="bg-transparent focus:outline-none cursor-pointer"
                aria-label={t.switchLang}
              >
                <option value="fr">FR</option>
                <option value="ar">AR</option>
                <option value="en">EN</option>
              </select>
            </div>
            <div className="w-8 h-8 rounded-full bg-heritage-green/10 flex items-center justify-center text-heritage-green font-bold text-sm">
              {role === 'startup' ? 'S' : role === 'investor' ? 'I' : 'A'}
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {currentView === 'browse' && (
                <div className="space-y-8">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                      <h2 className="text-3xl font-serif font-bold text-slate-900">
                        {role === 'investor' ? copy.discoverStartups : copy.findInvestors}
                      </h2>
                      <p className="text-slate-500 mt-1">
                        {role === 'investor' ? copy.investorSubtitle : copy.startupSubtitle}
                      </p>
                    </div>
                    <button className="flex items-center gap-2 bg-heritage-green text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-lg shadow-heritage-green/20 hover:bg-heritage-emerald transition-colors">
                      <Plus size={18} />
                      {role === 'startup' ? copy.pitch : copy.filter}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {(role === 'investor' ? MOCK_STARTUPS : MOCK_INVESTORS).map(item => (
                      <div key={item.id} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group flex flex-col">
                        <div className="relative mb-4 overflow-hidden rounded-2xl aspect-[4/3]">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-heritage-green">
                            {item.location}
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{item.name}</h3>
                        <p className="text-sm text-slate-600 line-clamp-2 mb-4 flex-grow">{item.mission}</p>
                        <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-400 italic">{item.data}</span>
                          <button 
                            onClick={() => setCurrentView('chat')}
                            className="text-heritage-green hover:text-heritage-emerald flex items-center gap-1 text-sm font-bold"
                          >
                            {copy.contact}
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {currentView === 'chat' && (
                <div className="h-[calc(100vh-200px)] bg-white rounded-3xl shadow-sm overflow-hidden flex flex-col md:flex-row border border-slate-100">
                  <div className="w-full md:w-80 border-r border-slate-100 flex flex-col">
                    <div className="p-6 border-b border-slate-100 font-bold text-lg">{t.chat}</div>
                    <div className="flex-1 overflow-y-auto">
                      {(role === 'investor' ? MOCK_STARTUPS : MOCK_INVESTORS).map(user => (
                        <button key={user.id} className="w-full p-4 flex items-center gap-3 hover:bg-slate-50 transition-colors border-b border-slate-50">
                          <img src={user.image} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
                          <div className="text-left rtl:text-right flex-1">
                            <div className="text-sm font-bold">{user.name}</div>
                            <div className="text-[10px] text-slate-400">{copy.lastMessage}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col bg-[#fcfdfe]">
                     <div className="p-4 border-b border-slate-100 flex items-center gap-3 bg-white">
                        <div className="w-10 h-10 rounded-full bg-slate-100"></div>
                        <div className="font-bold">{copy.liveChat}</div>
                     </div>
                     <div className="flex-1 p-6 space-y-4 overflow-y-auto">
                        <div className="flex justify-start">
                          <div className="bg-slate-200 text-slate-800 p-3 rounded-2xl rounded-tl-none max-w-xs text-sm shadow-sm">
                            {copy.chatMsg1}
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <div className="bg-heritage-green text-white p-3 rounded-2xl rounded-tr-none max-w-xs text-sm shadow-md">
                            {copy.chatMsg2}
                          </div>
                        </div>
                     </div>
                     <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
                        <input 
                          type="text" 
                          placeholder={copy.chatInput}
                          className="flex-1 bg-slate-50 border-none rounded-xl px-4 py-2 focus:outline-none text-sm"
                        />
                        <button className="bg-heritage-green text-white p-2 rounded-xl">
                          <Send size={20} />
                        </button>
                     </div>
                  </div>
                </div>
              )}

              {currentView === 'dashboard' && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-serif font-bold text-slate-900">{t.dashboard}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                      <div className="text-slate-400 text-sm mb-2">{role === 'investor' ? copy.portfolioOrFunding.investor : copy.portfolioOrFunding.startup}</div>
                      <div className="text-3xl font-bold text-heritage-green">$1.2M</div>
                      <div className="text-xs text-emerald-500 mt-2">{copy.monthGrowth}</div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                      <div className="text-slate-400 text-sm mb-2">{copy.profileViews}</div>
                      <div className="text-3xl font-bold text-slate-900">482</div>
                      <div className="text-xs text-blue-500 mt-2">{copy.profileRecord}</div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                      <div className="text-slate-400 text-sm mb-2">{copy.activeResponse}</div>
                      <div className="text-3xl font-bold text-slate-900">92%</div>
                      <div className="text-xs text-slate-400 mt-2">{copy.avgTime}</div>
                    </div>
                  </div>
                  
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                    <h3 className="text-xl font-bold mb-6">{copy.ecosystemPerf}</h3>
                    <div className="h-64 w-full flex items-end gap-2 justify-between">
                      {[40, 70, 45, 90, 65, 80, 50, 60, 40, 85, 95].map((h, i) => (
                        <div key={i} className="flex-1 bg-slate-50 rounded-md relative group">
                          <motion.div 
                            initial={{ height: 0 }}
                            animate={{ height: `${h}%` }}
                            className="bg-heritage-emerald w-full rounded-md absolute bottom-0 shadow-sm opacity-80 group-hover:opacity-100 transition-opacity"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex justify-between text-[10px] text-slate-400 uppercase font-bold tracking-widest px-2">
                       <span>Jan</span><span>Mar</span><span>Mai</span><span>Jul</span><span>Sep</span><span>Nov</span>
                    </div>
                  </div>
                </div>
              )}

              {currentView === 'admin' && (
                <div className="space-y-8">
                   <div className="flex justify-between items-center">
                    <h2 className="text-3xl font-serif font-bold text-slate-900">{copy.platformHealth}</h2>
                    <div className="flex gap-2">
                      <div className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-full">{copy.systemStable}</div>
                    </div>
                   </div>

                   <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                      <div className="lg:col-span-1 space-y-6">
                        <div className="bg-heritage-green text-white p-6 rounded-3xl">
                          <h4 className="text-xs uppercase font-bold opacity-70 mb-4">{copy.totalRevenue}</h4>
                          <div className="text-3xl font-bold">$42,900</div>
                          <div className="mt-4 flex items-center gap-1 text-emerald-300 text-xs font-bold">
                             <TrendingUp size={14} /> +8.4%
                          </div>
                        </div>
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                          <h4 className="text-xs uppercase font-bold text-slate-400 mb-4">{copy.activeUsers}</h4>
                          <div className="text-2xl font-bold">1,842</div>
                          <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
                             <div className="bg-heritage-green h-full w-[70%]" />
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-3 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                         <div className="flex justify-between mb-6">
                            <h3 className="font-bold text-lg">{copy.recentActivity}</h3>
                            <button className="text-heritage-green text-sm font-bold underline">{copy.exportReport}</button>
                         </div>
                         <table className="w-full text-left rtl:text-right">
                            <thead className="text-[10px] text-slate-400 uppercase font-bold border-b border-slate-100">
                               <tr>
                                 <th className="pb-3">{copy.tableUser}</th>
                                 <th className="pb-3">{copy.tableAction}</th>
                                 <th className="pb-3">{copy.tableStatus}</th>
                                 <th className="pb-3 text-right">{copy.tableDate}</th>
                               </tr>
                            </thead>
                            <tbody className="text-sm divide-y divide-slate-50">
                               {copy.adminRows.map((row, i) => (
                                 <tr key={i} className="hover:bg-slate-50/50">
                                   <td className="py-4 font-semibold">{row.u}</td>
                                   <td className="py-4 text-slate-500">{row.a}</td>
                                   <td className="py-4">
                                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${row.sType === 'verified' ? 'bg-emerald-50 text-emerald-600' : row.sType === 'pending' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                                        {row.s}
                                      </span>
                                   </td>
                                   <td className="py-4 text-right text-slate-400">{row.d}</td>
                                 </tr>
                               ))}
                            </tbody>
                         </table>
                      </div>
                   </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Subscription Modal */}
      <AnimatePresence>
        {showSubscription && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSubscription(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-xl rounded-[40px] overflow-hidden shadow-2xl flex flex-col"
            >
              <button 
                onClick={() => setShowSubscription(false)}
                className="absolute top-6 right-6 p-2 bg-slate-100 rounded-full hover:bg-slate-200"
              >
                <X size={20} />
              </button>
              
              <div className="p-10 text-center">
                 <div className="w-20 h-20 bg-emerald-50 text-heritage-green rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <TrendingUp size={40} />
                 </div>
                 <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">{t.plans}</h2>
                 <p className="text-slate-500 mb-8">{t.trial}</p>
                 
                 <div className="bg-heritage-green p-8 rounded-3xl text-white text-left rtl:text-right relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="text-xs uppercase font-bold opacity-70 mb-2">{copy.premiumName}</div>
                    <div className="text-4xl font-bold mb-4">499 MAD <span className="text-lg opacity-60 font-normal">/ {copy.month}</span></div>
                    <ul className="space-y-3 mb-8">
                       {copy.premiumFeatures.map((item, i) => (
                         <li key={i} className="flex items-center gap-2 text-sm opacity-90">
                            <ShieldCheck size={16} />
                            {item}
                         </li>
                       ))}
                    </ul>
                    <button className="w-full bg-white text-heritage-green py-4 rounded-2xl font-bold hover:bg-slate-100 transition-colors">
                       {copy.choosePlan}
                    </button>
                 </div>
                 <button onClick={() => setShowSubscription(false)} className="mt-8 text-slate-400 text-sm font-semibold hover:text-slate-600">
                   {copy.later}
                 </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
