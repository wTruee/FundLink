(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function i(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=i(s);fetch(s.href,r)}})();const se={fr:{title:"FundLink",subtitle:"L'écosystème financier des startups marocaines",heroDesc:"Connectez vos fonds, boostez votre croissance. La plateforme de mise en relation intelligente entre investisseurs et entrepreneurs au Maroc.",roleStartup:"Startup",roleInvestor:"Investisseur",browse:"Découvrir",chat:"Messages",dashboard:"Mon Espace",subscribe:"Abonnement",logout:"Déconnexion",plans:"Plans FundLink",trial:"15 jours d'essai offerts",searchPlaceholder:"Rechercher des investisseurs, startups...",monProfil:"Mon Profil",maStartup:"Ma Startup",decouvrirEco:"Découvrir l'écosystème",visitesceMois:"Visites ce mois",nouvellesRelations:"Nouvelles relations",historiqueRecent:"Historique Récent",startups:"Startups",investors:"Investisseurs",retourExploration:"Retour à l'exploration",contacterPartenaire:"Contacter le Partenaire",detailsStartup:"Détails de ma Startup",visionStartup:"Partagez votre vision avec notre réseau d'investisseurs.",imagesGallery:"Galerie d'Innovation",contactFondateurs:"Contacter les Fondateurs",visiterSite:"Visiter le Site Web",metriquesCles:"Métriques Clés",stade:"Stade",equipe:"Équipe",impact:"Impact",verifieNexus:"Profil vérifié par FundLink.",secteur:"Secteur",phase:"Phase",siteWeb:"Site Web",galerieImages:"Galerie d'images (URLs)",biographie:"Biographie / Description",localisation:"Localisation",valider:"Valider",annuler:"Annuler",adminHub:"Hub Admin",adminLoginTitle:"Administration FundLink",adminLoginDesc:"Accès restreint aux administrateurs.",secureLogin:"Connexion Sécurisée",email:"Email",password:"Mot de passe",nomComplet:"Nom Complet / Startup",missionSlogan:"Mission / Slogan",modifierProfil:"Modifier Profil",monAbonnement:"Mon Abonnement",chatPlaceholder:"Tapez votre message...",chatNoMessages:"Aucun message pour l'instant. Commencez la discussion !",community:"Communauté",feedTitle:"Fil d'actualité",feedDesc:"Découvrez ce qui se passe dans l'écosystème.",postComment:"Commenter",postLike:"Curieux",testimonialsTitle:"Ils ont trouvé leur partenaire sur FundLink",successStory:"Succès",userStories:"Paroles d'utilisateurs",matchingTitle:"Suggestions Intelligentes",matchingDesc:"Partenaires potentiels basés sur votre profil",pitchDeck:"Voir le Pitch Deck",favoris:"Favoris",interet:"Signaler Intérêt",msgInteret:"Intérêt envoyé avec succès !",completeness:"Complétion du Profil",nonFavoris:"Aucun favori pour le moment.",adminCommissionNote:"Note: FundLink prélève une commission de 5% sur tous les profits générés via la plateforme.",successfulDeals:"Deals Réussis",revenueNote:"Le revenu affiché inclut la commission de 5% sur les deals finalisés.",serviceFeeNote:"FundLink prélève 5% de commission sur les deals réussis.",completenessAlertTitle:"Booster votre visibilité !",completenessAlertDesc:"Votre profil est complété à {score}%. Les profils complets reçoivent 3x plus d'intérêt.",completenessAlertBtn:"Compléter",progression:"Progression",convs:"Conversations",active:"ACTIF",realtimeChat:"Discussion en temps réel",partnerTyping:"Le partenaire écrit",noMessages:"Aucun message pour l'instant. Commencez la discussion !",sent:"Message Envoyé",fileReady:"Prêt à être envoyé",attachedFile:"Pièce jointe",commTitle:"Communauté FundLink",commDesc:"Partagez votre expérience et discutez avec l'écosystème en temps réel.",live:"En direct",firstPost:"Soyez le premier à poster dans la communauté !",commInput:"Qu'avez-vous en tête ?",goldenRules:"Règles d'or",rule1:"Soyez respectueux et bienveillants.",rule2:"Échangez des conseils et des opportunités.",activeMembers:"Membres actifs",joinNetwork:"Rejoignez 450+ entrepreneurs et investisseurs marocains.",trustTitle:"Ils nous font confiance",externalPortal:"Portail Interne",validatedStartups:"Startups Validées",activeInvestors:"Investisseurs Actifs",fundsRaised:"Fonds Levés en 2025",copyright:"Tous droits réservés.",invalidCredentials:"Identifiants incorrects.",trendingLive:"Tendance Live",viewFullHistory:"Voir tout l'historique",interestSignal:"Signal d'intérêt",notification:"Notification",msgInterestSent:"Vous avez signalé votre intérêt pour {name}.",activityMatch:"Nouvelle connexion entre {p1} et {p2}",activityPost:"{name} a publié : {content}",activityDeal:"{name} a levé {amount} via FundLink",activityVisit:"{p1} a visité le profil de {p2}",justNow:"À l'instant",minutesAgo:"il y a {n}m",hoursAgo:"il y a {n}h",bonjour:"Bonjour",philosophie:"Philosophie",investThesis:"Thèse d'Investissement",avgTicket:"Ticket Moyen",portfolio:"Portfolio",notificationsLabel:"Notifications",noNotifications:"Aucune notification pour le moment.",markAsRead:"Tout marquer comme lu",allNotifications:"Toutes les notifications",clearAll:"Tout effacer",msgInitiatedChat:"Vous avez initié une discussion avec {name}.",attachmentLabel:"Pièce jointe",activeSubs:"Abonnés Actifs",validatedPitches:"Pitchs Validés",retention:"Rétention",totalRevenue:"Revenue Total",madReceived:"MAD Reçus (YTD)",lastClosedDeals:"Dernières transactions clôturées",investor:"Investisseur",amount:"Montant",commission:"Commission",date:"Date",feeDirectives:"Directives Prélèvements",repondre:"Répondre",realtimeChat:"Chat en Temps Réel",monCompte:"Mon Compte",editerVotreProfil:"Éditer votre profil"},en:{title:"FundLink",subtitle:"Moroccan Startup Financial Ecosystem",heroDesc:"Connecting funds, empowering growth. The intelligent matchmaking platform for investors and entrepreneurs in Morocco.",roleStartup:"Startup",roleInvestor:"Investor",browse:"Discover",chat:"Messages",dashboard:"Dashboard",subscribe:"Subscription",logout:"Logout",plans:"FundLink Plans",trial:"15-day Free Trial",searchPlaceholder:"Search for investors, startups...",monProfil:"My Profile",maStartup:"My Startup",decouvrirEco:"Discover Ecosystem",visitesceMois:"Visits this month",nouvellesRelations:"New relationships",historiqueRecent:"Recent History",startups:"Startups",investors:"Investors",retourExploration:"Back to Explore",contacterPartenaire:"Contact Partner",detailsStartup:"Startup Details",visionStartup:"Share your vision with our investor network.",imagesGallery:"Innovation Gallery",contactFondateurs:"Contact Founders",visiterSite:"Visit Website",metriquesCles:"Key Metrics",stade:"Stage",equipe:"Team",impact:"Impact",verifieNexus:"Profile verified by FundLink.",secteur:"Sector",phase:"Phase",siteWeb:"Website",galerieImages:"Image Gallery (URLs)",biographie:"Biography / Description",localisation:"Location",valider:"Submit",annuler:"Cancel",adminHub:"Admin Hub",adminLoginTitle:"FundLink Admin",adminLoginDesc:"Restricted admin access.",secureLogin:"Secure Login",email:"Email",password:"Password",nomComplet:"Full Name / Startup",missionSlogan:"Mission / Slogan",modifierProfil:"Edit Profile",monAbonnement:"My Subscription",chatPlaceholder:"Type your message...",chatNoMessages:"No messages yet. Start the conversation!",community:"Community",feedTitle:"News Feed",feedDesc:"Discover what's happening in the ecosystem.",postComment:"Comment",postLike:"Curious",testimonialsTitle:"They found their partner on FundLink",successStory:"Success",userStories:"User POV",matchingTitle:"Smart Matches",matchingDesc:"Potential partners based on your profile",pitchDeck:"View Pitch Deck",favoris:"Favorites",interet:"Signal Interest",msgInteret:"Interest sent successfully!",completeness:"Profile Completeness",nonFavoris:"No favorites yet.",adminCommissionNote:"Note: FundLink takes a 5% commission on all profits generated through the platform.",successfulDeals:"Successful Deals",revenueNote:"Displayed revenue includes the 5% commission on finalized deals.",serviceFeeNote:"FundLink takes a 5% commission on successful deals.",completenessAlertTitle:"Boost your visibility!",completenessAlertDesc:"Your profile is {score}% complete. Complete profiles receive 3x more interest.",completenessAlertBtn:"Complete Now",progression:"Progress",convs:"Conversations",active:"ACTIVE",realtimeChat:"Real-time Discussion",partnerTyping:"Partner is typing",noMessages:"No messages yet. Start the conversation!",sent:"Message Sent",fileReady:"Ready to send",attachedFile:"Attachment",commTitle:"FundLink Community",commDesc:"Share your experience and discuss with the ecosystem in real-time.",live:"Live",firstPost:"Be the first to post in the community!",commInput:"What's on your mind?",goldenRules:"Golden Rules",rule1:"Be respectful and kind.",rule2:"Exchange advice and opportunities.",rule3:"No spam or direct advertising.",activeMembers:"Active Members",joinNetwork:"Join 450+ Moroccan entrepreneurs and investors.",trustTitle:"They trust us",externalPortal:"Internal Portal",validatedStartups:"Validated Startups",activeInvestors:"Active Investors",fundsRaised:"Funds Raised in 2025",copyright:"All rights reserved.",invalidCredentials:"Invalid credentials.",trendingLive:"Trending Live",viewFullHistory:"View full history",interestSignal:"Interest Signal",notification:"Notification",msgInterestSent:"You signaled your interest for {name}.",activityMatch:"New connection between {p1} and {p2}",activityPost:"{name} posted: {content}",activityDeal:"{name} raised {amount} via FundLink",activityVisit:"{p1} visited {p2}'s profile",justNow:"Just now",minutesAgo:"{n}m ago",hoursAgo:"{n}h ago",bonjour:"Hello",philosophie:"Philosophy",investThesis:"Investment Thesis",avgTicket:"Average Ticket",portfolio:"Portfolio",notificationsLabel:"Notifications",noNotifications:"No notifications yet.",markAsRead:"Mark all as read",allNotifications:"All notifications",clearAll:"Clear all",msgInitiatedChat:"You initiated a discussion with {name}.",attachmentLabel:"Attachment",activeSubs:"Active Subscribers",validatedPitches:"Validated Pitches",retention:"Retention",totalRevenue:"Total Revenue",madReceived:"MAD Received (YTD)",lastClosedDeals:"Last closed deals",investor:"Investor",amount:"Amount",commission:"Commission",date:"Date",feeDirectives:"Fee Directives",repondre:"Reply",realtimeChat:"Real-time Chat",monCompte:"My Account",editerVotreProfil:"Edit your profile"},ar:{title:"فاند لينك",subtitle:"المنظومة المالية للشركات الناشئة المغربية",heroDesc:"ربط الصناديق، تمكين النمو. المنصة الذكية للربط بين المستثمرين ورواد الأعمال في المغرب.",roleStartup:"شركة ناشئة",roleInvestor:"مستثمر",browse:"اكتشاف",chat:"المراسلات",dashboard:"مساحتي",subscribe:"اشتراك",logout:"خروج",plans:"خططنا",trial:"تجربة مجانية لمدة 15 يوماً",searchPlaceholder:"ابحث عن مستثمرين، شركات ناشئة...",monProfil:"ملفي الشخصي",maStartup:"شركتي الناشئة",decouvrirEco:"اكتشاف المنظومة",visitesceMois:"زيارات هذا الشهر",nouvellesRelations:"علاقات جديدة",historiqueRecent:"السجل الأخير",startups:"الشركات الناشئة",investors:"المستثمرون",retourExploration:"عودة للاكتشاف",contacterPartenaire:"الاتصال بالشريك",detailsStartup:"تفاصيل شركتي الناشئة",visionStartup:"شارك رؤيتك مع شبكة المستثمرين لدينا.",imagesGallery:"معرض الابتكار",contactFondateurs:"الاتصال بالمؤسسين",visiterSite:"زيارة الموقع",metriquesCles:"المقاييس الرئيسية",stade:"المرحلة",equipe:"الفريق",impact:"الأثر",verifieNexus:"تم التحقق من الحساب بواسطة فاند لينك.",secteur:"القطاع",phase:"المرحلة",siteWeb:"الموقع الإلكتروني",galerieImages:"معرض الصور (URLs)",biographie:"السيرة الذاتية / الوصف",localisation:"الموقِع",valider:"تأكيد",annuler:"إلغاء",adminHub:"مركز الإدارة",adminLoginTitle:"إدارة فاند لينك",adminLoginDesc:"وصول مقيد للمسؤولين فقط.",secureLogin:"دخول آمن",email:"البريد الإلكتروني",password:"كلمة المرور",nomComplet:"الاسم الكامل / الشركة",missionSlogan:"المهمة / الشعار",modifierProfil:"تعديل الملف الشخصي",monAbonnement:"اشتراكي",chatPlaceholder:"اكتب رسالتك هنا...",chatNoMessages:"لا توجد رسائل بعد. ابدأ المحادثة!",community:"المجتمع",feedTitle:"آخر الأخبار",feedDesc:"اكتشف ما يحدث في المنظومة.",postComment:"تعليق",postLike:"مهتم",testimonialsTitle:"وجدوا شركاءهم على فاند لينك",successStory:"نجاح",userStories:"آراء المستخدمين",matchingTitle:"اقتراحات ذكية",matchingDesc:"شركاء محتملون بناءً على ملفك",pitchDeck:"عرض مشروع",favoris:"المفضلة",interet:"إظهار الاهتمام",msgInteret:"تم إرسال الاهتمام بنجاح!",completeness:"اكتمال الملف",nonFavoris:"لا توجد مفضلات بعد.",adminCommissionNote:"ملاحظة: فاند لينك تقتطع عمولة بنسبة 5% على جميع الأرباح المحققة عبر المنصة.",successfulDeals:"صفقات ناجحة",revenueNote:"الدخل المعروض يشمل عمولة 5% على الصفقات النهائية.",serviceFeeNote:"فاند لينك تقتطع عمولة 5% على الصفقات الناجحة.",completenessAlertTitle:"عزز ظهورك!",completenessAlertDesc:"ملفك الشخصي مكتمل بنسبة {score}%. الملفات المكتملة تحصل على اهتمام مضاعف 3 مرات.",completenessAlertBtn:"أكمل الآن",progression:"التقدم",convs:"المحادثات",active:"نشط",realtimeChat:"محادثة فورية",partnerTyping:"الشريك يكتب الآن",noMessages:"لا توجد رسائل بعد. ابدأ المحادثة!",sent:"تم الإرسال",fileReady:"جاهز للإرسال",attachedFile:"مرفق",commTitle:"مجتمع فاند لينك",commDesc:"شارك تجربتك وناقش مع المنظومة في الوقت الفعلي.",live:"مباشر",firstPost:"كن أول من ينشر في المجتمع!",commInput:"ماذا يدور في ذهنك؟",goldenRules:"القواعد الذهبية",rule1:"كن محترمًا ولطيفًا.",rule2:"تبادل النصائح والفرص.",rule3:"لا رسائل مزعجة أو إعلانات مباشرة.",activeMembers:"الأعضاء النشطون",joinNetwork:"انضم إلى أكثر من 450 رائد أعمال ومستثمر مغربي.",trustTitle:"شركاء يثقون بنا",externalPortal:"بوابة الإدارة",validatedStartups:"شركات ناشئة معتمدة",activeInvestors:"مستثمرون نشطون",fundsRaised:"أموال مرفوعة في 2025",copyright:"جميع الحقوق محفوظة.",invalidCredentials:"بيانات الدخول غير صحيحة.",trendingLive:"تريند فوري",viewFullHistory:"مشاهدة السجل الكامل",interestSignal:"إشارة اهتمام",notification:"تنبيه",msgInterestSent:"لقد أرسلت إشارة اهتمام لـ {name}.",activityMatch:"اتصال جديد بين {p1} و {p2}",activityPost:"نشر {name}: {content}",activityDeal:"جمعت {name} مبلغ {amount} عبر فاند لينك",activityVisit:"زار {p1} ملف {p2}",justNow:"الآن",minutesAgo:"منذ {n} دقيقة",hoursAgo:"منذ {n} ساعة",bonjour:"مرحباً",philosophie:"الفلسفة",investThesis:"أطروحة الاستثمار",avgTicket:"قيمة الاستثمار المتوسطة",portfolio:"المحفظة الاستثمارية",notificationsLabel:"التنبيهات",noNotifications:"لا توجد تنبيهات حالياً.",markAsRead:"تمييز الجميع كمقروء",allNotifications:"كل التنبيهات",clearAll:"مسح الكل",msgInitiatedChat:"لقد بدأت محادثة مع {name}.",attachmentLabel:"مرفق",activeSubs:"المشتركون النشطون",validatedPitches:"العروض المعتمدة",retention:"الاحتفاظ",totalRevenue:"إجمالي الدخل",madReceived:"درهم مستلم (منذ بداية العام)",lastClosedDeals:"آخر الصفقات المغلقة",investor:"مستثمر",amount:"المبلغ",commission:"العمولة",date:"التاريخ",feeDirectives:"توجيهات الرسوم",repondre:"رد",realtimeChat:"دردشة فورية",monCompte:"حسابي",editerVotreProfil:"تعديل الملف الشخصي"}};function o(e){return se[S][e]||e}const ae=["fr","ar","en"],W="fundlink_lang";function U(e){ae.includes(e)&&(S=e,localStorage.setItem(W,e),document.documentElement.dir=S==="ar"?"rtl":"ltr",document.documentElement.lang=S,x())}window.setLanguage=U;const oe=[{id:"t1",name:"Youssef El Amrani",role:"CEO @ AgriTech Morocco",text:"Grâce à FundLink, nous avons sécurisé notre premier tour de table de 2M MAD en moins de 3 mois. La mise en relation a été fluide et professionnelle.",image:"https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"},{id:"t2",name:"Sara Bensouda",role:"Partner @ Atlas Ventures",text:"La qualité des startups sur FundLink est impressionnante. C’est devenu notre outil principal pour sourcer des deals technologiques au Maroc.",image:"https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"},{id:"t3",name:"Mehdi Tazi",role:"Founder @ DabaDrop",text:"Une plateforme indispensable pour tout entrepreneur marocain. J’y ai trouvé non seulement des fonds, mais aussi des mentors précieux.",image:"https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop"}],J=[{id:"p1",author:"Aminata Diallo",authorRole:"Investor @ Sahari Fund",content:"Nous recherchons activement des projets dans l’économie bleue autour de Dakhla. Si vous avez un MVP prêt, contactez-nous ! 🌊 #investissement #sud #maroc",likes:24,comments:5,time:"3h",avatar:"https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"},{id:"p2",author:"Karim Lahlou",authorRole:"Founder @ MediTrack",content:"Fier d’annoncer notre partenariat avec le Ministère de la Santé pour tester notre blockchain de traçabilité. FundLink nous a aidé à pitcher ce projet au bon moment.",likes:56,comments:12,time:"5h",avatar:"https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"},{id:"p3",author:"FundLink Team",authorRole:"Admin",content:"Nouveau record ! +50 startups ont rejoint l’écosystème cette semaine. Casablanca reste le hub principal, mais Agadir et Tanger montent en puissance. 🚀",likes:120,comments:18,time:"1d",avatar:"https://images.pexels.com/photos/3184398/pexels-photo-3184398.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop"}],F=[{id:"i1",name:"Atlas Ventures",image:"https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Casablanca",mission:"Fonds d'investissement dédié aux startups technologiques à fort impact.",aum:"$100M",contact:{email:"contact@atlasventures.ma",phone:"+212 522-000-000"},preferredStage:"Série A",ticketSize:"5M - 20M MAD",bio:"Fondé en 2018, Atlas Ventures est le leader du VC au Maroc.",philosophy:"Investir dans le futur technologique de l'Afrique."},{id:"i2",name:"Maroc Angels",image:"https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Rabat",mission:"Réseau de Business Angels accompagnant les entrepreneurs audacieux.",aum:"N/A",contact:{email:"info@marocangels.ma",phone:"+212 537-111-111"},preferredStage:"Seed",ticketSize:"100k - 1M MAD",bio:"Premier réseau d'investisseurs privés au Royaume.",philosophy:"Le mentorat avant tout."},{id:"i5",name:"Tanger Tech Fund",image:"https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Tanger",mission:"Investir dans les infrastructures logistiques et les startups.",aum:"$30M",contact:{email:"deal@tangertech.ma",phone:"+212 539-333-333"},preferredStage:"Early Stage",ticketSize:"1M - 5M MAD",bio:"Accélérateur de croissance pour le détroit.",philosophy:"Connecter les continents."},{id:"i6",name:"Impact Morocco",image:"https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Marrakech",mission:"Fonds à impact social et environnemental.",aum:"$15M",contact:{email:"impact@morocco.org",phone:"+212 524-444-444"},preferredStage:"Pre-Seed",ticketSize:"50k - 500k MAD",bio:"Soutenir l'économie sociale et solidaire.",philosophy:"Profit et Impact sont compatibles."},{id:"i7",name:"Sahari Capital",image:"https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Laâyoune",mission:"Accélérer l'économie du désert.",aum:"$50M",contact:{email:"contact@sahari.ma",phone:"+212 528-999-999"},preferredStage:"Growth",ticketSize:"10M - 50M MAD",bio:"Spécialiste de l'économie bleue et renouvelable.",philosophy:"Le futur est dans le Sud."}],L=[{id:"s1",name:"AgriTech Morocco",image:"https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Agadir",mission:"IA pour l'agriculture durable.",badge:"Innovation Gold",details:{sector:"AgriTech",stage:"Série A",teamSize:"25",bio:"Leader de l'irrigation connectée au Maroc.",website:"https://www.agrimaroc.ma",images:["https://images.pexels.com/photos/2252584/pexels-photo-2252584.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop","https://images.pexels.com/photos/2886937/pexels-photo-2886937.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"]}},{id:"s2",name:"SolarOasis",image:"https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Marrakech",mission:"Énergie solaire pour tous au Maroc.",badge:"Sustainability First",details:{sector:"Energy",stage:"Seed",teamSize:"12",bio:"Solution d'électrification rurale innovante.",website:"https://www.solaroasis.ma",images:["https://images.pexels.com/photos/9875414/pexels-photo-9875414.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop","https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"]}},{id:"s3",name:"DabaClean",image:"https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Casablanca",mission:"Recyclage intelligent.",badge:"Green Hero",details:{sector:"GreenTech",stage:"Early Stage",teamSize:"8",bio:"Gestion des déchets urbains.",website:"www.dabaclean.ma"}},{id:"s4",name:"Zellij Invent",image:"https://images.pexels.com/photos/159358/construction-site-build-construction-work-159358.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Fès",mission:"Matériaux écologiques.",badge:"Eco Design",details:{sector:"PropTech",stage:"Pre-Seed",teamSize:"4",bio:"Briques à base de plastique recyclé.",website:"www.zellij.ma"}},{id:"s5",name:"Couscous Express",image:"https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Rabat",mission:"Gastronomie marocaine 2.0.",badge:"Food Disruptor",details:{sector:"FoodTech",stage:"Growth",teamSize:"40",bio:"Plateforme de livraison spécialisée.",website:"www.couscous.ma"}},{id:"s6",name:"MedIT Morocco",image:"https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Casablanca",mission:"Télémédecine pour zones reculées.",badge:"HealthTech Pioneer",details:{sector:"HealthTech",stage:"Seed",teamSize:"15",bio:"Accès aux soins pour tous.",website:"www.medit.ma"}},{id:"s7",name:"FinZ",image:"https://images.pexels.com/photos/4968630/pexels-photo-4968630.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",location:"Casablanca",mission:"Paiements simplifiés pour TPE.",badge:"FinTech Rising",details:{sector:"FinTech",stage:"Early Stage",teamSize:"10",bio:"Le futur du paiement au Maroc.",website:"www.finz.ma"}}],ne=[{id:"d1",startup:"AgriTech Morocco",investor:"Atlas Ventures",amount:"2.5M MAD",date:"Oct 2023",commission:"125K MAD"},{id:"d2",startup:"SolarOasis",investor:"Maroc Angels",amount:"800K MAD",date:"Jan 2024",commission:"40K MAD"},{id:"d3",startup:"MedIT Morocco",investor:"Tanger Tech Fund",amount:"1.2M MAD",date:"Mar 2024",commission:"60K MAD"}];let S=localStorage.getItem(W)||"fr",m=null,u="browse";const K="Utilisateur Nexus",Y="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop";let O=null,p=null;function re(){const e=localStorage.getItem("fundlink_user_profile");if(e)try{return JSON.parse(e)}catch(t){console.error("Error parsing saved profile",t)}return null}function V(){localStorage.setItem("fundlink_user_profile",JSON.stringify(n))}function le(){const e=localStorage.getItem("fundlink_chat_data");if(e)try{const t=JSON.parse(e);return{messages:t.messages||[],conversations:t.conversations||null}}catch(t){console.error("Error parsing chat data",t)}return{messages:[],conversations:null}}function R(){localStorage.setItem("fundlink_chat_data",JSON.stringify({messages:b,conversations:$}))}function de(){const e=localStorage.getItem("fundlink_community_posts");if(e)try{return JSON.parse(e)}catch(t){console.error("Error parsing community posts",t)}return null}function ce(){localStorage.setItem("fundlink_community_posts",JSON.stringify(I))}function ue(){const e=localStorage.getItem("fundlink_notifications");if(e)try{return JSON.parse(e)}catch(t){console.error("Error parsing notifications",t)}return null}function Q(){localStorage.setItem("fundlink_notifications",JSON.stringify(k))}let n=re()||{id:"user-"+Math.random().toString(36).substr(2,9),name:"Utilisateur Nexus",location:"Maroc",mission:"Innover pour demain",bio:"Description de votre parcours et de votre vision pour l'écosystème.",image:Y,startupDetails:null};n.id||(n.id="user-"+Math.random().toString(36).substr(2,9));let y=!1,v="startups",A="",C=[],k=ue()||[{id:1,type:"interest",text:"Atlas Ventures est intéressé par votre profil.",time:"Il y a 10 min",read:!1},{id:2,type:"system",text:"Complétez votre biographie pour augmenter votre visibilité.",time:"Il y a 1h",read:!0}],z=!1,g="c1";const Z=le();let $=Z.conversations||[{id:"c1",partner:"Atlas Ventures",role:"investor",lastMessage:"Parfait ! Nous avons justement un pitch prêt pour SolarOasis.",unread:0,timestamp:new Date(Date.now()-6e5).toISOString()},{id:"c2",partner:"Maroc Angels",role:"investor",lastMessage:"Pouvez-vous nous envoyer votre deck complet ?",unread:3,timestamp:new Date(Date.now()-36e5).toISOString()},{id:"c3",partner:"DabaClean",role:"startup",lastMessage:"Merci pour le retour, nous revenons vers vous.",unread:0,timestamp:new Date(Date.now()-72e5).toISOString()}],b=Z.messages,I=de()||[{id:1,senderName:"Atlas Ventures",role:"investor",text:"Bienvenue à tous sur la nouvelle plateforme FundLink !",timestamp:new Date(Date.now()-864e5).toISOString()},{id:2,senderName:"BioMaroc",role:"startup",text:"C'est génial de voir l'écosystème se digitaliser.",timestamp:new Date(Date.now()-432e5).toISOString()}];window.addEventListener("DOMContentLoaded",()=>{typeof lucide<"u"&&lucide.createIcons(),pe(),x(),X()});function X(){const t=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}`;p=new WebSocket(t),p.onopen=()=>{console.log("WebSocket Connected")},p.onmessage=i=>{try{const a=JSON.parse(i.data);if(a.type==="community"){I.some(s=>s.timestamp===a.timestamp&&s.text===a.text)||(I.push(a),ce(),u==="community"&&H(document.getElementById("content-area")));return}if(a.type==="typing"){if(a.senderId!==n.id&&a.conversationId===g&&(z=a.isTyping,u==="chat")){const s=document.getElementById("typing-indicator");s&&s.classList.toggle("hidden",!z)}return}if(a.type==="read"){a.senderId!==n.id&&(b.forEach(s=>{s.conversationId===a.conversationId&&s.senderId===n.id&&(s.read=!0)}),R(),u==="chat"&&g===a.conversationId&&j(document.getElementById("content-area")));return}if(a.senderId!==n.id&&a.conversationId&&!b.some(s=>s.timestamp===a.timestamp&&s.text===a.text&&s.senderId===a.senderId)){b.push(a);const s=$.find(r=>r.id===a.conversationId);s&&(s.lastMessage=a.attachment?`[Pièce jointe: ${a.attachment.name}]`:a.text,s.timestamp=a.timestamp,g!==a.conversationId?s.unread++:sendReadReceipt(a.conversationId)),R(),u==="chat"&&j(document.getElementById("content-area")),x()}}catch(a){console.error("WebSocket message error:",a)}},p.onclose=()=>{console.warn("WebSocket Disconnected. Reconnecting..."),setTimeout(X,3e3)}}function pe(){document.querySelectorAll(".lang-selector").forEach(r=>{r.addEventListener("change",l=>{U(l.target.value)})});const e=document.getElementById("admin-form");e&&e.addEventListener("submit",r=>{r.preventDefault();const l=document.getElementById("admin-email").value,c=document.getElementById("admin-password").value,d=document.getElementById("admin-error");l==="admin@fundlink.ma"&&c==="FundLink2026!"?(d.classList.add("hidden"),toggleAdminModal(),handleLogin("admin")):d.classList.remove("hidden")});const t=document.getElementById("profile-edit-form");t&&t.addEventListener("submit",r=>{r.preventDefault();const l=document.getElementById("edit-name"),c=document.getElementById("edit-location"),d=document.getElementById("edit-mission"),f=document.getElementById("edit-bio"),h=document.getElementById("profile-preview-img");l&&(n.name=l.value),c&&(n.location=c.value),d&&(n.mission=d.value),f&&(n.bio=f.value),h&&(n.image=h.src),V();const D=document.getElementById("dropdown-user-name");D&&(D.textContent=n.name);const P=document.querySelector('button[onclick="toggleUserDropdown()"] img');P&&(P.src=n.image),toggleProfileModal(),x(),w(),k.unshift({id:Date.now(),type:"system",text:"Profil mis à jour avec succès.",time:"Maintenant",read:!1}),q()});const i=document.getElementById("edit-image-input");i&&i.addEventListener("change",xe),["edit-name","edit-location","edit-mission","edit-bio"].forEach(r=>{const l=document.getElementById(r);l&&l.addEventListener("input",B)});const s=document.getElementById("startup-details-form");s&&(["startup-mission","startup-bio","startup-sector","startup-stage","startup-team","startup-website","startup-images"].forEach(l=>{const c=document.getElementById(l);c&&(c.addEventListener("input",updateStartupProgress),c.addEventListener("change",updateStartupProgress))}),s.addEventListener("submit",l=>{l.preventDefault();const c=document.getElementById("startup-mission"),d=document.getElementById("startup-bio"),f=document.getElementById("startup-sector"),h=document.getElementById("startup-stage"),D=document.getElementById("startup-team"),P=document.getElementById("startup-website"),_=document.getElementById("startup-images");c&&(n.mission=c.value),d&&(n.bio=d.value),n.startupDetails={sector:f?f.value:"",stage:h?h.value:"",teamSize:D?D.value:"",website:P?P.value:"",images:_?_.value.split(",").map(T=>T.trim()).filter(T=>T):[]},V();const E=L.find(T=>T.id==="user-startup");E?(E.name=n.name,E.mission=n.mission,E.location=n.location,E.image=n.startupDetails.images[0]||n.image,E.details=n.startupDetails):L.push({id:"user-startup",name:n.name,image:n.startupDetails.images[0]||n.image,location:n.location,mission:n.mission,details:n.startupDetails}),toggleStartupModal(),x(),w()}))}function x(){document.documentElement.dir=S==="ar"?"rtl":"ltr",document.documentElement.lang=S,document.querySelectorAll(".lang-selector").forEach(a=>{a.value=S});const e={".trad-title":"title",".trad-subtitle":"subtitle",".trad-hero-desc":"heroDesc",".trad-role-startup":"roleStartup",".trad-role-investor":"roleInvestor",".trad-plans":"plans",".trad-trial":"trial",".trad-trust-title":"trustTitle",".trad-testimonials-title":"testimonialsTitle",".trad-validated-startups":"validatedStartups",".trad-active-investors":"activeInvestors",".trad-funds-raised":"fundsRaised",".trad-copyright":"copyright",".trad-external-portal":"externalPortal",".trad-admin-login-title":"adminLoginTitle",".trad-admin-login-desc":"adminLoginDesc",".trad-email":"email",".trad-password":"password",".trad-secure-login":"secureLogin",".trad-auth-err":"invalidCredentials",".trad-service-fee-note":"serviceFeeNote",".trad-notif-title":"notificationsLabel",".trad-mark-read":"markAsRead",".trad-my-account":"monCompte",".trad-completeness":"completeness",".trad-edit-profile-btn":"modifierProfil",".trad-my-subscription":"monAbonnement",".trad-logout":"logout",".trad-edit-profile-h2":"editerVotreProfil",".trad-name-label":"nomComplet",".trad-location-label":"localisation",".trad-mission-label":"missionSlogan",".trad-bio-label":"biographie",".trad-cancel":"annuler",".trad-save-profile":"valider",".trad-my-startup-h2":"detailsStartup",".trad-startup-vision":"visionStartup",".trad-slogan-label":"missionSlogan",".trad-secteur":"secteur",".trad-phase":"phase",".trad-team-size":"equipe",".trad-website":"siteWeb",".trad-image-gallery":"galerieImages",".trad-save-startup":"valider"};for(const[a,s]of Object.entries(e)){const r=document.querySelector(a);r&&(r.textContent=o(s))}const t=document.querySelector('header input[type="text"]');t&&(t.placeholder=o("searchPlaceholder"),t.oninput=a=>{A=a.target.value.toLowerCase(),u==="browse"&&ie(document.getElementById("content-area"))});const i=document.getElementById("testimonials-container");if(i&&!m&&(i.innerHTML=oe.map(a=>`
            <div class="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300 group">
                <i data-lucide="quote" class="w-8 h-8 text-indigo-100 mb-6 group-hover:text-indigo-200 transition-colors"></i>
                <p class="text-slate-600 leading-relaxed mb-8 italic">"${a.text}"</p>
                <div class="flex items-center gap-4">
                    <img src="${a.image}" class="w-12 h-12 rounded-2xl object-cover shadow-md" referrerPolicy="no-referrer" />
                    <div>
                        <div class="font-bold text-slate-900">${a.name}</div>
                        <div class="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">${a.role}</div>
                    </div>
                </div>
            </div>
        `).join(""),typeof lucide<"u"&&lucide.createIcons()),m){te(),w(),q(),B();const a=document.getElementById("notif-badge"),s=k.some(l=>!l.read);a&&a.classList.toggle("hidden",!s);const r={"#profile-edit-modal h2":"modifierProfil","#sub-modal h2":"plans","#sub-modal p":"trial","#startup-details-modal h2":"detailsStartup","#startup-details-modal p":"visionStartup","#admin-login-modal h2":"adminLoginTitle","#admin-login-modal p":"adminLoginDesc",'#admin-form button[type="submit"]':"secureLogin",'label[for="edit-name"]':"nomComplet",'label[for="edit-location"]':"localisation",'label[for="edit-mission"]':"missionSlogan",'label[for="edit-bio"]':"biographie",'#profile-edit-form button[type="submit"]':"valider",'#profile-edit-form button[type="button"]':"annuler"};for(const[l,c]of Object.entries(r)){const d=document.querySelector(l);d&&(d.textContent=o(c))}}}function ee(){var d,f;let e=0;const t=document.getElementById("profile-edit-modal"),i=t&&!t.classList.contains("hidden");let a=n.name,s=n.location,r=n.mission,l=n.bio,c=n.image;if(i&&(a=document.getElementById("edit-name").value,s=document.getElementById("edit-location").value,r=document.getElementById("edit-mission").value,l=document.getElementById("edit-bio").value,c=document.getElementById("profile-preview-img").src),a&&a!==K&&a.trim()!==""&&(e+=15),c&&c!==Y&&(e+=20),s&&s!=="Maroc"&&s.trim()!==""&&s!=="Marrakech"&&(e+=15),r&&r!=="Innover pour demain"&&r.trim()!==""&&(e+=15),l&&l.length>50&&!l.includes("Description de votre parcours")&&(e+=20),m==="startup"){const h=i?(d=document.getElementById("startup-bio"))==null?void 0:d.value:(f=n.startupDetails)==null?void 0:f.bio;(h&&h.length>20||n.startupDetails)&&(e+=15)}else(m==="investor"||m==="admin")&&(e+=15);return Math.min(100,e)}function B(){const e=ee(),t=document.getElementById("completeness-bar-mini"),i=document.getElementById("completeness-score-mini"),a=document.getElementById("completeness-bar-modal"),s=document.getElementById("completeness-score-modal");t&&(t.style.width=`${e}%`),i&&(i.textContent=`${e}%`),a&&(a.style.width=`${e}%`),s&&(s.textContent=`${e}% complété`),a&&(e<40?a.className="bg-red-500 h-full transition-all duration-700":e<80?a.className="bg-amber-500 h-full transition-all duration-700":a.className="bg-emerald-500 h-full transition-all duration-700")}function me(){const e=ee();return e===100?"":`
        <div id="profile-completeness-alert" class="bg-indigo-600 rounded-[32px] p-6 mb-12 text-white shadow-xl shadow-indigo-600/20 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative z-[5] group transition-all hover:scale-[1.01]">
            <div class="absolute -right-12 -top-12 w-48 h-48 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors"></div>
            <div class="flex items-center gap-6 relative z-10 text-center md:text-left flex-col md:flex-row">
                <div class="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                    <i data-lucide="sparkles" class="w-8 h-8"></i>
                </div>
                <div class="flex-1">
                    <h4 class="text-xl font-bold mb-1">${o("completenessAlertTitle")}</h4>
                    <p class="text-white/80 text-sm max-w-md">${o("completenessAlertDesc").replace("{score}",`<span class="alert-score font-black text-white">${e}%</span>`)}</p>
                </div>
            </div>
            <div class="flex items-center gap-6 relative z-10 w-full md:w-auto">
                <div class="flex-1 md:w-48">
                    <div class="flex justify-between text-[10px] uppercase font-black tracking-widest mb-2 opacity-80">
                        <span>${o("progression")}</span>
                        <span class="alert-score">${e}%</span>
                    </div>
                    <div class="h-2 bg-white/20 rounded-full overflow-hidden">
                        <div class="alert-bar bg-white h-full transition-all duration-1000" style="width: ${e}%"></div>
                    </div>
                </div>
                <button onclick="openEditProfile()" class="px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition-all shadow-lg hover:shadow-xl whitespace-nowrap">${o("completenessAlertBtn")}</button>
            </div>
        </div>
    `}window.handleLogin=function(e){m=e;const t=document.getElementById("landing-page"),i=document.getElementById("app-shell");t&&t.classList.add("hidden"),i&&i.classList.remove("hidden");const a=document.getElementById("user-avatar"),s=document.getElementById("sidebar-container"),r=document.getElementById("dropdown-user-name");e==="admin"?(a&&(a.style.backgroundImage="none",a.textContent="",a.className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-sm"),s&&(s.className="w-64 bg-slate-900 text-white border-r border-slate-800 flex flex-col p-6 sticky top-0 h-screen transition-all duration-300 z-40 overflow-hidden"),u="admin-dashboard",r&&(r.textContent="Administrateur")):(n.name===K&&(n.name=e==="startup"?"Innovateur Maroc":"Club Angels Casablanca",n.mission=e==="startup"?"Révolutionner la logistique urbaine.":"Accompagner l'amorçage technologique.",n.location=e==="startup"?"Tanger":"Casablanca",V()),a&&(a.style.backgroundImage=`url('${n.image}')`,a.setAttribute("referrerPolicy","no-referrer"),a.textContent=""),r&&(r.textContent=n.name),s&&(s.className="w-64 bg-slate-50 text-slate-900 border-r border-slate-200 flex flex-col p-6 lg:sticky top-0 h-screen transition-all duration-300 z-[100] overflow-hidden"),u="browse"),y=!1,x()};window.logout=function(){m=null;const e=document.getElementById("landing-page"),t=document.getElementById("app-shell");e&&e.classList.remove("hidden"),t&&t.classList.add("hidden");const i=document.getElementById("user-dropdown");i&&i.classList.add("hidden")};window.toggleSidebar=function(){y=!y;const e=document.getElementById("sidebar-container"),t=document.getElementById("sidebar-restore-btn"),i=document.getElementById("sidebar-overlay");window.innerWidth<=1024?y?(e&&e.classList.remove("mobile-open"),i&&i.classList.add("hidden")):(e&&e.classList.add("mobile-open"),i&&i.classList.remove("hidden")):e&&(e.style.transform="",e.style.width="",e.style.padding="",e.style.opacity="",y?(e.classList.add("sidebar-collapsed"),t&&t.classList.remove("hidden")):(e.classList.remove("sidebar-collapsed"),t&&t.classList.add("hidden")))};window.addEventListener("resize",()=>{if(window.innerWidth>1024){const e=document.getElementById("sidebar-container"),t=document.getElementById("sidebar-overlay");e&&(e.classList.remove("mobile-open"),e.classList.remove("sidebar-collapsed")),t&&t.classList.add("hidden"),y=!1}});window.toggleNotifications=function(){const e=document.getElementById("notifications-dropdown");e&&(e.classList.toggle("hidden"),e.classList.contains("hidden")||q())};window.markAllRead=function(){k.forEach(e=>e.read=!0),Q(),x()};function q(){const e=document.getElementById("notifications-list");if(e){if(k.length===0){e.innerHTML=`<div class="p-8 text-center text-slate-300 text-xs">${o("noNotifications")}</div>`;return}e.innerHTML=k.map(t=>`
        <div class="px-4 py-3 hover:bg-slate-50 cursor-pointer transition-colors border-b border-slate-50 relative group">
            ${t.read?"":'<div class="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-indigo-600"></div>'}
            <div class="flex gap-3">
                <div class="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                    <i data-lucide="${t.type==="interest"?"zap":"bell"}" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0">
                    <div class="text-[11px] text-slate-700 leading-tight ${t.read?"":"font-bold"}">${t.text}</div>
                    <div class="text-[9px] text-slate-400 mt-1 uppercase font-bold">${t.time}</div>
                </div>
            </div>
        </div>
    `).join(""),typeof lucide<"u"&&lucide.createIcons()}}window.toggleUserDropdown=function(){const e=document.getElementById("user-dropdown");e&&e.classList.toggle("hidden")};function te(){const e=document.getElementById("main-nav");if(!e)return;let t=[],i="",a="";m==="admin"?(t=[{id:"admin-dashboard",icon:"shield-check",label:o("adminHub")},{id:"browse",icon:"users",label:o("browse")},{id:"chat",icon:"activity",label:o("chat")}],i="bg-white/10 text-white shadow-sm",a="text-slate-400 hover:text-white"):(t=[{id:"browse",icon:"search",label:o("browse")},{id:"community",icon:"users",label:o("community")},{id:"chat",icon:"message-circle",label:o("chat")}],i="bg-indigo-600 text-white shadow-md",a="text-slate-500 hover:text-indigo-600 hover:bg-white"),e.innerHTML=t.map(s=>`
        <button onclick="setView('${s.id}')" class="w-full flex items-center justify-between p-3 rounded-2xl transition-all duration-200 group ${u===s.id?i:a}">
            <div class="flex items-center gap-3">
                <i data-lucide="${s.icon}" class="w-5 h-5"></i>
                <span class="text-sm font-semibold">${s.label}</span>
            </div>
            ${s.id==="chat"?'<div class="w-2 h-2 rounded-full bg-indigo-400 group-hover:scale-125 transition-transform"></div>':""}
            ${s.id==="dashboard"&&u!=="dashboard"?'<div class="w-2 h-2 rounded-full bg-emerald-400"></div>':""}
        </button>
    `).join(""),typeof lucide<"u"&&lucide.createIcons()}window.setView=function(e){u=e,window.innerWidth<=1024&&!y&&toggleSidebar(),te(),w()};function w(){const e=document.getElementById("content-area");if(e){if(e.innerHTML="",e.classList.add("view-transition"),setTimeout(()=>e.classList.remove("view-transition"),300),m==="admin"&&u==="admin-dashboard"){be(e);return}u==="browse"?ie(e):u==="chat"?j(e):u==="dashboard"?he(e):u==="investor-profile"?ve(e):u==="startup-profile"?fe(e):u==="community"&&H(e),typeof lucide<"u"&&lucide.createIcons()}}function ie(e){v||(v=m==="investor"?"startups":"investors");let t=v==="startups"?L:F;A&&(t=t.filter(i=>i.name.toLowerCase().includes(A)||i.location.toLowerCase().includes(A)||i.mission.toLowerCase().includes(A))),e.innerHTML=`
        <div class="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto px-4 py-8">
            ${me()}
            <div class="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-slate-100 pb-10 mb-12">
                <div>
                     <nav class="flex items-center gap-2 text-[10px] font-bold text-indigo-600 uppercase tracking-widest mb-4">
                        <span class="opacity-50">${o("title")}</span>
                        <i data-lucide="chevron-right" class="w-3 h-3"></i>
                        <span>${o(v)}</span>
                     </nav>
                     <h2 class="text-4xl font-black text-slate-900 tracking-tight">${o("decouvrirEco")}</h2>
                     <p class="text-slate-500 mt-2 text-lg">${o("heroDesc")}</p>
                </div>
                
                <div class="bg-slate-100 p-1.5 rounded-[24px] flex gap-1 shadow-inner">
                    <button onclick="setBrowseTab('startups')" class="px-8 py-3 rounded-[20px] text-xs font-black transition-all flex items-center gap-2 ${v==="startups"?"bg-white text-indigo-600 shadow-xl scale-105":"text-slate-400 hover:text-slate-600"}">
                        <i data-lucide="rocket" class="w-4 h-4"></i> ${o("startups")}
                    </button>
                    <button onclick="setBrowseTab('investors')" class="px-8 py-3 rounded-[20px] text-xs font-black transition-all flex items-center gap-2 ${v==="investors"?"bg-white text-indigo-600 shadow-xl scale-105":"text-slate-400 hover:text-slate-600"}">
                        <i data-lucide="briefcase" class="w-4 h-4"></i> ${o("investors")}
                    </button>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                <!-- Main Content -->
                <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 order-1">
                    ${t.map(i=>`
                        <div class="bg-white p-3 rounded-[40px] shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group border border-slate-100/50">
                            <div class="relative aspect-[16/10] rounded-[32px] overflow-hidden mb-6">
                                <img src="${i.image}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
                                
                                <!-- Floating Badges with better positioning -->
                                <div class="absolute top-4 left-4 flex flex-col gap-2">
                                    <div class="px-3 py-1.5 bg-indigo-600/90 backdrop-blur rounded-xl text-[9px] font-black text-white shadow-lg uppercase tracking-widest">
                                        ${(Math.random()*10+90).toFixed(0)}% Match
                                    </div>
                                    <div class="px-3 py-1.5 bg-white/90 backdrop-blur rounded-xl text-[9px] font-black text-slate-900 shadow-md uppercase tracking-widest flex items-center gap-1.5">
                                        <i data-lucide="map-pin" class="w-3 h-3 text-indigo-600"></i> ${i.location}
                                    </div>
                                </div>

                                <button onclick="toggleFavorite(event, '${i.id}')" class="absolute bottom-4 right-4 p-3 bg-white/95 backdrop-blur rounded-2xl text-indigo-600 shadow-xl hover:scale-110 active:scale-95 transition-all z-20">
                                    <i data-lucide="heart" class="w-4 h-4 ${C.includes(i.id)?"fill-indigo-600":""}"></i>
                                </button>
                            </div>

                            <div class="px-6 pb-6 mt-2">
                                <div class="flex justify-between items-start mb-3">
                                    <h3 class="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight">${i.name}</h3>
                                </div>

                                <div class="flex flex-wrap items-center gap-2 mb-4">
                                    ${i.badge?`<span class="px-2.5 py-1 bg-amber-50 text-amber-700 rounded-lg text-[9px] font-black uppercase tracking-tight border border-amber-200/50 flex items-center gap-1.5"><i data-lucide="award" class="w-3 h-3"></i> ${i.badge}</span>`:""}
                                    <span class="px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[9px] font-black uppercase tracking-tight border border-indigo-100/50">${v==="startups"?"Série A":"Gold Partner"}</span>
                                </div>

                                <p class="text-slate-500 line-clamp-2 leading-relaxed text-xs mb-8">${i.mission}</p>
                                
                                <div class="flex items-center justify-between pt-6 border-t border-slate-50">
                                    <div class="flex -space-x-2">
                                        ${["https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=30&h=30&fit=crop","https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=30&h=30&fit=crop","https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=30&h=30&fit=crop"].map(a=>`<div class="w-7 h-7 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center overflow-hidden"><img src="${a}" class="w-full h-full object-cover"></div>`).join("")}
                                        <div class="w-7 h-7 rounded-full border-2 border-white bg-indigo-50 text-[8px] font-bold text-indigo-600 flex items-center justify-center tracking-tighter cursor-help" title="+12 connections">+12</div>
                                    </div>
                                    <div class="flex gap-2">
                                        <button onclick="${v==="investors"?`showInvestorProfile('${i.id}')`:`showStartupProfile('${i.id}')`}" class="p-3 bg-slate-50 text-slate-400 hover:bg-white hover:text-indigo-600 rounded-[18px] transition-all border border-transparent hover:border-slate-100 shadow-sm" title="Voir détails">
                                            <i data-lucide="layout-template" class="w-4 h-4"></i>
                                        </button>
                                        <button onclick="startChatWith('${i.id}', '${i.name}')" class="px-6 py-3 bg-indigo-600 text-white rounded-[20px] font-bold text-[11px] shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/40 transition-all flex items-center gap-2">
                                            <i data-lucide="message-circle" class="w-3.5 h-3.5"></i> ${o("chat")}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join("")}
                </div>

                <!-- Trending Sidebar -->
                <div class="lg:col-span-4 space-y-10 order-2 lg:order-2">
                    <div class="bg-indigo-900 rounded-[48px] p-10 text-white shadow-2xl shadow-indigo-900/20">
                        <h4 class="text-xs font-bold uppercase tracking-widest opacity-60 mb-8 border-b border-white/10 pb-4">${o("trendingLive")}</h4>
                        <div class="space-y-8">
                            ${[{key:"activityMatch",p:{p1:"Atlas Ventures",p2:"AgriTech Morocco"},t:"12m",type:"match"},{key:"activityPost",p:{name:"Mehdi Tazi",content:`"Besoin d'un mentor en FinTech"`},t:"45m",type:"post"},{key:"activityDeal",p:{name:"SolarOasis",amount:"500k MAD"},t:"1h",type:"deal"},{key:"activityVisit",p:{p1:"Maroc Angels",p2:"finDarem"},t:"2h",type:"match"}].map(i=>{let a=o(i.key);for(const[s,r]of Object.entries(i.p))a=a.replace(`{${s}}`,r);return`
                                    <div class="flex gap-4 group cursor-pointer">
                                        <div class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-indigo-500 transition-colors">
                                            <i data-lucide="${i.type==="match"?"link":i.type==="post"?"message-square":"trending-up"}" class="w-4 h-4 text-white"></i>
                                        </div>
                                        <div>
                                            <div class="text-xs leading-relaxed font-medium mb-1">${a}</div>
                                            <div class="text-[8px] font-black uppercase opacity-40">${i.t} • ${o("live")}</div>
                                        </div>
                                    </div>
                                `}).join("")}
                        </div>
                        <button class="w-full mt-10 py-4 border border-white/10 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-all">
                             ${o("viewFullHistory")}
                        </button>
                    </div>

                    <div class="bg-white rounded-[48px] p-10 border border-slate-100">
                        <h4 class="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">${o("community")}</h4>
                        <div class="space-y-6">
                            ${J.slice(0,2).map(i=>`
                                <div class="space-y-4">
                                    <div class="flex items-center gap-3">
                                        <img src="${i.avatar}" class="w-8 h-8 rounded-full border border-slate-100" referrerPolicy="no-referrer" />
                                        <div class="text-[10px] font-bold text-slate-800 truncate">${i.author}</div>
                                    </div>
                                    <p class="text-xs text-slate-500 line-clamp-2 italic leading-relaxed">"${i.content}"</p>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,typeof lucide<"u"&&lucide.createIcons()}window.toggleFavorite=function(e,t){e&&e.stopPropagation();const i=C.indexOf(t);i===-1?C.push(t):C.splice(i,1),w()};window.sendInterestSignal=function(e,t){const i=o("msgInterestSent").replace("{name}",t);k.unshift({id:Date.now(),type:"interest",text:i,time:o("justNow"),read:!1}),Q(),ge(i,"interest"),x()};function ge(e,t="system"){const i=document.getElementById("notification-banner-container");if(!i)return;const a=document.createElement("div"),s=t==="interest"?"bg-indigo-600":"bg-slate-900",r=t==="interest"?"zap":"bell",l=o(t==="interest"?"interestSignal":"notification");a.className=`${s} text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-in slide-in-from-right-4 duration-500 pointer-events-auto cursor-pointer hover:scale-105 transition-transform`,a.innerHTML=`
        <div class="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
            <i data-lucide="${r}" class="w-4 h-4"></i>
        </div>
        <div class="flex-1">
            <div class="text-[10px] font-black uppercase tracking-widest opacity-60 mb-0.5">${l}</div>
            <div class="text-xs font-bold leading-relaxed">${e}</div>
        </div>
        <button class="opacity-40 hover:opacity-100 transition-opacity">
            <i data-lucide="x" class="w-4 h-4"></i>
        </button>
    `,i.appendChild(a),typeof lucide<"u"&&lucide.createIcons(),a.querySelector("button").onclick=d=>{d.stopPropagation(),c(a)},setTimeout(()=>{c(a)},5e3);function c(d){d.classList.add("animate-out","fade-out","slide-out-to-right-4"),setTimeout(()=>{d.parentNode===i&&i.removeChild(d)},500)}}function G(){let e=0;return n.name&&(e+=20),n.location&&(e+=20),n.mission&&(e+=20),n.bio&&n.bio!=="Description de votre parcours et de votre vision pour l'écosystème."&&(e+=20),n.startupDetails&&(e+=20),e}window.setBrowseTab=function(e){v=e,w()};window.showInvestorProfile=function(e){O=e,u="investor-profile",w()};window.showStartupProfile=function(e){O=e,u="startup-profile",w()};window.startChatWith=function(e,t){b.push({role:"system",text:o("msgInitiatedChat").replace("{name}",t),timestamp:new Date().toISOString()}),setView("chat")};function ve(e){const t=F.find(i=>i.id===O);t&&(e.innerHTML=`
        <div class="space-y-8 animate-in fade-in duration-500 max-w-5xl mx-auto">
            <button onclick="setView('browse')" class="flex items-center gap-2 text-slate-400 hover:text-emerald-900 font-bold text-sm transition-colors mb-4">
                <i data-lucide="arrow-left" class="w-4 h-4"></i> ${o("retourExploration")}
            </button>

            <div class="bg-white rounded-[40px] shadow-xl border border-slate-100 overflow-hidden">
                <div class="h-64 relative">
                    <img src="${t.image}" class="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div class="absolute bottom-8 left-8 text-white">
                        <div class="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">${t.location}</div>
                        <h2 class="text-4xl font-serif font-bold">${t.name}</h2>
                    </div>
                </div>

                <div class="p-8 md:p-12">
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <!-- Left Column: Info -->
                        <div class="lg:col-span-2 space-y-12">
                            <section>
                                <h3 class="text-xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
                                    <i data-lucide="book-open" class="w-5 h-5"></i> ${o("biographie")}
                                </h3>
                                <p class="text-slate-600 leading-relaxed text-lg">${t.bio}</p>
                            </section>

                            <section>
                                <h3 class="text-xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
                                    <i data-lucide="lightbulb" class="w-5 h-5"></i> ${o("philosophie")}
                                </h3>
                                <div class="bg-indigo-50/50 p-8 rounded-3xl border border-indigo-100 italic text-indigo-800 leading-relaxed">
                                    "${t.philosophy}"
                                </div>
                            </section>

                            <section>
                                <h3 class="text-xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
                                    <i data-lucide="target" class="w-5 h-5"></i> ${o("investThesis")}
                                </h3>
                                <p class="text-slate-500 italic mb-6 border-l-4 border-indigo-200 pl-4 leading-relaxed">
                                    ${t.investmentFocusDesc||"Stratégie d'investissement diversifiée sur les secteurs porteurs du Maroc."}
                                </p>
                                <div class="flex flex-wrap gap-3">
                                    ${(t.focus||["Technologie","Maroc","Impact"]).map(i=>`
                                        <span class="px-5 py-2 bg-indigo-50 text-indigo-700 rounded-2xl text-sm font-bold border border-indigo-100 shadow-sm transition-transform hover:scale-105">${i}</span>
                                    `).join("")}
                                </div>
                            </section>

                            <section>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                                    <div class="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                        <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">${o("phase")}</div>
                                        <div class="text-lg font-bold text-indigo-900">${t.preferredStage}</div>
                                    </div>
                                    <div class="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                                        <div class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">${o("avgTicket")}</div>
                                        <div class="text-lg font-bold text-indigo-900">${t.ticketSize}</div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h3 class="text-xl font-bold text-indigo-900 mb-6 flex items-center gap-3">
                                    <i data-lucide="history" class="w-5 h-5"></i> ${o("portfolio")}
                                </h3>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    ${(t.pastInvestments||["Startup A","Startup B"]).map(i=>`
                                        <div class="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
                                            <div class="w-12 h-12 bg-emerald-900 text-white rounded-xl flex items-center justify-center font-bold shadow-lg">${i.charAt(0)}</div>
                                            <div>
                                                <div class="font-bold text-slate-800">${i}</div>
                                                <div class="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Startup Portfolio</div>
                                            </div>
                                        </div>
                                    `).join("")}
                                </div>
                            </section>
                        </div>

                        <!-- Right Column: Sidebar -->
                        <div class="space-y-8">
                            <div class="bg-emerald-900 p-8 md:p-10 rounded-[40px] text-white shadow-2xl shadow-emerald-900/20 relative overflow-hidden">
                                <div class="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                                
                                <h4 class="text-xs font-bold uppercase tracking-widest opacity-60 mb-8 border-b border-white/10 pb-4">Contact</h4>
                                
                                <div class="space-y-8">
                                    <div class="group cursor-pointer">
                                        <div class="text-[10px] opacity-40 uppercase font-bold mb-2">Capital Géré</div>
                                        <div class="text-2xl font-black tracking-tight">${t.aum}</div>
                                    </div>

                                    <div class="space-y-5">
                                        <div class="flex items-center gap-4 hover:translate-x-1 transition-transform">
                                            <div class="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center"><i data-lucide="mail" class="w-4 h-4"></i></div>
                                            <div class="min-w-0">
                                                <div class="text-[8px] opacity-40 uppercase font-bold">${o("email")}</div>
                                                <div class="text-sm font-bold truncate">${t.contact.email}</div>
                                            </div>
                                        </div>
                                        <div class="flex items-center gap-4 hover:translate-x-1 transition-transform">
                                            <div class="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center"><i data-lucide="phone" class="w-4 h-4"></i></div>
                                            <div class="min-w-0">
                                                <div class="text-[8px] opacity-40 uppercase font-bold">Tel</div>
                                                <div class="text-sm font-bold">${t.contact.phone}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <button onclick="sendInterestSignal('${t.id}', '${t.name}')" class="w-full bg-emerald-500 text-white py-4 rounded-2xl font-bold text-sm hover:shadow-lg hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center gap-2 mb-4">
                                    <i data-lucide="zap" class="w-4 h-4 text-white"></i> ${o("interet")}
                                </button>
                                <button onclick="startChatWith('${t.id}', '${t.name}')" class="w-full bg-white text-emerald-900 py-4 rounded-2xl font-bold text-sm hover:shadow-lg hover:-translate-y-1 transition-all active:scale-95">
                                    ${o("contacterPartenaire")}
                                </button>
                            </div>

                            <div class="p-6 border border-slate-100 rounded-[32px] flex items-center gap-4">
                                 <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                                    <i data-lucide="shield-check" class="w-6 h-6"></i>
                                 </div>
                                 <div class="text-xs font-medium text-slate-500">${o("verifieNexus")}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `)}function fe(e){var i,a,s,r,l,c;const t=L.find(d=>d.id===O);t&&(e.innerHTML=`
        <div class="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div class="max-w-5xl mx-auto">
                <button onclick="setView('browse')" class="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-8 hover:-translate-x-2 transition-transform">
                    <i data-lucide="arrow-left" class="w-4 h-4"></i> ${o("retourExploration")}
                </button>

                <div class="bg-white rounded-[60px] shadow-xl border border-slate-100 overflow-hidden">
                    <div class="h-80 relative">
                        <img src="${t.image}" class="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                        <div class="absolute bottom-12 left-12">
                            <div class="flex items-center gap-3 mb-4">
                                <span class="px-4 py-1.5 bg-indigo-500 text-white rounded-full text-[10px] font-black uppercase tracking-widest bg-opacity-90 backdrop-blur">
                                    ${t.location}
                                </span>
                                <span class="px-4 py-1.5 bg-white text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                                    ${((i=t.details)==null?void 0:i.sector)||"Innovation"}
                                </span>
                            </div>
                            <h1 class="text-5xl font-black text-white tracking-tight">${t.name}</h1>
                        </div>
                    </div>

                    <div class="p-12 md:p-20 grid grid-cols-1 lg:grid-cols-3 gap-20">
                        <div class="lg:col-span-2 space-y-16">
                            <section>
                                <h3 class="text-2xl font-serif font-bold text-slate-800 mb-6 italic">"${t.mission}"</h3>
                                <p class="text-slate-500 leading-relaxed text-lg">
                                    ${((a=t.details)==null?void 0:a.bio)||"Cette startup révolutionne son secteur avec une vision audacieuse pour le marché marocain et africain."}
                                </p>
                            </section>

                            <section>
                                <h3 class="text-xl font-bold text-slate-800 mb-8 flex items-center gap-3">
                                    <i data-lucide="layout-grid" class="w-5 h-5 text-indigo-600"></i> ${o("metriquesCles")}
                                </h3>
                                <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
                                    <div class="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                        <div class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">${o("stade")}</div>
                                        <div class="text-lg font-bold text-slate-800">${((s=t.details)==null?void 0:s.stage)||"Seed"}</div>
                                    </div>
                                    <div class="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                        <div class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">${o("equipe")}</div>
                                        <div class="text-lg font-bold text-slate-800">${((r=t.details)==null?void 0:r.teamSize)||"Non spécifié"}</div>
                                    </div>
                                     <div class="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                                        <div class="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">${o("impact")}</div>
                                        <div class="text-lg font-bold text-slate-800">Élevé</div>
                                    </div>
                                </div>
                            </section>

                            <section>
                                <h3 class="text-xl font-bold text-slate-800 mb-8">${o("imagesGallery")}</h3>
                                <div class="grid grid-cols-2 gap-4">
                                    ${(((l=t.details)==null?void 0:l.images)||[t.image,t.image]).slice(0,4).map(d=>`
                                        <img src="${d}" class="w-full aspect-video object-cover rounded-3xl shadow-sm border border-slate-100" referrerPolicy="no-referrer" />
                                    `).join("")}
                                </div>
                            </section>
                        </div>

                        <div class="space-y-8">
                            <div class="bg-indigo-600 p-10 rounded-[48px] text-white shadow-2xl shadow-indigo-600/20">
                                <h4 class="text-xs font-bold uppercase tracking-widest opacity-60 mb-8 border-b border-white/10 pb-4">Actions</h4>
                                <div class="space-y-4">
                                    <button onclick="sendInterestSignal('${t.id}', '${t.name}')" class="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold text-sm hover:shadow-lg transition-all flex items-center justify-center gap-2">
                                        <i data-lucide="zap" class="w-4 h-4"></i> ${o("interet")}
                                    </button>
                                    <button onclick="startChatWith('${t.id}', '${t.name}')" class="w-full bg-white text-indigo-600 py-4 rounded-2xl font-bold text-sm hover:shadow-lg transition-all">
                                        ${o("contactFondateurs")}
                                    </button>
                                    <button onclick="alert('Le pitch deck est en cours de chargement... (Démo)')" class="w-full bg-indigo-500 text-white py-4 rounded-2xl font-bold text-sm hover:shadow-lg transition-all flex items-center justify-center gap-2">
                                        <i data-lucide="file-text" class="w-4 h-4"></i> ${o("pitchDeck")}
                                    </button>
                                    <a href="${((c=t.details)==null?void 0:c.website)||"#"}" target="_blank" class="block w-full text-center py-4 rounded-2xl font-bold text-sm border border-white/20 hover:bg-white/10 transition-all">
                                        ${o("visiterSite")}
                                    </a>
                                </div>
                                <div class="mt-10 pt-10 border-t border-white/10 flex items-center gap-4">
                                    <i data-lucide="shield-check" class="w-6 h-6 opacity-40"></i>
                                    <p class="text-[10px] opacity-60 font-medium">${o("verifieNexus")}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,typeof lucide<"u"&&lucide.createIcons())}function j(e){if(!e)return;const t=[...$].sort((s,r)=>new Date(r.timestamp)-new Date(s.timestamp)),i=$.find(s=>s.id===g);e.innerHTML=`
        <div class="h-[calc(100vh-140px)] md:h-[calc(100vh-200px)] bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden flex animate-in zoom-in-95 duration-300">
            <div class="w-80 border-r border-slate-100 flex flex-col hidden lg:flex bg-slate-50/30">
                <div class="p-6 font-bold border-b border-slate-100 text-slate-800 flex justify-between items-center bg-white">
                    ${o("convs")}
                    <span class="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full font-black tracking-widest">${$.length} ${o("active")}</span>
                </div>
                <div class="flex-1 overflow-y-auto">
                    ${t.map(s=>{const r=s.id===g;return`
                            <div onclick="window.switchConversation('${s.id}')" class="p-5 border-b border-slate-50 hover:bg-white cursor-pointer flex items-center gap-4 transition-all relative ${r?"bg-white border-l-4 border-l-indigo-600":""}">
                                <div class="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-600/10">
                                    ${s.partner.charAt(0)}
                                </div>
                                <div class="flex-1 min-w-0">
                                    <div class="flex justify-between items-center mb-1">
                                        <div class="text-sm font-bold ${s.unread>0?"text-slate-900":"text-slate-700"} truncate">${s.partner}</div>
                                        <div class="text-[9px] text-slate-400 font-medium">${new Date(s.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</div>
                                    </div>
                                    <div class="flex justify-between items-center">
                                        <div class="text-[11px] ${s.unread>0?"text-slate-900 font-bold":"text-slate-400"} truncate pr-2">${s.lastMessage}</div>
                                        ${s.unread>0?`
                                            <div class="w-5 h-5 bg-indigo-600 text-white rounded-full flex items-center justify-center text-[9px] font-black">${s.unread}</div>
                                        `:""}
                                    </div>
                                </div>
                            </div>
                        `}).join("")}
                </div>
            </div>
            <div class="flex-1 flex flex-col bg-[#fdfdfd]">
                <div class="px-6 py-4 bg-white border-b border-slate-50 flex items-center justify-between">
                    <div class="flex items-center gap-3">
                        <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span class="text-[10px] font-black uppercase tracking-widest text-slate-400 hidden sm:inline">${o("realtimeChat")}</span>
                    </div>
                    
                    ${i?`
                        <div class="flex items-center gap-3 bg-indigo-50/50 px-4 py-2 rounded-2xl border border-indigo-100/50 max-w-[200px] sm:max-w-none">
                             <div class="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-sm shrink-0">
                                ${i.partner.charAt(0)}
                             </div>
                             <div class="min-w-0">
                                <div class="text-xs font-bold text-slate-800 truncate leading-tight">${i.partner}</div>
                                <div class="text-[9px] font-bold text-indigo-600 uppercase tracking-tighter truncate leading-tight mt-0.5">${i.role}</div>
                             </div>
                        </div>
                    `:""}

                    <div id="typing-indicator" class="flex gap-1 items-center ${z?"":"hidden"} animate-pulse">
                        <span class="w-1 h-1 bg-indigo-600 rounded-full"></span>
                        <span class="w-1 h-1 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                        <span class="w-1 h-1 bg-indigo-600 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                        <span class="text-[9px] text-slate-400 uppercase font-black tracking-widest ml-1">${o("partnerTyping")}</span>
                    </div>
                </div>
                <div id="chat-messages" class="flex-1 p-6 space-y-4 overflow-y-auto relative">
                    ${b.filter(s=>s.conversationId===g).length===0?`
                        <div class="h-full flex flex-col items-center justify-center text-slate-300 space-y-2">
                            <i data-lucide="message-circle" class="w-12 h-12"></i>
                            <p class="text-sm">${o("noMessages")}</p>
                        </div>
                    `:b.filter(s=>s.conversationId===g).map((s,r)=>`
                        <div class="flex flex-col ${s.senderId===n.id?"items-end":"items-start"} animate-message space-y-1">
                            <div class="${s.senderId===n.id?"bg-emerald-900 text-white rounded-tr-none":"bg-slate-100 text-slate-800 rounded-tl-none"} p-4 rounded-3xl text-sm max-w-xs shadow-sm">
                                <div class="text-[8px] font-bold uppercase mb-1 opacity-60">${s.senderName} • ${new Date(s.timestamp).toLocaleTimeString()}</div>
                                <div class="flex flex-col gap-2">
                                    ${s.text?`<div>${s.text}</div>`:""}
                                    ${s.attachment?`
                                        <div class="flex items-center gap-3 p-3 bg-white/10 rounded-xl border border-white/10 hover:bg-white/20 transition-colors cursor-pointer" onclick="window.downloadAttachment('${s.attachment.data}', '${s.attachment.name}')">
                                            <div class="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                                                <i data-lucide="file-text" class="w-4 h-4 text-white"></i>
                                            </div>
                                            <div class="min-w-0">
                                                <div class="text-[10px] font-bold truncate">${s.attachment.name}</div>
                                                <div class="text-[8px] opacity-60 uppercase">${(s.attachment.size/1024).toFixed(1)} KB</div>
                                            </div>
                                            <i data-lucide="download" class="w-3 h-3 ml-auto opacity-60 group-hover:opacity-100"></i>
                                        </div>
                                    `:""}
                                    <div class="flex items-center justify-end -mb-1 mt-1">
                                        <span class="text-[9px] opacity-40 mr-2">${new Date(s.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</span>
                                        ${s.senderId===n.id?`
                                            <i data-lucide="check-check" class="w-3.5 h-3.5 ${s.read?"text-indigo-400":"text-white/30"}"></i>
                                        `:""}
                                    </div>
                                </div>
                            </div>
                        </div>
                    `).join("")}
                    ${z?`
                        <div class="flex justify-start animate-message">
                            <div class="bg-slate-100 p-4 rounded-3xl rounded-tl-none flex gap-1 items-center">
                                <div class="typing-dot"></div>
                                <div class="typing-dot"></div>
                                <div class="typing-dot"></div>
                            </div>
                        </div>
                    `:""}
                    
                </div>
                <form id="chat-form" class="p-4 bg-white border-t border-slate-100 flex gap-3 items-center" onsubmit="window.handleSendMessage(event)">
                    <input type="file" id="chat-file-input" class="hidden" onchange="window.handleChatFileSelect(event)">
                    <button type="button" onclick="document.getElementById('chat-file-input').click()" class="p-4 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-2xl transition-all active:scale-95">
                        <i data-lucide="paperclip" class="w-5 h-5"></i>
                    </button>
                    <input type="text" id="chat-input" placeholder="${o("chatPlaceholder")}" class="flex-1 bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-emerald-900 outline-none shadow-inner" autocomplete="off" oninput="window.handleChatInput(event)">
                    <button type="submit" class="bg-emerald-900 text-white p-4 rounded-2xl hover:shadow-lg transition-all active:scale-95">
                        <i data-lucide="send" class="w-5 h-5"></i>
                    </button>
                </form>
            </div>
        </div>
        <div id="attachment-preview" class="hidden fixed bottom-24 right-8 bg-white p-4 rounded-2xl shadow-2xl border border-indigo-100 animate-in slide-in-from-bottom-2 duration-300 z-50 flex items-center gap-4">
             <div class="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                <i data-lucide="file-check" class="w-5 h-5"></i>
             </div>
             <div class="min-w-0">
                <div class="text-xs font-bold text-slate-800 truncate max-w-[150px]" id="preview-filename">Fichier</div>
                <div class="text-[10px] text-slate-400 font-bold uppercase">${o("fileReady")}</div>
             </div>
             <button onclick="window.clearAttachment()" class="p-2 hover:bg-red-50 text-red-500 rounded-lg transition-colors">
                <i data-lucide="x" class="w-4 h-4"></i>
             </button>
        </div>
    `;const a=document.getElementById("chat-messages");a&&(a.scrollTop=a.scrollHeight),typeof lucide<"u"&&lucide.createIcons()}let N=null,M=null;window.handleChatInput=function(e){!p||p.readyState!==WebSocket.OPEN||(N||p.send(JSON.stringify({type:"typing",conversationId:g,senderId:n.id,isTyping:!0})),clearTimeout(N),N=setTimeout(()=>{p.send(JSON.stringify({type:"typing",conversationId:g,senderId:n.id,isTyping:!1})),N=null},2e3))};window.handleChatFileSelect=function(e){const t=e.target.files[0];if(t){const i=new FileReader;i.onload=a=>{M={name:t.name,size:t.size,type:t.type,data:a.target.result};const s=document.getElementById("attachment-preview"),r=document.getElementById("preview-filename");s&&r&&(r.textContent=t.name,s.classList.remove("hidden"))},i.readAsDataURL(t)}};window.clearAttachment=function(){M=null;const e=document.getElementById("attachment-preview");e&&e.classList.add("hidden");const t=document.getElementById("chat-file-input");t&&(t.value="")};window.handleSendMessage=function(e){e.preventDefault();const t=document.getElementById("chat-input"),i=t.value.trim();if((i||M)&&p&&p.readyState===WebSocket.OPEN){const a={type:"chat",conversationId:g,senderId:n.id,senderName:n.name,role:m||"Guest",text:i,attachment:M,timestamp:new Date().toISOString(),read:!1};p.send(JSON.stringify(a)),b.push(a),R(),t.value="",window.clearAttachment();const s=$.find(r=>r.id===g);s&&(s.lastMessage=M?`[Pièce jointe: ${M.name}]`:i,s.timestamp=a.timestamp,s.unread=0),j(document.getElementById("content-area"))}};window.sendReadReceipt=function(e){p&&p.readyState===WebSocket.OPEN&&p.send(JSON.stringify({type:"read",conversationId:e,senderId:n.id}))};window.switchConversation=function(e){g=e;const t=$.find(i=>i.id===e);t&&(t.unread=0,window.sendReadReceipt(e)),R(),j(document.getElementById("content-area"))};window.downloadAttachment=function(e,t){const i=document.createElement("a");i.href=e,i.download=t,document.body.appendChild(i),i.click(),document.body.removeChild(i)};function he(e){e.innerHTML=`
        <div class="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-top-4 duration-500">
            <!-- Simple Header -->
            <div class="bg-indigo-600 text-white p-12 rounded-[48px] shadow-2xl relative overflow-hidden">
                <div class="absolute top-0 right-0 p-8 opacity-10">
                    <i data-lucide="link" class="w-32 h-32"></i>
                </div>
                <div class="relative z-10">
                    <h2 class="text-4xl font-bold mb-2">${o("bonjour")}, ${n.name}</h2>
                    <p class="text-indigo-100 italic mb-8">" ${n.mission} "</p>
                    
                    <div class="max-w-md">
                        <div class="flex items-center justify-between mb-2 text-xs font-bold text-indigo-200">
                            <span>${o("completeness")}</span>
                            <span>${G()}%</span>
                        </div>
                        <div class="h-2 bg-indigo-900/30 rounded-full overflow-hidden">
                            <div class="h-full bg-emerald-400 rounded-full transition-all duration-1000" style="width: ${G()}%"></div>
                        </div>
                    </div>

                    <div class="mt-8 flex flex-wrap gap-4">
                        <button onclick="openEditProfile()" class="px-6 py-3 bg-white text-indigo-600 rounded-2xl font-bold hover:shadow-lg transition-all flex items-center gap-2">
                             <i data-lucide="user-cog" class="w-4 h-4"></i> ${o("monProfil")}
                        </button>
                        ${m==="startup"?`
                            <button onclick="openStartupModal()" class="px-6 py-3 bg-indigo-500 text-white rounded-2xl font-bold hover:shadow-lg transition-all flex items-center gap-2 border border-indigo-400">
                                <i data-lucide="rocket" class="w-4 h-4"></i> ${o("maStartup")}
                            </button>
                        `:""}
                        <button onclick="setView('browse')" class="px-6 py-3 bg-indigo-700/50 text-white border border-indigo-400 rounded-2xl font-bold hover:bg-indigo-400 transition-all">
                             ${o("decouvrirEco")}
                        </button>
                    </div>
                </div>
            </div>

            <!-- Modern Status Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div class="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex items-center gap-6 group hover:border-indigo-200 transition-all">
                    <div class="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <i data-lucide="eye" class="w-8 h-8"></i>
                    </div>
                    <div>
                        <div class="text-4xl font-black text-slate-800">2.4k</div>
                        <div class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">${o("visitesceMois")}</div>
                    </div>
                </div>

                <div class="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex items-center gap-6 group hover:border-indigo-200 transition-all">
                    <div class="w-16 h-16 bg-amber-50 text-amber-600 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <i data-lucide="zap" class="w-8 h-8"></i>
                    </div>
                    <div>
                        <div class="text-4xl font-black text-slate-800">12</div>
                        <div class="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">${o("nouvellesRelations")}</div>
                    </div>
                </div>
            </div>

            <!-- Smart Matching Section -->
            <div class="bg-indigo-50/50 border border-indigo-100 rounded-[48px] p-10 space-y-8">
                <div class="flex items-baseline justify-between">
                    <h3 class="text-2xl font-bold text-slate-800 flex items-center gap-3">
                        <i data-lucide="sparkles" class="w-6 h-6 text-indigo-600"></i> ${o("matchingTitle")}
                    </h3>
                    <p class="text-xs text-indigo-400 font-bold uppercase tracking-widest animate-pulse">AI-POWERED</p>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    ${(m==="startup"?F:L).slice(0,2).map((t,i)=>`
                        <div class="bg-white p-6 rounded-[32px] border border-white hover:border-indigo-200 transition-all flex items-center gap-6 group cursor-pointer" onclick="${m==="startup"?`showInvestorProfile('${t.id}')`:`showStartupProfile('${t.id}')`}">
                             <img src="${t.image}" class="w-16 h-16 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                             <div class="flex-1 min-w-0">
                                 <div class="flex items-center justify-between mb-1">
                                     <div class="font-bold text-slate-900 truncate">${t.name}</div>
                                     <div class="text-[10px] font-black text-indigo-600">${92+i}%</div>
                                 </div>
                                 <div class="text-[10px] text-slate-400 line-clamp-1">${t.mission}</div>
                                 <div class="mt-2 flex items-center gap-1">
                                     <div class="h-1 flex-1 bg-slate-100 rounded-full overflow-hidden">
                                         <div class="h-full bg-indigo-500 rounded-full" style="width: ${92+i}%"></div>
                                     </div>
                                 </div>
                             </div>
                        </div>
                    `).join("")}
                </div>
            </div>

            </div>

            <!-- Favorites Section -->
            <div class="space-y-8">
                <h3 class="text-2xl font-bold text-slate-800 flex items-center gap-3">
                    <i data-lucide="heart" class="w-6 h-6 text-indigo-600"></i> ${o("favoris")}
                </h3>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    ${C.length===0?`
                        <div class="col-span-full p-12 bg-white rounded-[48px] border border-slate-100 text-center text-slate-400">
                            <i data-lucide="folder-open" class="w-12 h-12 mx-auto mb-4 opacity-20"></i>
                            <p>${o("nonFavoris")}</p>
                        </div>
                    `:C.map(t=>{const i=[...L,...F].find(a=>a.id===t);return i?`
                            <div class="bg-white p-6 rounded-[32px] border border-slate-100 hover:shadow-lg transition-all group flex flex-col items-center">
                                <img src="${i.image}" class="w-20 h-20 rounded-2xl object-cover mb-4" referrerPolicy="no-referrer" />
                                <div class="font-bold text-slate-800 text-center">${i.name}</div>
                                <button onclick="toggleFavorite(event, '${i.id}')" class="mt-4 text-[10px] font-bold text-slate-400 hover:text-red-500 uppercase tracking-widest">
                                    Retirer
                                </button>
                            </div>
                        `:""}).join("")}
                </div>
            </div>

            <!-- Community Feed -->
            <div class="space-y-8">
                <div class="flex items-baseline justify-between">
                    <h3 class="text-2xl font-bold text-slate-800 flex items-center gap-3">
                        <i data-lucide="layout-grid" class="w-6 h-6 text-indigo-600"></i> ${o("feedTitle")}
                    </h3>
                    <p class="text-xs text-slate-400 font-medium">${o("feedDesc")}</p>
                </div>
                
                <div class="space-y-6">
                    ${J.map(t=>`
                        <div class="bg-white p-8 rounded-[48px] border border-slate-100 shadow-sm hover:shadow-lg transition-all">
                            <div class="flex justify-between items-start mb-6">
                                <div class="flex items-center gap-4">
                                    <img src="${t.avatar}" class="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-sm" referrerPolicy="no-referrer" />
                                    <div>
                                        <div class="font-bold text-slate-900">${t.author}</div>
                                        <div class="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">${t.authorRole}</div>
                                    </div>
                                </div>
                                <div class="text-[10px] font-bold text-slate-300 uppercase tracking-widest">${t.time}</div>
                            </div>
                            
                            <p class="text-slate-600 leading-relaxed mb-8 text-lg">
                                ${t.content}
                            </p>
                            
                            <div class="flex items-center gap-6 pt-6 border-t border-slate-50">
                                <button class="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors">
                                    <i data-lucide="heart" class="w-4 h-4"></i>
                                    <span class="text-xs font-bold uppercase tracking-widest">${t.likes} ${o("postLike")}</span>
                                </button>
                                <button class="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors">
                                    <i data-lucide="message-circle" class="w-4 h-4"></i>
                                    <span class="text-xs font-bold uppercase tracking-widest">${t.comments} ${o("postComment")}</span>
                                </button>
                                <div class="flex-1"></div>
                                <button onclick="startChatWith('system', '${t.author}')" class="p-2 bg-slate-50 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                                    <i data-lucide="send" class="w-4 h-4"></i>
                                </button>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </div>

            <!-- Simplified Activity List -->
            <div class="space-y-6">
                <h3 class="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <i data-lucide="calendar" class="w-5 h-5 text-indigo-600"></i> ${o("historiqueRecent")}
                </h3>
                <div class="space-y-4">
                    ${[1,2,3].map(t=>`
                        <div class="bg-white p-6 rounded-3xl border border-slate-100 flex justify-between items-center hover:shadow-md transition-shadow">
                            <div class="flex items-center gap-4">
                                <div class="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-indigo-600">
                                    <i data-lucide="message-square" class="w-5 h-5"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-slate-800">Message reçu de Atlas Ventures</div>
                                    <div class="text-xs text-slate-400 mt-1 flex items-center gap-2">
                                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> ${o("hoursAgo").replace("{n}","2")}
                                    </div>
                                </div>
                            </div>
                            <button onclick="setView('chat')" class="text-indigo-600 font-bold text-xs uppercase tracking-widest hover:underline">${o("repondre")||"Répondre"}</button>
                        </div>
                    `).join("")}
                </div>
            </div>
        </div>
    `,typeof lucide<"u"&&lucide.createIcons()}function be(e){e.innerHTML=`
        <div class="space-y-10 animate-in fade-in duration-500 p-10 bg-slate-900 min-h-screen text-white rounded-[48px] shadow-2xl">
            <div class="flex justify-between items-center">
                <div>
                     <h2 class="text-4xl font-bold text-white tracking-tight">Console Command Center</h2>
                     <p class="text-slate-500 mt-2">FundLink Technical Oversight & Platform Health</p>
                </div>
                <div class="flex flex-col gap-2 items-end">
                     <div class="px-5 py-2 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center gap-3">
                         <div class="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
                         <span class="text-[9px] font-bold text-amber-300 uppercase">${o("adminCommissionNote")}</span>
                     </div>
                     <div class="flex gap-4">
                         <div class="px-5 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center gap-3">
                             <div class="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                             <span class="text-[10px] font-bold text-indigo-300 uppercase">System: Operational</span>
                         </div>
                         <div class="px-5 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-3">
                             <div class="w-2 h-2 rounded-full bg-emerald-500"></div>
                             <span class="text-[10px] font-bold text-emerald-300 uppercase">Uptime: 99.9%</span>
                         </div>
                     </div>
                </div>
            </div>

            <!-- Analytics Row -->
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div class="bg-slate-800/50 p-8 rounded-[36px] border border-slate-700">
                    <div class="flex justify-between items-start mb-6 text-indigo-400">
                        <i data-lucide="users" class="w-6 h-6"></i>
                        <span class="text-[8px] font-bold text-emerald-400">+12%</span>
                    </div>
                    <div class="text-4xl font-black">4,821</div>
                    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2">${o("activeSubs")}</div>
                </div>
                <div class="bg-slate-800/50 p-8 rounded-[36px] border border-slate-700">
                    <div class="flex justify-between items-start mb-6 text-emerald-400">
                        <i data-lucide="zap" class="w-6 h-6"></i>
                        <span class="text-[8px] font-bold text-emerald-400">+28%</span>
                    </div>
                    <div class="text-4xl font-black">1,540</div>
                    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2">${o("validatedPitches")}</div>
                </div>
                <div class="bg-slate-800/50 p-8 rounded-[36px] border border-slate-700">
                    <div class="flex justify-between items-start mb-6 text-blue-400">
                        <i data-lucide="trending-up" class="w-6 h-6"></i>
                    </div>
                    <div class="text-4xl font-black text-white">82%</div>
                    <div class="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2">${o("retention")}</div>
                </div>
                <div class="bg-indigo-600 p-8 rounded-[36px]">
                    <div class="flex justify-between items-start mb-6 text-white/60 font-bold text-[8px] uppercase tracking-widest">
                        ${o("totalRevenue")}
                    </div>
                    <div class="text-4xl font-black">3.1M</div>
                    <div class="text-[10px] font-bold text-white/50 uppercase tracking-widest mt-2">${o("madReceived")}</div>
                    <p class="text-[7px] text-white/30 italic mt-1 leading-tight">${o("revenueNote")}</p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <!-- Successful Deals Table -->
                <div class="lg:col-span-2 bg-slate-800/80 p-8 rounded-[48px] border border-slate-700">
                    <div class="flex justify-between items-center mb-8">
                        <div>
                            <h3 class="font-bold text-xl">${o("successfulDeals")}</h3>
                            <p class="text-xs text-slate-500 tracking-tighter mt-1">${o("lastClosedDeals")}</p>
                        </div>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-left">
                            <thead class="text-[10px] font-bold text-slate-500 uppercase">
                                <tr>
                                    <th class="pb-6">Startup</th>
                                    <th class="pb-6">${o("investor")}</th>
                                    <th class="pb-6">${o("amount")}</th>
                                    <th class="pb-6">${o("commission")}</th>
                                    <th class="pb-6">${o("date")}</th>
                                </tr>
                            </thead>
                            <tbody class="text-sm">
                                ${ne.map(t=>`
                                    <tr class="border-t border-slate-700/50">
                                        <td class="py-4 font-bold text-indigo-400">${t.startup}</td>
                                        <td class="py-4 text-slate-300">${t.investor}</td>
                                        <td class="py-4 font-black">${t.amount}</td>
                                        <td class="py-4 text-emerald-400 font-bold">${t.commission}</td>
                                        <td class="py-4 text-slate-500 text-xs">${t.date}</td>
                                    </tr>
                                `).join("")}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="bg-indigo-900/50 p-8 rounded-[40px] border border-indigo-500/20">
                    <h4 class="text-xs font-bold uppercase tracking-widest text-indigo-300 mb-6 border-b border-indigo-800 pb-4">${o("feeDirectives")}</h4>
                    <div class="space-y-6">
                        <div class="flex gap-4">
                            <i data-lucide="percent" class="w-5 h-5 text-indigo-400 shrink-0"></i>
                            <p class="text-[10px] text-indigo-200/70 leading-relaxed">${o("adminCommissionNote")}</p>
                        </div>
                        <div class="flex gap-4">
                            <i data-lucide="shield-check" class="w-5 h-5 text-indigo-400 shrink-0"></i>
                            <p class="text-[10px] text-indigo-200/70 leading-relaxed">Transactions sécurisées par protocole FundLink-Escrow.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,typeof lucide<"u"&&lucide.createIcons()}window.toggleAdminModal=function(){const e=document.getElementById("admin-login-modal");e&&e.classList.toggle("hidden")};window.toggleProfileModal=function(){const e=document.getElementById("profile-edit-modal");e&&(e.classList.toggle("hidden"),e.classList.contains("hidden")||typeof lucide<"u"&&lucide.createIcons())};window.openEditProfile=function(){const e=document.getElementById("edit-name"),t=document.getElementById("edit-location"),i=document.getElementById("edit-mission"),a=document.getElementById("edit-bio"),s=document.getElementById("edit-role-display"),r=document.getElementById("profile-preview-img");e&&(e.value=n.name),t&&(t.value=n.location),i&&(i.value=n.mission),a&&(a.value=n.bio),s&&(s.value=m==="startup"?"Startup / Fondateur":m==="admin"?"Administrateur":"Investisseur / Business Angel"),r&&(r.src=n.image),toggleProfileModal(),B()};window.resetProfileImage=function(){const e="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop";document.getElementById("profile-preview-img").src=e,n.image=e,B()};function xe(e){const t=e.target.files[0];if(t){const i=new FileReader;i.onload=a=>{document.getElementById("profile-preview-img").src=a.target.result,n.image=a.target.result,B()},i.readAsDataURL(t)}}window.toggleStartupModal=function(){const e=document.getElementById("startup-details-modal");e&&e.classList.toggle("hidden")};window.openStartupModal=function(){const e=document.getElementById("startup-mission"),t=document.getElementById("startup-bio");if(e&&(e.value=n.mission||""),t&&(t.value=n.bio||""),n.startupDetails){const i=document.getElementById("startup-sector"),a=document.getElementById("startup-stage"),s=document.getElementById("startup-team"),r=document.getElementById("startup-website"),l=document.getElementById("startup-images");i&&(i.value=n.startupDetails.sector),a&&(a.value=n.startupDetails.stage),s&&(s.value=n.startupDetails.teamSize),r&&(r.value=n.startupDetails.website),l&&(l.value=n.startupDetails.images.join(", "))}updateStartupProgress(),toggleStartupModal()};window.updateStartupProgress=function(){const e=["startup-mission","startup-bio","startup-sector","startup-stage","startup-team","startup-website","startup-images"];let t=0;e.forEach(r=>{const l=document.getElementById(r);l&&l.value.trim()!==""&&t++});const i=Math.round(t/e.length*100),a=document.getElementById("startup-progress-bar"),s=document.getElementById("startup-progress-text");a&&s&&(a.style.width=`${i}%`,s.textContent=`${i}% Complet`,i<40?(a.className="h-full bg-red-500 transition-all duration-500",s.className="text-xs font-black text-red-500 uppercase tracking-widest"):i<100?(a.className="h-full bg-amber-500 transition-all duration-500",s.className="text-xs font-black text-amber-500 uppercase tracking-widest"):(a.className="h-full bg-emerald-500 transition-all duration-500",s.className="text-xs font-black text-emerald-500 uppercase tracking-widest"))};window.toggleSubscriptionModal=function(){const e=document.getElementById("sub-modal");e&&e.classList.toggle("hidden")};function H(e){if(!e)return;e.innerHTML=`
        <div class="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div class="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-slate-100 pb-8">
                <div>
                    <h2 class="text-4xl font-black text-slate-900 tracking-tight">${o("commTitle")}</h2>
                    <p class="text-slate-500 mt-2">${o("commDesc")}</p>
                </div>
                <div class="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-2xl border border-emerald-100 font-bold text-xs">
                    <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    ${o("live")}
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <!-- Posts Area -->
                <div class="lg:col-span-2 space-y-4">
                    <div id="community-posts" class="bg-white rounded-[32px] border border-slate-100 p-6 md:p-8 shadow-sm space-y-6 max-h-[600px] overflow-y-auto">
                        ${I.length===0?`
                            <div class="p-12 text-center text-slate-300">
                                <i data-lucide="messages-square" class="w-12 h-12 mx-auto mb-4 opacity-20"></i>
                                <p>${o("firstPost")}</p>
                            </div>
                        `:I.map(i=>`
                            <div class="flex gap-4 group animate-in slide-in-from-left-2 duration-300">
                                <div class="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-400 shrink-0 uppercase">
                                    ${i.senderName.charAt(0)}
                                </div>
                                <div class="flex-1">
                                    <div class="flex items-center gap-2 mb-1">
                                        <span class="font-bold text-slate-800 text-sm">${i.senderName}</span>
                                        <span class="px-2 py-0.5 bg-slate-50 text-[8px] font-black uppercase tracking-widest text-slate-400 rounded-md border border-slate-100">${i.role}</span>
                                        <span class="text-[10px] text-slate-400 font-medium ml-auto">${new Date(i.timestamp).toLocaleTimeString()}</span>
                                    </div>
                                    <p class="text-slate-600 text-sm leading-relaxed">${i.text}</p>
                                </div>
                            </div>
                        `).join("")}
                    </div>

                    <!-- New Post Form -->
                    <form onsubmit="window.handleSendCommunityMessage(event)" class="bg-white rounded-[32px] border border-slate-100 p-4 flex gap-4 shadow-xl shadow-slate-200/40 sticky bottom-4">
                        <input type="text" id="community-input" placeholder="${o("commInput")}" class="flex-1 bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm focus:ring-2 focus:ring-indigo-600 outline-none w-full" autocomplete="off">
                        <button type="submit" class="bg-indigo-600 text-white p-4 rounded-2xl hover:shadow-lg transition-all active:scale-95 shrink-0 flex items-center justify-center">
                            <i data-lucide="send" class="w-5 h-5"></i>
                        </button>
                    </form>
                </div>

                <!-- Trending / Guidelines -->
                <div class="space-y-6">
                    <div class="bg-indigo-900 rounded-[32px] p-8 text-white shadow-xl shadow-indigo-900/20 relative overflow-hidden">
                        <div class="absolute -top-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                        <h3 class="text-lg font-bold mb-4 relative z-10">${o("goldenRules")}</h3>
                        <ul class="space-y-4 text-xs opacity-80 relative z-10 leading-relaxed">
                            <li class="flex items-start gap-2"><i data-lucide="check-circle-2" class="w-3 h-3 text-emerald-400 shrink-0 mt-0.5"></i> ${o("rule1")}</li>
                            <li class="flex items-start gap-2"><i data-lucide="check-circle-2" class="w-3 h-3 text-emerald-400 shrink-0 mt-0.5"></i> ${o("rule2")}</li>
                            <li class="flex items-start gap-2"><i data-lucide="check-circle-2" class="w-3 h-3 text-emerald-400 shrink-0 mt-0.5"></i> ${o("rule3")}</li>
                        </ul>
                    </div>

                    <div class="bg-white rounded-[32px] border border-slate-100 p-8">
                        <h3 class="text-sm font-black uppercase tracking-widest text-slate-400 mb-6">${o("activeMembers")}</h3>
                        <div class="flex -space-x-3 mb-6">
                            <div class="w-8 h-8 rounded-full border-2 border-white bg-indigo-100"></div>
                            <div class="w-8 h-8 rounded-full border-2 border-white bg-emerald-100"></div>
                            <div class="w-8 h-8 rounded-full border-2 border-white bg-blue-100"></div>
                            <div class="w-8 h-8 rounded-full border-2 border-white bg-amber-100"></div>
                            <div class="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px] font-bold">+12</div>
                        </div>
                        <p class="text-[10px] text-slate-400 leading-relaxed font-medium">${o("joinNetwork")}</p>
                    </div>
                </div>
            </div>
        </div>
    `;const t=document.getElementById("community-posts");t&&(t.scrollTop=t.scrollHeight),typeof lucide<"u"&&lucide.createIcons()}window.handleSendCommunityMessage=function(e){e.preventDefault();const t=document.getElementById("community-input"),i=t.value.trim();if(i&&p&&p.readyState===WebSocket.OPEN){const a={type:"community",senderId:n.id,senderName:n.name,role:m||"Guest",text:i,timestamp:new Date().toISOString()};p.send(JSON.stringify(a)),I.some(s=>s.timestamp===a.timestamp&&s.text===a.text)||(I.push(a),H(document.getElementById("content-area"))),t.value=""}};
