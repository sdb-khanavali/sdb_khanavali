export type Language = 'en' | 'kn';

export interface FullMealItem {
  id: string;
  nameEn: string;
  nameKn: string;
  descEn: string;
  descKn: string;
  tagEn: string;
  tagKn: string;
}

export const FULL_MEAL_ITEMS: FullMealItem[] = [
  {
    id: 'jolada-roti',
    nameEn: 'Jolada Roti',
    nameKn: 'ಜೋಳದ ರೊಟ್ಟಿ',
    descEn: 'Hand-patted soft North Karnataka jowar flatbread, served hot.',
    descKn: 'ಬಿಸಿ ಬಿಸಿಯಾದ ಮೃದುವಾದ ಉತ್ತರ ಕರ್ನಾಟಕದ ಜೋಳದ ರೊಟ್ಟಿ.',
    tagEn: 'Unlimited',
    tagKn: 'ಅನಿಯಮಿತ',
  },
  {
    id: 'chapathi',
    nameEn: 'Fresh Chapathi',
    nameKn: 'ತಾಜಾ ಚಪಾತಿ',
    descEn: 'Whole-wheat homestyle phulkas brushed lightly for soft texture.',
    descKn: 'ಮನೆ ಶೈಲಿಯ ಮೃದುವಾದ ಗೋಧಿ ಚಪಾತಿ.',
    tagEn: 'Unlimited',
    tagKn: 'ಅನಿಯಮಿತ',
  },
  {
    id: 'brinjal-curry',
    nameEn: 'Brinjal Curry (Ennegayi)',
    nameKn: 'ಎಣ್ಣೆಗಾಯಿ (ಬದನೆಕಾಯಿ ಪಲ್ಯ)',
    descEn: 'Rich North Karnataka spiced peanut-sesame stuffed brinjal gravy.',
    descKn: 'ಶೇಂಗಾ ಮತ್ತು ಎಳ್ಳಿನ ಮಸಾಲೆಯುಕ್ತ ಸಾಂಪ್ರದಾಯಿಕ ಎಣ್ಣೆಗಾಯಿ ಪಲ್ಯ.',
    tagEn: 'Signature',
    tagKn: 'ವಿಶೇಷ',
  },
  {
    id: 'kalu-curry',
    nameEn: 'Kalu (Sprouted Pulses)',
    nameKn: 'ಕಾಳು ಪಲ್ಯ',
    descEn: 'Nutritious sprouted lentil & pulse curry simmered with family spices.',
    descKn: 'ಮೊಳಕೆ ಕಾಳುಗಳಿಂದ ತಯಾರಿಸಿದ ಪೌಷ್ಟಿಕ ಮತ್ತು ರುಚಿಕರ ಪಲ್ಯ.',
    tagEn: 'Homestyle',
    tagKn: 'ಮನೆ ರುಚಿ',
  },
  {
    id: 'lemon-white-rice',
    nameEn: 'Lemon Rice & White Rice',
    nameKn: 'ಚಿತ್ರಾನ್ನ ಮತ್ತು ಅನ್ನ',
    descEn: 'Fragrant tempered chitranna alongside steaming white rice.',
    descKn: 'ಸುವಾಸನೆಯುಕ್ತ ಚಿತ್ರಾನ್ನ ಮತ್ತು ಬಿಸಿ ಬಿಳಿ ಅನ್ನ.',
    tagEn: 'Unlimited',
    tagKn: 'ಅನಿಯಮಿತ',
  },
  {
    id: 'pappu-rasam',
    nameEn: 'Pappu (Dal) & Rasam',
    nameKn: 'ಬೇಳೆ ಸಾರು (ಪಪ್ಪು) ಮತ್ತು ರಸಂ',
    descEn: 'Comforting tempered lentil dal and tangy pepper-tomato rasam.',
    descKn: 'ರುಚಿಕರವಾದ ಬೇಳೆ ಪಪ್ಪು ಮತ್ತು ಘಮಘಮಿಸುವ ರಸಂ.',
    tagEn: 'Unlimited',
    tagKn: 'ಅನಿಯಮಿತ',
  },
  {
    id: 'holige-ghee',
    nameEn: 'Holige with Pure Ghee',
    nameKn: 'ತುಪ್ಪದ ಹೋಳಿಗೆ',
    descEn: 'Traditional sweet obbattu served warm with generous pure ghee.',
    descKn: 'ಶುದ್ಧ ತುಪ್ಪದೊಂದಿಗೆ ಬಡಿಸುವ ಸಿಹಿ ಹೋಳಿಗೆ (ಒಬ್ಬಟ್ಟು).',
    tagEn: 'Sweet',
    tagKn: 'ಸಿಹಿ',
  },
  {
    id: 'accompaniments',
    nameEn: 'Papad, Chutneys, Pickle & Curd',
    nameKn: 'ಹಪ್ಪಳ, ಚಟ್ನಿ ಪುಡಿ, ಉಪ್ಪಿನಕಾಯಿ ಮತ್ತು ಮೊಸರು',
    descEn: 'Crisp papad, fresh chutney, shenga chutney pudi, pickle, cooling curd & free 500 ml water bottle.',
    descKn: 'ಗರಿಗರಿಯಾದ ಹಪ್ಪಳ, ತಾಜಾ ಚಟ್ನಿ, ಶೇಂಗಾ ಚಟ್ನಿ ಪುಡಿ, ಉಪ್ಪಿನಕಾಯಿ, ತಂಪಾದ ಮೊಸರು ಮತ್ತು ಉಚಿತ 500 ಮಿ.ಲೀ ನೀರಿನ ಬಾಟಲ್.',
    tagEn: 'Complete',
    tagKn: 'ಸಂಪೂರ್ಣ',
  },
];

export const SMALLER_MEALS = [
  {
    id: 'sm-roti',
    nameEn: 'Jolada Roti with Palya',
    nameKn: 'ಜೋಳದ ರೊಟ್ಟಿ ಮತ್ತು ಪಲ್ಯ',
    descEn: 'Freshly patted jolada rotis paired with brinjal curry, kalu & chutney pudi.',
    descKn: 'ಜೋಳದ ರೊಟ್ಟಿಯೊಂದಿಗೆ ಬದನೆಕಾಯಿ ಪಲ್ಯ, ಕಾಳು ಮತ್ತು ಚಟ್ನಿ ಪುಡಿ.',
    photoPromptEn: 'Add Photo: Jolada Roti & Palya Plate',
    photoPromptKn: 'ಫೋಟೋ ಸೇರಿಸಿ: ಜೋಳದ ರೊಟ್ಟಿ ಮತ್ತು ಪಲ್ಯ',
  },
  {
    id: 'sm-chapathi',
    nameEn: 'Chapathi with Palya',
    nameKn: 'ಚಪಾತಿ ಮತ್ತು ಪಲ್ಯ',
    descEn: 'Soft homestyle wheat chapathis served with seasonal palya & chutney.',
    descKn: 'ಮೃದುವಾದ ಚಪಾತಿಯೊಂದಿಗೆ ತಾಜಾ ಪಲ್ಯ ಮತ್ತು ಚಟ್ನಿ.',
    photoPromptEn: 'Add Photo: Fresh Chapathi & Palya Plate',
    photoPromptKn: 'ಫೋಟೋ ಸೇರಿಸಿ: ಚಪಾತಿ ಮತ್ತು ಪಲ್ಯ',
  },
  {
    id: 'sm-holige',
    nameEn: 'Holige with Pure Ghee',
    nameKn: 'ಶುದ್ಧ ತುಪ್ಪದ ಹೋಳಿಗೆ',
    descEn: 'Warm traditional obbattu topped with pure desi ghee—perfect as a light treat.',
    descKn: 'ಶುದ್ಧ ತುಪ್ಪದೊಂದಿಗೆ ಬಿಸಿ ಬಿಸಿ ಹೋಳಿಗೆ.',
    photoPromptEn: 'Add Photo: Warm Holige with Pure Ghee',
    photoPromptKn: 'ಫೋಟೋ ಸೇರಿಸಿ: ತುಪ್ಪದ ಹೋಳಿಗೆ',
  },
];

export const CATERING_SLOTS = [
  {
    id: 'cat-1',
    titleEn: 'Weddings & Receptions',
    titleKn: 'ಮದುವೆ ಮತ್ತು ಆರತಕ್ಷತೆ',
    capacityEn: '100 – 1,000+ Guests',
    capacityKn: '100 – 1,000+ ಅತಿಥಿಗಳು',
    promptEn: 'Upload Past Wedding Catering Photo (Banana Leaf Pangat / Buffet)',
    promptKn: 'ಹಳೆಯ ಮದುವೆ ಕೇಟರಿಂಗ್ ಫೋಟೋ ಇಲ್ಲಿ ಸೇರಿಸಿ',
  },
  {
    id: 'cat-2',
    titleEn: 'Family Functions & Griha Pravesha',
    titleKn: 'ಕೌಟುಂಬಿಕ ಸಮಾರಂಭಗಳು ಮತ್ತು ಗೃಹಪ್ರವೇಶ',
    capacityEn: '20 – 150 Guests',
    capacityKn: '20 – 150 ಅತಿಥಿಗಳು',
    promptEn: 'Upload Past Family Event / Naming Ceremony Photo',
    promptKn: 'ಕೌಟುಂಬಿಕ ಸಮಾರಂಭದ ಕೇಟರಿಂಗ್ ಫೋಟೋ ಇಲ್ಲಿ ಸೇರಿಸಿ',
  },
  {
    id: 'cat-3',
    titleEn: 'Corporate & Institutional Lunches',
    titleKn: 'ಕಚೇರಿ ಮತ್ತು ಸಂಸ್ಥೆಗಳ ಊಟದ ವ್ಯವಸ್ಥೆ',
    capacityEn: '20 – 300+ Guests',
    capacityKn: '20 – 300+ ಅತಿಥಿಗಳು',
    promptEn: 'Upload Past Office / School / Bulk Catering Photo',
    promptKn: 'ಕಾರ್ಪೊರೇಟ್ / ಸಂಸ್ಥೆಗಳ ಕೇಟರಿಂಗ್ ಫೋಟೋ ಇಲ್ಲಿ ಸೇರಿಸಿ',
  },
];

export const REAL_GALLERY = [
  { src: '/images/exterior.jpg', captionEn: 'Main Entrance — Infantry Road, Ballari', captionKn: 'ಮುಖ್ಯ ದ್ವಾರ — ಇನ್‌ಫ್ಯಾಂಟ್ರಿ ರಸ್ತೆ, ಬಳ್ಳಾರಿ' },
  { src: '/images/dining-hall.jpg', captionEn: 'Spacious Family Dining Hall & Open Kitchen', captionKn: 'ವಿಶಾಲವಾದ ಕುಟುಂಬ ಭೋಜನ ಸಭಾಂಗಣ' },
  { src: '/images/hall-1.jpg', captionEn: 'Wood-Slatted Ceiling & Circular Mirrors', captionKn: 'ಆಧುನಿಕ ಒಳಾಂಗಣ ವಿನ್ಯಾಸ' },
  { src: '/images/kitchen-view.jpg', captionEn: 'Hygienic Live Kitchen Pass', captionKn: 'ಸ್ವಚ್ಛವಾದ ತೆರೆದ ಅಡುಗೆಮನೆ' },
  { src: '/images/patio.jpg', captionEn: 'Open-Air Veranda Seating', captionKn: 'ಹೊರಾಂಗಣ ಆಸನ ವ್ಯವಸ್ಥೆ' },
  { src: '/images/reception.jpg', captionEn: 'Welcome Desk & Takeaway Counter', captionKn: 'ಸ್ವಾಗತ ಮತ್ತು ಪಾರ್ಸೆಲ್ ಕೌಂಟರ್' },
];

export const TESTIMONIALS = [
  {
    nameEn: 'Raghavendra Kulkarni',
    nameKn: 'ರಾಘವೇಂದ್ರ ಕುಲಕರ್ಣಿ',
    roleEn: 'Family Diner • Ballari',
    roleKn: 'ಕುಟುಂಬ ಗ್ರಾಹಕರು • ಬಳ್ಳಾರಿ',
    quoteEn:
      'True North Karnataka taste! The jolada roti is soft, the ennegayi brinjal curry is authentic, and the holige with pure ghee feels just like home.',
    quoteKn:
      'ಅಸಲಿ ಉತ್ತರ ಕರ್ನಾಟಕದ ರುಚಿ! ಮೃದುವಾದ ಜೋಳದ ರೊಟ್ಟಿ, ಎಣ್ಣೆಗಾಯಿ ಪಲ್ಯ ಮತ್ತು ತುಪ್ಪದ ಹೋಳಿಗೆ ಮನೆಯ ಊಟದಂತೆಯೇ ಇದೆ.',
  },
  {
    nameEn: 'Deepak & Suma Patil',
    nameKn: 'ದೀಪಕ್ ಮತ್ತು ಸುಮಾ ಪಾಟೀಲ್',
    roleEn: 'Catering Clients',
    roleKn: 'ಕೇಟರಿಂಗ್ ಗ್ರಾಹಕರು',
    quoteEn:
      'We booked SDB Khanavali catering for our Griha Pravesha of 80 guests. Every guest praised the hot rotis, kalu, rasam, and spotless service.',
    quoteKn:
      'ನಮ್ಮ ಗೃಹಪ್ರವೇಶದ 80 ಅತಿಥಿಗಳಿಗೆ ಎಸ್‌ಡಿಬಿ ಖಾನಾವಳಿಯಿಂದ ಕೇಟರಿಂಗ್ ಮಾಡಿಸಿದ್ದೆವು. ಪ್ರತಿಯೊಬ್ಬರೂ ಊಟದ ರುಚಿ ಮತ್ತು ಸೇವೆಯನ್ನು ಮೆಚ್ಚಿದರು.',
  },
  {
    nameEn: 'Karthik Reddy',
    nameKn: 'ಕಾರ್ತಿಕ್ ರೆಡ್ಡಿ',
    roleEn: 'Working Professional',
    roleKn: 'ಉದ್ಯೋಗಿ',
    quoteEn:
      'My go-to lunch spot on Infantry Road. Clean dining hall, quick friendly service, unlimited wholesome food, and a complimentary water bottle.',
    quoteKn:
      'ಇನ್‌ಫ್ಯಾಂಟ್ರಿ ರಸ್ತೆಯಲ್ಲಿ ಮಧ್ಯಾಹ್ನದ ಊಟಕ್ಕೆ ನನ್ನ ನೆಚ್ಚಿನ ಸ್ಥಳ. ಸ್ವಚ್ಛವಾದ ಸಭಾಂಗಣ, ವೇಗವಾದ ಸೇವೆ ಮತ್ತು ತೃಪ್ತಿಕರ ಊಟ.',
  },
];

export const COPY = {
  en: {
    announcement: '100% Pure Vegetarian • Unlimited Banana Leaf Meals • Open Daily 7:30 AM – 10:00 PM • Infantry Road, Ballari',
    brand: 'Shri Doddabasaveshwara Khanavali',
    brandShort: 'SDB Khanavali',
    tagline: 'ಸಾಂಪ್ರದಾಯಕ ರುಚಿ ಊಟ • Traditional Tasty Meals',
    pureVeg: '100% Pure Vegetarian • Ballari',
    navHome: 'Home',
    navMeals: 'Full Meals',
    navCatering: 'Catering',
    navGallery: 'Photos',
    navAbout: 'About',
    navContact: 'Contact',
    heroBadge: 'PURE VEGETARIAN • INFANTRY ROAD, BALLARI',
    heroTitle: 'Unlimited Traditional Banana Leaf Meals',
    heroSub:
      'Authentic South Indian & North Karnataka homestyle cooking — soft jolada roti, ennegayi brinjal curry, kalu, holige with pure ghee, and warm hospitality.',
    ctaCall: 'Call 74117 68869',
    ctaMenu: 'Explore Full Meal',
    ctaDirections: 'Get Directions',
    fullMealTitle: 'Our Signature Unlimited Banana Leaf Feast',
    fullMealSub:
      'Every meal is served fresh on a traditional green banana leaf, bringing together the rich staples of North Karnataka and South Indian cuisine.',
    fullMealPhotoSlotTitle: 'Banana Leaf Full Meal Photo Space',
    fullMealPhotoSlotDesc:
      'Add a top-view / close-up photo of your complete Banana Leaf Meal (Jolada Roti, Chapathi, Brinjal Curry, Kalu, Lemon Rice, White Rice, Pappu, Rasam, Holige & Ghee, Papad, Chutneys, Pickle & Curd).',
    freeWaterBadge: 'Includes Complimentary 500 ml Water Bottle',
    smallerTitle: 'Prefer a Smaller Meal?',
    smallerSub: 'You can enjoy any of our freshly prepared classics individually without ordering a full meal.',
    cateringBadge: 'CUSTOM CATERING FOR 20+ GUESTS',
    cateringTitle: 'Past Catering & Event Services',
    cateringSub:
      'From intimate family gatherings to grand weddings in Ballari, we bring authentic banana leaf dining straight to your venue. Blank photo spaces below are ready for your past catering pictures.',
    cateringCta: 'Call 74117 68869 to Plan Your Menu',
    galleryTitle: 'Inside Our Ballari Khanavali',
    gallerySub: 'Real photographs of our dining hall, open-air veranda, hygienic live kitchen, and welcoming space.',
    reviewsTitle: 'Loved by Families & Travelers in Ballari',
    aboutTitle: 'Rooted in Regional Culinary Heritage',
    aboutP1:
      'Shri Doddabasaveshwara Khanavali (ಸಾಂಪ್ರದಾಯಕ ರುಚಿ ಊಟ) is an authentic South Indian and North Karnataka dining establishment in Ballari dedicated to serving unlimited, traditional banana leaf meals.',
    aboutP2:
      'Rooted in regional culinary heritage, our kitchen delivers wholesome, homestyle cooking designed for families, working professionals, travelers, and everyday diners seeking honest flavors and generous hospitality.',
    aboutP3:
      'We combine age-old family recipes and freshly ground spices with strict kitchen hygiene, consistent quality, and warm service—ensuring every guest leaves truly satisfied.',
    pillar1: 'Strict Kitchen Hygiene',
    pillar2: 'Freshly Ground Spices',
    pillar3: 'Warm Family Service',
    contactTitle: 'Visit Us or Order Takeaway',
    addressLabel: 'Address',
    addressValue: 'Infantry Road, near Vasavi School, beside Indo America College, Devi Nagar, Ballari, Karnataka 583104',
    hoursLabel: 'Service & Hours',
    hoursValue: 'Open Daily: 7:30 AM – 10:00 PM (Dine-in • Takeaway • Custom Catering)',
    phoneLabel: 'Phone & Catering Desk',
    emailLabel: 'Email',
    whatsappBtn: 'WhatsApp Us',
    callNowBtn: 'Call Now',
    inquiryTitle: 'Quick Catering / Table Inquiry',
    inquirySent: 'Thank you! We received your inquiry. For immediate booking, please call 74117 68869.',
  },
  kn: {
    announcement: 'ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ • ಅನಿಯಮಿತ ಬಾಳೆಎಲೆ ಊಟ • ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 7:30 – ರಾತ್ರಿ 10:00 • ಇನ್‌ಫ್ಯಾಂಟ್ರಿ ರಸ್ತೆ, ಬಳ್ಳಾರಿ',
    brand: 'ಶ್ರೀ ದೊಡ್ಡಬಸವೇಶ್ವರ ಖಾನಾವಳಿ',
    brandShort: 'ಎಸ್‌ಡಿಬಿ ಖಾನಾವಳಿ',
    tagline: 'ಸಾಂಪ್ರದಾಯಕ ರುಚಿ ಊಟ • Traditional Tasty Meals',
    pureVeg: 'ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ • ಬಳ್ಳಾರಿ',
    navHome: 'ಮುಖಪುಟ',
    navMeals: 'ಪೂರ್ಣ ಊಟ',
    navCatering: 'ಕೇಟರಿಂಗ್',
    navGallery: 'ಫೋಟೋಗಳು',
    navAbout: 'ನಮ್ಮ ಬಗ್ಗೆ',
    navContact: 'ಸಂಪರ್ಕಿಸಿ',
    heroBadge: 'ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ • ಇನ್‌ಫ್ಯಾಂಟ್ರಿ ರಸ್ತೆ, ಬಳ್ಳಾರಿ',
    heroTitle: 'ಅನಿಯಮಿತ ಸಾಂಪ್ರದಾಯಿಕ ಬಾಳೆಎಲೆ ಊಟ',
    heroSub:
      'ಉತ್ತರ ಕರ್ನಾಟಕ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತದ ಅಸಲಿ ಮನೆ ರುಚಿ — ಜೋಳದ ರೊಟ್ಟಿ, ಎಣ್ಣೆಗಾಯಿ ಪಲ್ಯ, ಕಾಳು, ಶುದ್ಧ ತುಪ್ಪದ ಹೋಳಿಗೆ ಮತ್ತು ಆತ್ಮೀಯ ಆತಿಥ್ಯ.',
    ctaCall: 'ಕರೆ ಮಾಡಿ: 74117 68869',
    ctaMenu: 'ಪೂರ್ಣ ಊಟ ನೋಡಿ',
    ctaDirections: 'ದಾರಿ ನೋಡಿ',
    fullMealTitle: 'ನಮ್ಮ ವಿಶೇಷ ಅನಿಯಮಿತ ಬಾಳೆಎಲೆ ಭೋಜನ',
    fullMealSub:
      'ಪ್ರತಿ ಊಟವನ್ನೂ ತಾಜಾ ಬಾಳೆಎಲೆಯ ಮೇಲೆ ಬಡಿಸಲಾಗುತ್ತದೆ. ಉತ್ತರ ಕರ್ನಾಟಕ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತದ ರುಚಿಕರ ಪದಾರ್ಥಗಳ ಸಂಗಮ.',
    fullMealPhotoSlotTitle: 'ಬಾಳೆಎಲೆ ಪೂರ್ಣ ಊಟದ ಫೋಟೋ ಸ್ಥಳ',
    fullMealPhotoSlotDesc:
      'ನಿಮ್ಮ ಸಂಪೂರ್ಣ ಬಾಳೆಎಲೆ ಊಟದ (ಜೋಳದ ರೊಟ್ಟಿ, ಚಪಾತಿ, ಎಣ್ಣೆಗಾಯಿ, ಕಾಳು, ಚಿತ್ರಾನ್ನ, ಅನ್ನ, ಪಪ್ಪು, ರಸಂ, ತುಪ್ಪದ ಹೋಳಿಗೆ, ಹಪ್ಪಳ, ಚಟ್ನಿ, ಮೊಸರು) ಫೋಟೋವನ್ನು ಇಲ್ಲಿ ಸೇರಿಸಿ.',
    freeWaterBadge: 'ಉಚಿತ 500 ಮಿ.ಲೀ ನೀರಿನ ಬಾಟಲ್ ಒಳಗೊಂಡಿದೆ',
    smallerTitle: 'ಲಘು ಊಟ ಬೇಕೇ?',
    smallerSub: 'ಪೂರ್ಣ ಊಟದ ಬದಲು ನೀವು ಇವುಗಳಲ್ಲಿ ಯಾವುದನ್ನಾದರೂ ಪ್ರತ್ಯೇಕವಾಗಿ ಆಯ್ಕೆ ಮಾಡಬಹುದು.',
    cateringBadge: '20 ಅಥವಾ ಹೆಚ್ಚಿನ ಅತಿಥಿಗಳಿಗೆ ಕಸ್ಟಮ್ ಕೇಟರಿಂಗ್',
    cateringTitle: 'ನಮ್ಮ ಹಿಂದಿನ ಕೇಟರಿಂಗ್ ಸೇವೆಗಳು',
    cateringSub:
      'ಬಳ್ಳಾರಿಯಲ್ಲಿ ಕುಟುಂಬ ಸಮಾರಂಭಗಳಿಂದ ಹಿಡಿದು ಮದುವೆಗಳವರೆಗೆ ಶುದ್ಧ ಬಾಳೆಎಲೆ ಊಟದ ಕೇಟರಿಂಗ್ ಸೇವೆ. ನಿಮ್ಮ ಹಿಂದಿನ ಕೇಟರಿಂಗ್ ಫೋಟೋಗಳಿಗಾಗಿ ಕೆಳಗೆ ಖಾಲಿ ಸ್ಥಳಗಳನ್ನು ನೀಡಲಾಗಿದೆ.',
    cateringCta: 'ಮೆನು ಯೋಜಿಸಲು ಕರೆ ಮಾಡಿ: 74117 68869',
    galleryTitle: 'ನಮ್ಮ ಬಳ್ಳಾರಿ ಖಾನಾವಳಿಯ ನೋಟ',
    gallerySub: 'ನಮ್ಮ ಭೋಜನ ಸಭಾಂಗಣ, ಹೊರಾಂಗಣ, ಸ್ವಚ್ಛ ಅಡುಗೆಮನೆ ಮತ್ತು ಸ್ವಾಗತ ಕೌಂಟರ್‌ನ ನೈಜ ಚಿತ್ರಗಳು.',
    reviewsTitle: 'ಬಳ್ಳಾರಿಯ ಕುಟುಂಬಗಳು ಮತ್ತು ಗ್ರಾಹಕರ ಮೆಚ್ಚುಗೆ',
    aboutTitle: 'ಪ್ರಾದೇಶಿಕ ಆಹಾರ ಪರಂಪರೆಯ ಬೇರುಗಳು',
    aboutP1:
      'ಶ್ರೀ ದೊಡ್ಡಬಸವೇಶ್ವರ ಖಾನಾವಳಿ (ಸಾಂಪ್ರದಾಯಕ ರುಚಿ ಊಟ) ಬಳ್ಳಾರಿಯಲ್ಲಿ ಅನಿಯಮಿತ, ಸಾಂಪ್ರದಾಯಿಕ ಬಾಳೆಎಲೆ ಊಟವನ್ನು ಬಡಿಸುವ ಪ್ರಮುಖ ದಕ್ಷಿಣ ಭಾರತೀಯ ಮತ್ತು ಉತ್ತರ ಕರ್ನಾಟಕ ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ ಖಾನಾವಳಿಯಾಗಿದೆ.',
    aboutP2:
      'ಕುಟುಂಬಗಳು, ಉದ್ಯೋಗಿಗಳು, ಪ್ರಯಾಣಿಕರು ಮತ್ತು ಪ್ರತಿದಿನ ಮನೆ ರುಚಿಯನ್ನು ಬಯಸುವ ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಪೌಷ್ಟಿಕ ಮತ್ತು ಶುದ್ಧ ಆಹಾರವನ್ನು ಆತ್ಮೀಯತೆಯಿಂದ ಬಡಿಸಲಾಗುತ್ತದೆ.',
    aboutP3:
      'ತಲೆಮಾರುಗಳ ಕುಟುಂಬ ಪಾಕವಿಧಾನಗಳು, ತಾಜಾ ಮಸಾಲೆಗಳು, ಕಟ್ಟುನಿಟ್ಟಾದ ಅಡುಗೆಮನೆ ಸ್ವಚ್ಛತೆ ಮತ್ತು ಉತ್ತಮ ಸೇವೆಯೊಂದಿಗೆ ಪ್ರತಿಯೊಬ್ಬ ಅತಿಥಿಯೂ ತೃಪ್ತಿಯಿಂದ ಮರಳುವಂತೆ ನೋಡಿಕೊಳ್ಳುತ್ತೇವೆ.',
    pillar1: 'ಕಟ್ಟುನಿಟ್ಟಾದ ಸ್ವಚ್ಛತೆ',
    pillar2: 'ತಾಜಾ ಅರೆದ ಮಸಾಲೆಗಳು',
    pillar3: 'ಆತ್ಮೀಯ ಕುಟುಂಬ ಸೇವೆ',
    contactTitle: 'ಭೇಟಿ ನೀಡಿ ಅಥವಾ ಪಾರ್ಸೆಲ್ ಪಡೆಯಿರಿ',
    addressLabel: 'ವಿಳಾಸ',
    addressValue: 'ಇನ್‌ಫ್ಯಾಂಟ್ರಿ ರಸ್ತೆ, ವಾಸವಿ ಶಾಲೆಯ ಹತ್ತಿರ, ಇಂಡೋ ಅಮೇರಿಕಾ ಕಾಲೇಜಿನ ಪಕ್ಕದಲ್ಲಿ, ದೇವಿ ನಗರ, ಬಳ್ಳಾರಿ, ಕರ್ನಾಟಕ 583104',
    hoursLabel: 'ಸೇವೆ ಮತ್ತು ಸಮಯ',
    hoursValue: 'ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 7:30 – ರಾತ್ರಿ 10:00 (ಡೈನ್-ಇನ್ • ಟೇಕ್‌ಅವೇ • ಕೇಟರಿಂಗ್)',
    phoneLabel: 'ಫೋನ್ ಮತ್ತು ಕೇಟರಿಂಗ್ ವಿಚಾರಣೆ',
    emailLabel: 'ಇಮೇಲ್',
    whatsappBtn: 'ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
    callNowBtn: 'ಈಗಲೇ ಕರೆ ಮಾಡಿ',
    inquiryTitle: 'ಕೇಟರಿಂಗ್ / ಟೇಬಲ್ ವಿಚಾರಣೆ',
    inquirySent: 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ವಿಚಾರಣೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ತಕ್ಷಣದ ಬುಕಿಂಗ್‌ಗಾಗಿ 74117 68869 ಗೆ ಕರೆ ಮಾಡಿ.',
  },
} as const;
