import React, { useEffect, useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Utensils,
  Sparkles,
  CheckCircle2,
  Camera,
  Languages,
  Menu,
  X,
  MessageCircle,
  Droplets,
  ShieldCheck,
  Flame,
  HeartHandshake,
  ExternalLink,
  Star,
  Quote,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Facebook,
  Mail,
  ArrowUp,
  ChevronDown,
} from 'lucide-react';
import {
  COPY,
  REAL_GALLERY,
  GOOGLE_RATING,
  GOOGLE_REVIEWS,
  FAQS,
  Language,
} from '../../data/khanavaliContent';
import { SiteData } from '../../data/siteStore';
import { Reveal } from '../ui/Reveal';

interface KhanavaliWebsiteProps {
  lang: Language;
  setLang: (l: Language) => void;
  siteData: SiteData;
}

export const KhanavaliWebsite: React.FC<KhanavaliWebsiteProps> = ({
  lang,
  setLang,
  siteData,
}) => {
  const t = COPY[lang];
  const fullMealItems = siteData.menuItems.filter((m) => m.section === 'full_meal');
  const smallerMeals = siteData.menuItems.filter((m) => m.section === 'smaller_meal');
  const cateringSlots = siteData.cateringSlots;
  const activeOffers = siteData.offers;
  const announcementText =
    lang === 'en' ? siteData.settings.announcementEn : siteData.settings.announcementKn;
  const hoursText = lang === 'en' ? siteData.settings.hoursEn : siteData.settings.hoursKn;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; caption: string } | null>(null);
  const [inquirySent, setInquirySent] = useState(false);
  const [inqName, setInqName] = useState('');
  const [inqPhone, setInqPhone] = useState('');
  const [inqGuests, setInqGuests] = useState('');
  const [inqDate, setInqDate] = useState('');
  const [inqNotes, setInqNotes] = useState('');
  const [heroSlide, setHeroSlide] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  // Track scroll progress & back-to-top visibility
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
      setShowScrollTop(scrollTop > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-slide Hero & Gallery photos every 3.5s
  useEffect(() => {
    if (galleryPaused) return;
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % REAL_GALLERY.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [galleryPaused]);

  const instagramUrl = 'https://www.instagram.com/sridoddabasaveshwara_khanavali/';
  const facebookUrl = 'https://www.facebook.com/profile.php?id=61598056209783';

  const navLinks = [
    { href: '#home', label: t.navHome },
    { href: '#meals', label: t.navMeals },
    { href: '#catering', label: t.navCatering },
    { href: '#gallery', label: t.navGallery },
    { href: '#reviews', label: t.navReviews },
    { href: '#faq', label: t.navFaq },
    { href: '#about', label: t.navAbout },
    { href: '#contact', label: t.navContact },
  ];

  const mapsUrl = 'https://share.google/Iw9Hcakzr7gyzf7DC';

  return (
    <div className="min-h-screen bg-cream-100 pb-16 text-ink-900 sm:pb-0">
      {/* Smooth Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-leaf-700 via-ghee-400 to-maroon-600 transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Top Announcement Strip */}
      <div className="bg-leaf-900 px-4 py-2 text-center text-[11px] font-medium tracking-wide text-ghee-400 sm:text-xs">
        {announcementText}
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-leaf-800/10 bg-cream-50/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <img
              src="/images/logo.jpg?v=3"
              alt="SDB Khanavali Logo"
              className="h-11 w-11 rounded-full border-2 border-ghee-500/60 object-cover shadow-sm"
            />
            <div className="leading-tight">
              <span className="block font-serif text-lg font-bold text-leaf-800 sm:text-xl">
                {t.brandShort}
              </span>
              <span className="block text-[11px] font-semibold text-maroon-600">
                {t.pureVeg}
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-ink-700 transition hover:text-leaf-800"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
              aria-label="Toggle Language"
              className="flex items-center gap-1.5 rounded-full border border-leaf-800/25 bg-cream-200/70 px-3 py-1.5 text-xs font-bold text-leaf-800 transition hover:bg-leaf-800 hover:text-white"
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
            </button>

            <a
              href="tel:+917411768889"
              className="hidden items-center gap-1.5 rounded-full bg-maroon-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-maroon-700 sm:flex"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>74117 68889</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/15 bg-white text-ink-900 lg:hidden"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-leaf-800/10 bg-cream-50 px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-ink-900 hover:bg-cream-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative overflow-hidden bg-gradient-to-b from-cream-50 to-cream-200/70">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="animate-fade-up lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-leaf-800/20 bg-leaf-100 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-leaf-800">
              <span className="h-2 w-2 rounded-full bg-leaf-700" />
              {t.heroBadge}
            </div>

            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-ink-900 sm:text-5xl lg:text-[3.35rem]">
              {t.brand}
            </h1>
            <p className="mt-2 text-base font-bold text-maroon-600 sm:text-lg">
              {t.tagline}
            </p>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-leaf-800 sm:text-3xl">
              {t.heroTitle}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base">
              {t.heroSub}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="tel:+917411768889"
                className="flex items-center gap-2 rounded-full bg-maroon-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-maroon-600/25 transition hover:bg-maroon-700"
              >
                <Phone className="h-4 w-4" />
                {t.ctaCall}
              </a>
              <a
                href="#meals"
                className="flex items-center gap-2 rounded-full bg-leaf-800 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-leaf-800/20 transition hover:bg-leaf-700"
              >
                <Utensils className="h-4 w-4 text-ghee-400" />
                {t.ctaMenu}
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full border border-ink-900/20 bg-white px-5 py-3.5 text-sm font-semibold text-ink-900 transition hover:border-leaf-800 hover:text-leaf-800"
              >
                <MapPin className="h-4 w-4 text-maroon-600" />
                {t.ctaDirections}
              </a>
            </div>
          </div>

          {/* Auto-Sliding Real Photo Showcase */}
          <div
            className="relative lg:col-span-6"
            onMouseEnter={() => setGalleryPaused(true)}
            onMouseLeave={() => setGalleryPaused(false)}
          >
            <div className="relative h-72 w-full overflow-hidden rounded-3xl border-4 border-white shadow-2xl sm:h-96">
              {REAL_GALLERY.map((photo, idx) => (
                <img
                  key={photo.src}
                  src={photo.src}
                  alt={lang === 'en' ? photo.captionEn : photo.captionKn}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    idx === heroSlide
                      ? 'scale-100 opacity-100'
                      : 'pointer-events-none scale-105 opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent px-5 pb-4 pt-10 text-white">
                <p className="text-xs font-semibold sm:text-sm">
                  {lang === 'en'
                    ? REAL_GALLERY[heroSlide].captionEn
                    : REAL_GALLERY[heroSlide].captionKn}
                </p>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setHeroSlide(
                        (prev) => (prev - 1 + REAL_GALLERY.length) % REAL_GALLERY.length
                      )
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition hover:scale-110 hover:bg-white/40 active:scale-95"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setHeroSlide((prev) => (prev + 1) % REAL_GALLERY.length)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition hover:scale-110 hover:bg-white/40 active:scale-95"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
              {!galleryPaused && (
                <div
                  key={heroSlide}
                  className="animate-slide-progress absolute bottom-0 left-0 h-1 w-full bg-ghee-400"
                />
              )}
            </div>

            {/* Clickable Thumbnail Strip */}
            <div className="mt-4 grid grid-cols-6 gap-2">
              {REAL_GALLERY.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setHeroSlide(idx)}
                  className={`overflow-hidden rounded-xl border-2 transition ${
                    idx === heroSlide
                      ? 'border-maroon-600 shadow-md scale-[1.03]'
                      : 'border-white opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={lang === 'en' ? photo.captionEn : photo.captionKn}
                    className="h-14 w-full object-cover sm:h-16"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVE UPCOMING OFFERS (AUTO-HIDDEN AFTER EXPIRY) */}
      {activeOffers.length > 0 && (
        <section className="border-y border-ghee-500/30 bg-gradient-to-r from-maroon-700 via-maroon-600 to-maroon-700 py-5 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {activeOffers.map((offer) => (
                <div
                  key={offer.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/20 bg-black/15 backdrop-blur-sm"
                >
                  {offer.photoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImg({
                          src: offer.photoUrl!,
                          caption: lang === 'en' ? offer.titleEn : offer.titleKn,
                        })
                      }
                      className="overflow-hidden border-b border-white/15 bg-black/25"
                    >
                      <img
                        src={offer.photoUrl}
                        alt={lang === 'en' ? offer.titleEn : offer.titleKn}
                        className="aspect-[16/9] w-full object-contain transition duration-300 hover:scale-[1.03]"
                      />
                    </button>
                  )}
                  <div className="p-4">
                    <span className="inline-block rounded-full bg-ghee-400 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink-900">
                      {offer.badge}
                    </span>
                    <h3 className="mt-1.5 font-serif text-xl font-bold">
                      {lang === 'en' ? offer.titleEn : offer.titleKn}
                    </h3>
                    <p className="mt-1 text-xs text-cream-100/90">
                      {lang === 'en' ? offer.detailsEn : offer.detailsKn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SIGNATURE UNLIMITED BANANA LEAF MEAL + PHOTO SLOT */}
      <section id="meals" className="bg-leaf-800 py-16 text-cream-50 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-white/15 pb-8 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ghee-500/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-ghee-400">
                <Utensils className="h-3.5 w-3.5" />
                {t.pureVeg}
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold text-white sm:text-4xl">
                {t.fullMealTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-cream-200/85">
                {t.fullMealSub}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-ghee-400/40 bg-leaf-900/70 px-4 py-2 text-xs font-semibold text-ghee-400">
              <Droplets className="h-4 w-4" />
              {t.freeWaterBadge}
            </div>
          </div>

          {/* Dedicated Photo Space or Uploaded Full Banana Leaf Meal Photo */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {siteData.settings.fullMealPhotoUrl ? (
              <button
                type="button"
                onClick={() =>
                  setLightboxImg({
                    src: siteData.settings.fullMealPhotoUrl,
                    caption: t.fullMealTitle,
                  })
                }
                className="group relative flex items-center justify-center self-center overflow-hidden rounded-3xl border-4 border-white/25 bg-leaf-900/60 shadow-xl lg:col-span-5"
              >
                <img
                  src={siteData.settings.fullMealPhotoUrl}
                  alt={t.fullMealTitle}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-contain transition duration-300 group-hover:scale-[1.02]"
                />
              </button>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-ghee-400/50 bg-leaf-900/50 p-8 text-center lg:col-span-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ghee-500/20 text-ghee-400">
                  <Camera className="h-8 w-8" />
                </div>
                <span className="mt-4 rounded-full bg-ghee-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ghee-400">
                  Photo Space • Full Meal
                </span>
                <h3 className="mt-3 font-serif text-2xl font-bold text-white">
                  {t.fullMealPhotoSlotTitle}
                </h3>
                <p className="mt-2 max-w-sm text-xs leading-relaxed text-cream-200/80">
                  {t.fullMealPhotoSlotDesc}
                </p>
              </div>
            )}

          {/* Traditional Items Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {fullMealItems.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 45}>
                  <div
                    className={`flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-leaf-900/60 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-ghee-400/60 hover:shadow-lg ${
                      !item.available ? 'opacity-50' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-ghee-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ghee-400">
                          {!item.available
                            ? lang === 'en'
                              ? 'Sold Out'
                              : 'ಮುಗಿದಿದೆ'
                            : lang === 'en'
                            ? item.tagEn
                            : item.tagKn}
                        </span>
                        {item.price ? (
                          <span className="text-xs font-bold text-ghee-400">{item.price}</span>
                        ) : (
                          <CheckCircle2 className="h-4 w-4 text-ghee-400" />
                        )}
                      </div>
                      <h3 className="mt-2.5 font-serif text-xl font-bold text-white">
                        {lang === 'en' ? item.nameEn : item.nameKn}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-cream-200/80">
                        {lang === 'en' ? item.descEn : item.descKn}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Prefer a Smaller Meal? (With Uploaded Photos or Photo Spaces) */}
          <div className="mt-12 rounded-3xl border border-ghee-400/30 bg-cream-100 p-6 text-ink-900 sm:p-8">
            <div className="text-center">
              <h3 className="font-serif text-2xl font-bold text-maroon-600 sm:text-3xl">
                {t.smallerTitle}
              </h3>
              <p className="mt-1 text-sm text-ink-700">{t.smallerSub}</p>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {smallerMeals.map((sm, idx) => (
                <Reveal key={sm.id} delayMs={idx * 80}>
                  <div
                    className={`flex h-full flex-col overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                      !sm.available ? 'opacity-55' : ''
                    }`}
                  >
                  {sm.photoUrl ? (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxImg({
                          src: sm.photoUrl,
                          caption: lang === 'en' ? sm.nameEn : sm.nameKn,
                        })
                      }
                      className="overflow-hidden border-b border-ink-900/10 bg-cream-50"
                    >
                      <img
                        src={sm.photoUrl}
                        alt={lang === 'en' ? sm.nameEn : sm.nameKn}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-contain transition duration-300 hover:scale-[1.03]"
                      />
                    </button>
                  ) : (
                    <div className="flex h-40 flex-col items-center justify-center border-b-2 border-dashed border-ink-900/15 bg-cream-200/60 p-4 text-center">
                      <Camera className="h-7 w-7 text-maroon-600/70" />
                      <p className="mt-2 text-xs font-bold text-ink-700">
                        {lang === 'en' ? `Add Photo: ${sm.nameEn}` : `ಫೋಟೋ ಸೇರಿಸಿ: ${sm.nameKn}`}
                      </p>
                    </div>
                  )}
                  <div className="p-5 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <h4 className="font-serif text-xl font-bold text-leaf-800">
                        {lang === 'en' ? sm.nameEn : sm.nameKn}
                      </h4>
                      {sm.price && (
                        <span className="rounded-full bg-leaf-100 px-2.5 py-0.5 text-xs font-bold text-leaf-800">
                          {sm.price}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs text-ink-700">
                      {lang === 'en' ? sm.descEn : sm.descKn}
                    </p>
                  </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PAST CATERING & EVENT SERVICES (BLANK PHOTO SPACES) */}
      <section id="catering" className="bg-cream-200/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon-600/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-maroon-600">
                <Sparkles className="h-3.5 w-3.5" />
                {t.cateringBadge}
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
                {t.cateringTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-700">{t.cateringSub}</p>
            </div>

            <a
              href="tel:+917411768889"
              className="flex items-center gap-2 rounded-full bg-maroon-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-maroon-700"
            >
              <Phone className="h-4 w-4" />
              {t.cateringCta}
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {cateringSlots.map((slot, idx) => (
              <Reveal key={slot.id} delayMs={idx * 80}>
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-ink-900/10 bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                {slot.photoUrl ? (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImg({
                        src: slot.photoUrl,
                        caption: lang === 'en' ? slot.titleEn : slot.titleKn,
                      })
                    }
                    className="overflow-hidden border-b border-ink-900/10 bg-cream-50"
                  >
                    <img
                      src={slot.photoUrl}
                      alt={lang === 'en' ? slot.titleEn : slot.titleKn}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-contain transition duration-300 hover:scale-[1.03]"
                    />
                  </button>
                ) : (
                  <div className="flex h-56 flex-col items-center justify-center border-b-2 border-dashed border-maroon-600/25 bg-cream-100 p-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon-600/10 text-maroon-600">
                      <Camera className="h-6 w-6" />
                    </div>
                    <span className="mt-3 rounded-full bg-maroon-600/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-maroon-600">
                      Past Catering Photo Slot
                    </span>
                    <p className="mt-2 text-xs font-semibold text-ink-700">
                      {lang === 'en' ? slot.promptEn : slot.promptKn}
                    </p>
                  </div>
                )}

                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-ghee-600">
                    {lang === 'en' ? slot.capacityEn : slot.capacityKn}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-ink-900">
                    {lang === 'en' ? slot.titleEn : slot.titleKn}
                  </h3>
                </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* REAL PHOTO GALLERY (AUTO-SLIDING FEATURE + GRID) */}
      <section id="gallery" className="bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center sm:text-left">
              <h2 className="font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
                {t.galleryTitle}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-ink-700">{t.gallerySub}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous gallery slide"
                onClick={() =>
                  setHeroSlide(
                    (prev) => (prev - 1 + REAL_GALLERY.length) % REAL_GALLERY.length
                  )
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 bg-white text-ink-900 shadow-sm hover:bg-leaf-800 hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next gallery slide"
                onClick={() => setHeroSlide((prev) => (prev + 1) % REAL_GALLERY.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/15 bg-white text-ink-900 shadow-sm hover:bg-leaf-800 hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            onMouseEnter={() => setGalleryPaused(true)}
            onMouseLeave={() => setGalleryPaused(false)}
          >
            {REAL_GALLERY.map((photo, idx) => {
              const cap = lang === 'en' ? photo.captionEn : photo.captionKn;
              const isHighlighted = idx === heroSlide;
              return (
                <button
                  key={photo.src}
                  onClick={() => setLightboxImg({ src: photo.src, caption: cap })}
                  className={`group relative overflow-hidden rounded-2xl border-2 bg-cream-200 text-left shadow-sm transition hover:shadow-lg ${
                    isHighlighted ? 'border-maroon-600 shadow-md' : 'border-ink-900/10'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={cap}
                    loading="lazy"
                    className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="bg-white/95 px-4 py-3 text-xs font-semibold text-ink-900">
                    {cap}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* REAL GOOGLE REVIEWS */}
      <section id="reviews" className="border-t border-ink-900/10 bg-cream-200/40 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-ghee-500/25 bg-white p-6 shadow-sm sm:flex-row sm:p-8">
            <div className="text-center sm:text-left">
              <div className="inline-flex items-center gap-2 rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold text-leaf-800">
                <span className="text-ghee-500">★★★★★</span>
                <span>{GOOGLE_RATING.score} / 5.0 • Google Maps ({GOOGLE_RATING.totalReviews} Reviews)</span>
              </div>
              <h2 className="mt-2 font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
                {t.reviewsTitle}
              </h2>
              <p className="mt-1 text-sm text-ink-700">{t.reviewsSub}</p>
            </div>

            <a
              href={GOOGLE_RATING.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-leaf-800 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-leaf-700"
            >
              <Star className="h-4 w-4 fill-ghee-400 text-ghee-400" />
              {t.leaveReviewBtn}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {GOOGLE_REVIEWS.map((rev, idx) => (
              <Reveal key={rev.id} delayMs={idx * 80}>
                <a
                  href={GOOGLE_RATING.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-ink-900/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-leaf-800/30 hover:shadow-lg"
                >
                  <div>
                    {/* Google Reviewer Header */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-leaf-800 font-sans text-sm font-bold text-white">
                          {rev.author.charAt(0)}
                        </div>
                        <div>
                          <p className="font-sans text-sm font-bold text-ink-900">
                            {rev.author}
                          </p>
                          <p className="text-[11px] text-ink-500">
                            {lang === 'en' ? rev.badgeEn : rev.badgeKn}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink-900/10 bg-cream-50 font-sans text-xs font-extrabold text-leaf-800">
                        G
                      </span>
                    </div>

                    {/* Stars & Date */}
                    <div className="mt-4 flex items-center gap-2">
                      <div className="flex gap-0.5 text-ghee-500">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <span className="font-sans text-[11px] font-medium text-ink-500">
                        • {lang === 'en' ? rev.timeEn : rev.timeKn}
                      </span>
                    </div>

                    <p className="mt-3 font-sans text-base font-medium leading-relaxed text-ink-900">
                      &ldquo;{lang === 'en' ? rev.quoteEn : rev.quoteKn}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-ink-900/10 pt-3 text-[11px] font-bold text-leaf-800">
                    <span>
                      {lang === 'en' ? 'Posted on Google Maps' : 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗಿದೆ'}
                    </span>
                    <span className="inline-flex items-center gap-1 group-hover:underline">
                      {lang === 'en' ? 'View' : 'ನೋಡಿ'}
                      <ExternalLink className="h-3 w-3" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT & CULINARY HERITAGE */}
      <section id="about" className="border-y border-ink-900/10 bg-cream-100 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border-4 border-white shadow-xl">
              <img
                src="/images/reception.jpg"
                alt="SDB Khanavali Reception & Heritage Frames"
                loading="lazy"
                className="h-80 w-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-serif text-3xl font-bold text-leaf-800 sm:text-4xl">
              {t.aboutTitle}
            </h2>
            <p className="text-sm leading-relaxed text-ink-700 sm:text-base">{t.aboutP1}</p>
            <p className="text-sm leading-relaxed text-ink-700 sm:text-base">{t.aboutP2}</p>
            <p className="text-sm leading-relaxed text-ink-700 sm:text-base">{t.aboutP3}</p>

            <div className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 rounded-2xl border border-leaf-800/15 bg-white p-3.5 text-xs font-bold text-leaf-800">
                <ShieldCheck className="h-5 w-5 shrink-0 text-ghee-500" />
                {t.pillar1}
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-leaf-800/15 bg-white p-3.5 text-xs font-bold text-leaf-800">
                <Flame className="h-5 w-5 shrink-0 text-maroon-600" />
                {t.pillar2}
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-leaf-800/15 bg-white p-3.5 text-xs font-bold text-leaf-800">
                <HeartHandshake className="h-5 w-5 shrink-0 text-leaf-700" />
                {t.pillar3}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section id="faq" className="bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
              {t.faqTitle}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-ink-700">{t.faqSub}</p>
          </div>

          <div className="mt-10 space-y-3">
            {FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-sm transition hover:border-leaf-800/30"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-serif text-lg font-bold text-ink-900 sm:text-xl">
                      {lang === 'en' ? item.qEn : item.qKn}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-leaf-800 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-ink-900/10 bg-cream-50/70 px-6 py-4 text-sm leading-relaxed text-ink-700">
                      {lang === 'en' ? item.aEn : item.aKn}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT, LOCATION & INQUIRY */}
      <section id="contact" className="bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-bold text-ink-900 sm:text-4xl">
            {t.contactTitle}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 rounded-3xl border border-ink-900/10 bg-white p-6 shadow-md lg:col-span-6 sm:p-8">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-maroon-600" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
                    {t.addressLabel}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-ink-900">
                    {t.addressValue}
                  </p>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-leaf-800 hover:underline"
                  >
                    {t.ctaDirections} <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-leaf-800" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
                    {t.hoursLabel}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-ink-900">
                    {hoursText}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-ghee-600" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
                    {t.phoneLabel}
                  </p>
                  <a
                    href="tel:+917411768889"
                    className="mt-0.5 block font-sans text-xl font-bold tracking-wide text-maroon-600 hover:underline"
                  >
                    +91 74117 68889
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-leaf-800" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
                    {t.emailLabel}
                  </p>
                  <a
                    href="mailto:sdbkhanavali@gmail.com"
                    className="mt-0.5 block text-sm font-semibold text-ink-900 hover:text-leaf-800 hover:underline"
                  >
                    sdbkhanavali@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+917411768889"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-maroon-600 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-maroon-700"
                >
                  <Phone className="h-4 w-4" />
                  {t.callNowBtn}
                </a>
                <a
                  href="https://wa.me/917411768889"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-leaf-800 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-leaf-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.whatsappBtn}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-ink-900/10 pt-4">
                <span className="text-xs font-bold uppercase tracking-wider text-ink-500">
                  {lang === 'en' ? 'Follow Us:' : 'ನಮ್ಮನ್ನು ಅನುಸರಿಸಿ:'}
                </span>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 bg-cream-100 px-3.5 py-1.5 text-xs font-bold text-ink-900 transition hover:border-maroon-600 hover:text-maroon-600"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Instagram
                </a>
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 bg-cream-100 px-3.5 py-1.5 text-xs font-bold text-ink-900 transition hover:border-leaf-800 hover:text-leaf-800"
                >
                  <Facebook className="h-3.5 w-3.5" />
                  Facebook
                </a>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const msg = [
                  'Namaste SDB Khanavali! New Catering / Table Inquiry:',
                  `Name: ${inqName}`,
                  `Phone: ${inqPhone}`,
                  inqGuests ? `Guests: ${inqGuests}` : '',
                  inqDate ? `Date: ${inqDate}` : '',
                  inqNotes ? `Details: ${inqNotes}` : '',
                ]
                  .filter(Boolean)
                  .join('\n');
                const waUrl = `https://wa.me/917411768889?text=${encodeURIComponent(msg)}`;
                window.open(waUrl, '_blank', 'noopener,noreferrer');
                setInquirySent(true);
              }}
              className="space-y-4 rounded-3xl border border-ink-900/10 bg-white p-6 shadow-md lg:col-span-6 sm:p-8"
            >
              <h3 className="font-serif text-2xl font-bold text-ink-900">
                {t.inquiryTitle}
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  value={inqName}
                  onChange={(e) => setInqName(e.target.value)}
                  placeholder={lang === 'en' ? 'Your Name' : 'ನಿಮ್ಮ ಹೆಸರು'}
                  className="rounded-xl border border-ink-900/15 bg-cream-50 px-4 py-2.5 text-sm focus:border-leaf-800 focus:outline-none"
                />
                <input
                  required
                  type="tel"
                  value={inqPhone}
                  onChange={(e) => setInqPhone(e.target.value)}
                  placeholder={lang === 'en' ? 'Phone Number' : 'ಫೋನ್ ಸಂಖ್ಯೆ'}
                  className="rounded-xl border border-ink-900/15 bg-cream-50 px-4 py-2.5 text-sm focus:border-leaf-800 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="number"
                  min={1}
                  value={inqGuests}
                  onChange={(e) => setInqGuests(e.target.value)}
                  placeholder={lang === 'en' ? 'Guests (e.g. 25)' : 'ಅತಿಥಿಗಳ ಸಂಖ್ಯೆ'}
                  className="rounded-xl border border-ink-900/15 bg-cream-50 px-4 py-2.5 text-sm focus:border-leaf-800 focus:outline-none"
                />
                <input
                  type="date"
                  value={inqDate}
                  onChange={(e) => setInqDate(e.target.value)}
                  className="rounded-xl border border-ink-900/15 bg-cream-50 px-4 py-2.5 text-sm focus:border-leaf-800 focus:outline-none"
                />
              </div>
              <textarea
                rows={3}
                value={inqNotes}
                onChange={(e) => setInqNotes(e.target.value)}
                placeholder={
                  lang === 'en'
                    ? 'Catering menu preferences or table request...'
                    : 'ಕೇಟರಿಂಗ್ ಅಥವಾ ಟೇಬಲ್ ವಿವರಗಳು...'
                }
                className="w-full rounded-xl border border-ink-900/15 bg-cream-50 p-4 text-sm focus:border-leaf-800 focus:outline-none"
              />
              {inquirySent ? (
                <div className="rounded-2xl border border-leaf-700/30 bg-leaf-100 p-4 text-xs font-semibold text-leaf-800">
                  {t.inquirySent}
                </div>
              ) : (
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="submit"
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-leaf-800 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-leaf-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {lang === 'en' ? 'Send via WhatsApp' : 'ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಕಳುಹಿಸಿ'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const subject = `Catering / Table Inquiry from ${inqName || 'Guest'}`;
                      const body = [
                        `Name: ${inqName}`,
                        `Phone: ${inqPhone}`,
                        inqGuests ? `Guests: ${inqGuests}` : '',
                        inqDate ? `Date: ${inqDate}` : '',
                        inqNotes ? `Details: ${inqNotes}` : '',
                      ]
                        .filter(Boolean)
                        .join('\n');
                      window.location.href = `mailto:sdbkhanavali@gmail.com?subject=${encodeURIComponent(
                        subject
                      )}&body=${encodeURIComponent(body)}`;
                      setInquirySent(true);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full border border-maroon-600 bg-white py-3.5 text-xs font-bold uppercase tracking-wider text-maroon-600 transition hover:bg-maroon-600 hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                    {lang === 'en' ? 'Send via Email' : 'ಇಮೇಲ್ ಮೂಲಕ ಕಳುಹಿಸಿ'}
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Embedded Interactive Google Map (Exact Pin: Shri Doddabasaveshwara Khanavali) */}
          <div className="relative mt-8 overflow-hidden rounded-3xl border border-ink-900/10 bg-cream-200 shadow-md">
            <iframe
              title="Shri Doddabasaveshwara Khanavali — Infantry Road, near Vasavi School, Ballari"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3851.100352765733!2d76.9059271!3d15.152832500000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb7130064ab8a69%3A0x99406cbd250470c7!2sShri%20Doddabasaveshwara%20Khanavali!5e0!3m2!1sen!2sin!4v1798744926713!5m2!1sen!2sin"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0 sm:h-80"
            />
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-leaf-800 px-4 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-leaf-700"
            >
              <MapPin className="h-3.5 w-3.5 text-ghee-400" />
              {t.ctaDirections}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-leaf-900 py-10 text-cream-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.jpg?v=3"
              alt="SDB Khanavali"
              className="h-10 w-10 rounded-full border border-ghee-400/60 object-cover"
            />
            <div>
              <p className="font-serif text-lg font-bold text-white">{t.brand}</p>
              <p className="text-xs text-ghee-400">{t.tagline}</p>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 sm:items-end sm:pr-14">
            <p className="text-xs text-cream-200/75">
              {t.addressValue} • +91 74117 68889 • sdbkhanavali@gmail.com
            </p>
            <p className="text-[11px] text-cream-200/55">
              © {new Date().getFullYear()} {t.brand}. {lang === 'en' ? 'All rights reserved.' : 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.'}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ghee-400 hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5" />
                Instagram
              </a>
              <span className="text-white/25">•</span>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-ghee-400 hover:text-white"
              >
                <Facebook className="h-3.5 w-3.5" />
                Facebook
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex items-center gap-2 border-t border-ink-900/10 bg-cream-50/95 p-2.5 backdrop-blur-md sm:hidden">
        <a
          href="tel:+917411768889"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-maroon-600 py-2.5 text-xs font-bold text-white"
        >
          <Phone className="h-3.5 w-3.5" />
          {t.callNowBtn}
        </a>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-leaf-800 py-2.5 text-xs font-bold text-white"
        >
          <MapPin className="h-3.5 w-3.5 text-ghee-400" />
          {t.ctaDirections}
        </a>
      </div>

      {/* Floating Smooth Back-to-Top Button */}
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-20 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-ghee-500/40 bg-leaf-800 text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-leaf-700 sm:bottom-6 ${
          showScrollTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5 text-ghee-400" />
      </button>

      {/* Lightbox Modal for Real Photos */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="animate-scale-in max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl">
            <img
              src={lightboxImg.src}
              alt={lightboxImg.caption}
              className="max-h-[75vh] w-full bg-black object-contain"
            />
            <div className="flex items-center justify-between px-5 py-3">
              <p className="text-sm font-semibold text-ink-900">{lightboxImg.caption}</p>
              <button
                onClick={() => setLightboxImg(null)}
                className="rounded-full bg-cream-200 px-3 py-1 text-xs font-bold text-ink-900"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
