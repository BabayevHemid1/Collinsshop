import { Product, FaqItem, ReviewItem } from '../types';

export const STORE_SETTINGS = {
  storeName: 'Collins Shop',
  phone: '994509878913',
  phoneFormatted: '+994 50 987 89 13',
  whatsappNumber: '994509878913',
  telegramUsername: 'hemidbabayev',
  instagramHandle: 'collinsshop_az',
  email: 'destek@collinsshop.az',
  workingHours: '7/24 Avtomatik və Canlı Dəstək',
  guaranteeNote: '100% Orijinal və Zəmanətli Xidmət'
};

export const PRODUCTS: Product[] = [
  // AI & İş & Təhsil
  {
    id: 'gemini-ai-pro-individual',
    name: 'Gemini AI Pro Individual',
    category: 'work',
    categoryLabel: 'İş / AI',
    description: 'Google-un ən qabaqcıl süni intellekt modeli (Gemini Advanced & Pro), sənəd analizi və kod təhlil imkanları.',
    iconName: 'Bot',
    brandColor: 'from-blue-600 to-purple-600',
    badge: 'Top AI ✨',
    guaranteeText: '100% Zəmanət',
    deliveryTime: '5 Dəqiqə',
    plans: [
      { duration: '18 Aylıq', price: 18 }
    ],
    popularPlanIndex: 0,
    features: ['Gemini Advanced & Pro imkanları', 'Mətn, Kod və Fayl analizi', 'Ultra sürətli cavab müddəti', 'Şəxsi hesab aktivasiyası']
  },
  {
    id: 'canva-pro-individual',
    name: 'Canva Pro Individual',
    category: 'work',
    categoryLabel: 'İş / Dizayn',
    description: '100M+ premium şəkillər, şablonlar, arxa fon silmə aləti və AI generatoru.',
    iconName: 'Palette',
    brandColor: 'from-purple-600 to-indigo-600',
    badge: 'Dizayn 🎨',
    guaranteeText: '100% Zəmanət',
    deliveryTime: '5 Dəqiqə',
    plans: [
      { duration: 'Individual', price: 5 }
    ],
    popularPlanIndex: 0,
    features: ['Öz poçtunuza lisenziya dəvəti', '1-Click Arxa fon silmə', 'Premium şablon və AI imkanları', 'Brand Kit & Şrift yükləmə']
  },
  {
    id: 'coursera-plus-individual',
    name: 'Coursera Plus Individual',
    category: 'work',
    categoryLabel: 'Təhsil',
    description: '7,000+ dünyasəviyyəli kurslar, sertifikatlar, Google, IBM və top universitet dərslərinə tam giriş.',
    iconName: 'FileText',
    brandColor: 'from-blue-500 to-indigo-700',
    badge: 'Sertifikatlı 🎓',
    guaranteeText: '100% Zəmanət',
    deliveryTime: '10 Dəqiqə',
    plans: [
      { duration: '12 Aylıq', price: 19 }
    ],
    popularPlanIndex: 0,
    features: ['7000+ kurs və İxtisaslaşma', 'Universitet və şirkət sertifikatları', 'Limitsiz dərslərə giriş', 'Şəxsi profil aktivləşməsi']
  },

  // Striminq
  {
    id: 'netflix-premium-individual',
    name: 'Netflix Premium Individual',
    category: 'streaming',
    categoryLabel: 'Striminq',
    description: 'Şəxsi Ultra HD (4K) profil, dil seçimi, reklamsız izləmə və bütün filmlər/seriallar.',
    iconName: 'Tv',
    brandColor: 'from-red-600 to-rose-700',
    badge: 'Bestseller 🔥',
    guaranteeText: '100% Zəmanət',
    deliveryTime: '5-10 Dəqiqə',
    plans: [
      { duration: '1 Aylıq', price: 6 }
    ],
    popularPlanIndex: 0,
    features: ['4K Ultra HD + HDR keyfiyyət', 'Şəxsi PIN kodlu profil', 'Bütün cihazlarda istifadə', 'Azərbaycan və Türk altyazıları']
  },
  {
    id: 'youtube-premium-individual',
    name: 'Youtube Premium Individual',
    category: 'streaming',
    categoryLabel: 'Striminq',
    description: 'Reklamsız videolar, arxa fonda səs dinləmə, YouTube Music Premium daxildir.',
    iconName: 'Youtube',
    brandColor: 'from-red-500 to-red-700',
    badge: 'Çox Satılan 🎵',
    guaranteeText: '100% Zəmanət',
    deliveryTime: '5 Dəqiqə',
    plans: [
      { duration: '1 Aylıq', price: 6 },
      { duration: '3 Aylıq', price: 18 }
    ],
    popularPlanIndex: 0,
    features: ['Tam reklamsız video təcrübəsi', 'Arxa fonda (Background) oxutma', 'YouTube Music Premium hədiyyə', 'Oflayn baxış üçün endirmə']
  },
  {
    id: 'spotify-premium-individual',
    name: 'Spotify Premium Individual',
    category: 'streaming',
    categoryLabel: 'Striminq',
    description: 'Şəxsi hesabınıza qoşulma, offline dinləmə, yüksək səs keyfiyyəti və reklamsız musiqi.',
    iconName: 'Music',
    brandColor: 'from-emerald-500 to-green-600',
    badge: 'Trend 🎧',
    guaranteeText: '100% Zəmanət',
    deliveryTime: '5 Dəqiqə',
    plans: [
      { duration: '1 Aylıq', price: 6 },
      { duration: '3 Aylıq', price: 16 },
      { duration: '6 Aylıq', price: 30 },
      { duration: '12 Aylıq', price: 65 }
    ],
    popularPlanIndex: 0,
    features: ['Şəxsi poçt ünvanınıza qoşulma', 'Limitsiz mahnı ötürmə', 'Oflayn rejimdə endirmə', 'Bütün cihazlarla sinxronizasiya']
  }
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Sifariş etdikdən sonra məhsul necə və nə qədər vaxta çatdırılır?',
    answer: 'Ödəniş təsdiqləndikdən dərhal sonra (orta hesabla 5-15 dəqiqə ərzində) hesaba giriş məlumatları və ya lisenziya kodları seçdiyiniz WhatsApp və ya Telegram çatınıza göndərilir.'
  },
  {
    id: 'faq-2',
    question: 'Məhsullara zəmanət verilirmi?',
    answer: 'Bəli, tam 100% zəmanət veririk! Aldığınız abunəlik müddəti ərzində yarana biləcək hər hansı texniki çətinlikdə hesab dərhal bərpa edilir və ya yenisi ilə əvəzlənir.'
  },
  {
    id: 'faq-3',
    question: 'Hansı ödəniş üsulları qəbul olunur?',
    answer: 'BirBank, Leobank, İstənilən Bank kartı (Kartdan-karta), həmçinin MilliÖN və eManat terminalları vasitəsilə rahatlıqla ödəniş edə bilərsiniz.'
  },
  {
    id: 'faq-4',
    question: 'Abunəlik öz şəxsi hesabıma qoşulur yoxsa hazır hesab verilir?',
    answer: 'Məhsulun növündən asılıdır. Məsələn, Spotify və Canva Pro rəsmi olaraq öz şəxsi e-poçt ünvanınıza qoşulur. Netflix və YouTube Premium üçün isə sizə şəxsi individual abunəlik aktiv olunur.'
  },
  {
    id: 'faq-5',
    question: 'Topdan alış və ya reseller əməkdaşlığı mümkündür mü?',
    answer: 'Bəli, böyük həcmdə sifariş verən müştərilərimiz və resellerlər üçün xüsusi endirimli qiymət cədvəli təklif edirik. Əlaqə bölməsindən bizə yazaraq ətraflı məlumat ala bilərsiniz.'
  }
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Elvin Məmmədov',
    avatarText: 'EM',
    productName: 'Netflix Premium Individual',
    rating: 5,
    comment: 'Ödənişdən 4 dəqiqə sonra hesabımı göndərdilər. Şəxsi profil çox rahatdır, çox sağ olun!',
    date: 'Dünən'
  },
  {
    id: 'rev-2',
    name: 'Leyla Əliyeva',
    avatarText: 'LƏ',
    productName: 'Canva Pro Individual',
    rating: 5,
    comment: 'Canva Pro-nu öz mail ünvanıma qoşdular. Bütün şablonlar və Background Remover anında açıldı.',
    date: '3 gün əvvəl'
  },
  {
    id: 'rev-3',
    name: 'Rəşad Qasımov',
    avatarText: 'RQ',
    productName: 'Spotify Premium Individual',
    rating: 5,
    comment: 'Spotify 12 aylıq paketi aldım, şəxsi hesabım dərhal Premium oldu. Zəmanət və dəstəkləri mükəmməldir.',
    date: '1 həftə əvvəl'
  },
  {
    id: 'rev-4',
    name: 'Kamran Həsənov',
    avatarText: 'KH',
    productName: 'Gemini AI Pro Individual',
    rating: 5,
    comment: 'Gemini AI Pro 18 aylıq paketi sifariş etdim. Telegram üzərindən əlaqə saxladılar, dərhal aktiv etdilər. Operativ xidmət!',
    date: '2 həftə əvvəl'
  }
];
