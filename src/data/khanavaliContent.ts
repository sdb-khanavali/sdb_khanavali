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

export const GOOGLE_RATING = {
  score: '5.0',
  totalReviews: 3,
  mapsUrl: 'https://share.google/Iw9Hcakzr7gyzf7DC',
};

export const GOOGLE_REVIEWS = [
  {
    id: 'rev-chandu',
    author: 'Chandu Gowda',
    badgeEn: 'Google Local Guide • 5 reviews',
    badgeKn: 'ಗೂಗಲ್ ಲೋಕಲ್ ಗೈಡ್ • 5 ವಿಮರ್ಶೆಗಳು',
    timeEn: '2 weeks ago',
    timeKn: '2 ವಾರಗಳ ಹಿಂದೆ',
    rating: 5,
    quoteEn: 'Healthy food',
    quoteKn: 'ಆರೋಗ್ಯಕರ ಆಹಾರ (Healthy food)',
  },
  {
    id: 'rev-manjunatha',
    author: 'Manjunatha Manju',
    badgeEn: 'Verified Google Review',
    badgeKn: 'ದೃಢೀಕೃತ ಗೂಗಲ್ ವಿಮರ್ಶೆ',
    timeEn: '3 weeks ago',
    timeKn: '3 ವಾರಗಳ ಹಿಂದೆ',
    rating: 5,
    quoteEn: 'Super',
    quoteKn: 'ಸೂಪರ್ (Super)',
  },
];

export const FAQS = [
  {
    id: 'faq-1',
    qEn: 'Is Shri Doddabasaveshwara Khanavali 100% Pure Vegetarian?',
    qKn: 'ಶ್ರೀ ದೊಡ್ಡಬಸವೇಶ್ವರ ಖಾನಾವಳಿ 100% ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿಯೇ?',
    aEn: 'Yes, our kitchen is 100% Pure Vegetarian. All meals are prepared in a dedicated hygienic kitchen using traditional family recipes and freshly ground spices.',
    aKn: 'ಹೌದು, ನಮ್ಮ ಅಡುಗೆಮನೆ 100% ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿಯಾಗಿದೆ. ಎಲ್ಲಾ ಊಟಗಳನ್ನು ಸಾಂಪ್ರದಾಯಿಕ ಕುಟುಂಬ ಪಾಕವಿಧಾನಗಳು ಮತ್ತು ತಾಜಾ ಮಸಾಲೆಗಳಿಂದ ಸ್ವಚ್ಛವಾಗಿ ತಯಾರಿಸಲಾಗುತ್ತದೆ.',
  },
  {
    id: 'faq-2',
    qEn: 'What is included in the Unlimited Banana Leaf Full Meal?',
    qKn: 'ಅನಿಯಮಿತ ಬಾಳೆಎಲೆ ಪೂರ್ಣ ಊಟದಲ್ಲಿ ಏನೆಲ್ಲಾ ಇರುತ್ತದೆ?',
    aEn: 'Our Unlimited Full Meal includes Jolada Roti, Fresh Chapathi, Brinjal Curry (Ennegayi), Kalu (sprouted pulses), Lemon Rice, White Rice, Pappu (dal), Rasam, Holige with pure ghee, Papad, Chutney, Chutney Pudi, Pickle, Curd, and one complimentary 500 ml water bottle.',
    aKn: 'ನಮ್ಮ ಅನಿಯಮಿತ ಪೂರ್ಣ ಊಟದಲ್ಲಿ ಜೋಳದ ರೊಟ್ಟಿ, ತಾಜಾ ಚಪಾತಿ, ಎಣ್ಣೆಗಾಯಿ ಪಲ್ಯ, ಕಾಳು, ಚಿತ್ರಾನ್ನ, ಅನ್ನ, ಬೇಳೆ ಪಪ್ಪು, ರಸಂ, ಶುದ್ಧ ತುಪ್ಪದ ಹೋಳಿಗೆ, ಹಪ್ಪಳ, ಚಟ್ನಿ, ಚಟ್ನಿ ಪುಡಿ, ಉಪ್ಪಿನಕಾಯಿ, ಮೊಸರು ಮತ್ತು ಉಚಿತ 500 ಮಿ.ಲೀ ನೀರಿನ ಬಾಟಲ್ ಒಳಗೊಂಡಿರುತ್ತದೆ.',
  },
  {
    id: 'faq-3',
    qEn: 'What are your daily opening hours?',
    qKn: 'ನಿಮ್ಮ ದೈನಂದಿನ ತೆರೆಯುವ ಸಮಯ ಯಾವುದು?',
    aEn: 'We are open daily from 7:30 AM to 10:00 PM for Dine-in and Takeaway.',
    aKn: 'ನಾವು ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 7:30 ರಿಂದ ರಾತ್ರಿ 10:00 ರವರೆಗೆ ಡೈನ್-ಇನ್ ಮತ್ತು ಪಾರ್ಸೆಲ್ ಸೇವೆಗೆ ತೆರೆದಿರುತ್ತೇವೆ.',
  },
  {
    id: 'faq-4',
    qEn: 'Can I order smaller items without buying a Full Meal?',
    qKn: 'ಪೂರ್ಣ ಊಟವಿಲ್ಲದೆ ಲಘು ಊಟ (ರೊಟ್ಟಿ/ಚಪಾತಿ/ಹೋಳಿಗೆ) ಪಡೆಯಬಹುದೇ?',
    aEn: 'Yes! You can individually order Jolada Roti with Palya, Chapathi with Palya, or Holige with Pure Ghee without purchasing a full meal.',
    aKn: 'ಹೌದು! ಪೂರ್ಣ ಊಟವಿಲ್ಲದೆ ನೀವು ಜೋಳದ ರೊಟ್ಟಿ ಮತ್ತು ಪಲ್ಯ, ಚಪಾತಿ ಮತ್ತು ಪಲ್ಯ, ಅಥವಾ ತುಪ್ಪದ ಹೋಳಿಗೆಯನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಪಡೆಯಬಹುದು.',
  },
  {
    id: 'faq-5',
    qEn: 'Do you provide custom catering for weddings and family events?',
    qKn: 'ಮದುವೆ ಮತ್ತು ಕೌಟುಂಬಿಕ ಸಮಾರಂಭಗಳಿಗೆ ಕೇಟರಿಂಗ್ ಸೇವೆ ಲಭ್ಯವಿದೆಯೇ?',
    aEn: 'Yes, we provide custom pure-veg North Karnataka & South Indian banana leaf catering for 20 or more guests. Call us at +91 74117 68889 to plan your menu.',
    aKn: 'ಹೌದು, 20 ಅಥವಾ ಹೆಚ್ಚಿನ ಅತಿಥಿಗಳಿಗೆ ಮದುವೆ, ಗೃಹಪ್ರವೇಶ ಮತ್ತು ಕಚೇರಿ ಸಮಾರಂಭಗಳಿಗೆ ಕಸ್ಟಮ್ ಕೇಟರಿಂಗ್ ಸೇವೆ ಒದಗಿಸುತ್ತೇವೆ. ಮೆನು ಯೋಜಿಸಲು +91 74117 68889 ಗೆ ಕರೆ ಮಾಡಿ.',
  },
  {
    id: 'faq-6',
    qEn: 'Where are you located in Ballari?',
    qKn: 'ಬಳ್ಳಾರಿಯಲ್ಲಿ ನಿಮ್ಮ ಖಾನಾವಳಿ ಎಲ್ಲಿದೆ?',
    aEn: 'We are located on Infantry Road, near Vasavi School, Ballari, Karnataka 583104.',
    aKn: 'ನಾವು ಇನ್‌ಫ್ಯಾಂಟ್ರಿ ರಸ್ತೆ, ವಾಸವಿ ಶಾಲೆಯ ಹತ್ತಿರ, ಬಳ್ಳಾರಿ, ಕರ್ನಾಟಕ 583104 ರಲ್ಲಿ ನೆಲೆಸಿದ್ದೇವೆ.',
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
    navReviews: 'Reviews',
    navFaq: 'FAQ',
    navAbout: 'About',
    navContact: 'Contact',
    heroBadge: 'PURE VEGETARIAN • INFANTRY ROAD, BALLARI',
    heroTitle: 'Unlimited Traditional Banana Leaf Meals',
    heroSub:
      'Authentic South Indian & North Karnataka homestyle cooking — soft jolada roti, ennegayi brinjal curry, kalu, holige with pure ghee, and warm hospitality.',
    ctaCall: 'Call 74117 68889',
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
    cateringCta: 'Call 74117 68889 to Plan Your Menu',
    galleryTitle: 'Inside Our Ballari Khanavali',
    gallerySub: 'Real photographs of our dining hall, open-air veranda, hygienic live kitchen, and welcoming space.',
    reviewsTitle: 'Real Google Reviews from Our Guests',
    reviewsSub: 'Rated 5.0 ★ on Google Maps by diners in Ballari',
    leaveReviewBtn: 'Write a Google Review',
    viewAllReviewsBtn: 'View All on Google',
    faqTitle: 'Frequently Asked Questions',
    faqSub: 'Everything you need to know about our unlimited banana leaf meals, timings, and catering.',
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
    addressValue: 'Infantry Road, near Vasavi School, Ballari, Karnataka 583104',
    hoursLabel: 'Service & Hours',
    hoursValue: 'Open Daily: 7:30 AM – 10:00 PM (Dine-in • Takeaway • Custom Catering)',
    phoneLabel: 'Phone & Catering Desk',
    emailLabel: 'Email',
    whatsappBtn: 'WhatsApp Us',
    callNowBtn: 'Call Now',
    inquiryTitle: 'Quick Catering / Table Inquiry',
    inquirySent: 'Thank you! We received your inquiry. For immediate booking, please call 74117 68889.',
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
    navReviews: 'ವಿಮರ್ಶೆಗಳು',
    navFaq: 'ಪ್ರಶ್ನೋತ್ತರ',
    navAbout: 'ನಮ್ಮ ಬಗ್ಗೆ',
    navContact: 'ಸಂಪರ್ಕಿಸಿ',
    heroBadge: 'ಶುದ್ಧ ಸಸ್ಯಾಹಾರಿ • ಇನ್‌ಫ್ಯಾಂಟ್ರಿ ರಸ್ತೆ, ಬಳ್ಳಾರಿ',
    heroTitle: 'ಅನಿಯಮಿತ ಸಾಂಪ್ರದಾಯಿಕ ಬಾಳೆಎಲೆ ಊಟ',
    heroSub:
      'ಉತ್ತರ ಕರ್ನಾಟಕ ಮತ್ತು ದಕ್ಷಿಣ ಭಾರತದ ಅಸಲಿ ಮನೆ ರುಚಿ — ಜೋಳದ ರೊಟ್ಟಿ, ಎಣ್ಣೆಗಾಯಿ ಪಲ್ಯ, ಕಾಳು, ಶುದ್ಧ ತುಪ್ಪದ ಹೋಳಿಗೆ ಮತ್ತು ಆತ್ಮೀಯ ಆತಿಥ್ಯ.',
    ctaCall: 'ಕರೆ ಮಾಡಿ: 74117 68889',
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
    cateringCta: 'ಮೆನು ಯೋಜಿಸಲು ಕರೆ ಮಾಡಿ: 74117 68889',
    galleryTitle: 'ನಮ್ಮ ಬಳ್ಳಾರಿ ಖಾನಾವಳಿಯ ನೋಟ',
    gallerySub: 'ನಮ್ಮ ಭೋಜನ ಸಭಾಂಗಣ, ಹೊರಾಂಗಣ, ಸ್ವಚ್ಛ ಅಡುಗೆಮನೆ ಮತ್ತು ಸ್ವಾಗತ ಕೌಂಟರ್‌ನ ನೈಜ ಚಿತ್ರಗಳು.',
    reviewsTitle: 'ನಮ್ಮ ಗ್ರಾಹಕರ ನೈಜ ಗೂಗಲ್ ವಿಮರ್ಶೆಗಳು',
    reviewsSub: 'ಬಳ್ಳಾರಿಯ ಗ್ರಾಹಕರಿಂದ ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ 5.0 ★ ರೇಟಿಂಗ್',
    leaveReviewBtn: 'ಗೂಗಲ್‌ನಲ್ಲಿ ವಿಮರ್ಶೆ ಬರೆಯಿರಿ',
    viewAllReviewsBtn: 'ಗೂಗಲ್‌ನಲ್ಲಿ ಎಲ್ಲವನ್ನೂ ನೋಡಿ',
    faqTitle: 'ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು (FAQ)',
    faqSub: 'ನಮ್ಮ ಅನಿಯಮಿತ ಬಾಳೆಎಲೆ ಊಟ, ಸಮಯ ಮತ್ತು ಕೇಟರಿಂಗ್ ಕುರಿತು ಸಂಪೂರ್ಣ ಮಾಹಿತಿ.',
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
    addressValue: 'ಇನ್‌ಫ್ಯಾಂಟ್ರಿ ರಸ್ತೆ, ವಾಸವಿ ಶಾಲೆಯ ಹತ್ತಿರ, ಬಳ್ಳಾರಿ, ಕರ್ನಾಟಕ 583104',
    hoursLabel: 'ಸೇವೆ ಮತ್ತು ಸಮಯ',
    hoursValue: 'ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 7:30 – ರಾತ್ರಿ 10:00 (ಡೈನ್-ಇನ್ • ಟೇಕ್‌ಅವೇ • ಕೇಟರಿಂಗ್)',
    phoneLabel: 'ಫೋನ್ ಮತ್ತು ಕೇಟರಿಂಗ್ ವಿಚಾರಣೆ',
    emailLabel: 'ಇಮೇಲ್',
    whatsappBtn: 'ವಾಟ್ಸಾಪ್ ಮಾಡಿ',
    callNowBtn: 'ಈಗಲೇ ಕರೆ ಮಾಡಿ',
    inquiryTitle: 'ಕೇಟರಿಂಗ್ / ಟೇಬಲ್ ವಿಚಾರಣೆ',
    inquirySent: 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ವಿಚಾರಣೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆ. ತಕ್ಷಣದ ಬುಕಿಂಗ್‌ಗಾಗಿ 74117 68889 ಗೆ ಕರೆ ಮಾಡಿ.',
  },
} as const;
