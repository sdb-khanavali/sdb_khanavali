import React, { useEffect, useRef, useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  Utensils,
  Download,
  CheckCircle2,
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
  ArrowDown,
  Instagram,
  Facebook,
  Mail,
  ArrowUp,
  ChevronDown,
  Home,
  Building2,
} from 'lucide-react';
import {
  COPY,
  REAL_GALLERY,
  GOOGLE,
  GOOGLE_REVIEWS,
  FAQS,
  CATERING_OCCASIONS,
  CATERING_MENU_EXAMPLES,
  CATERING_WHATSAPP_DRAFT,
  Language,
} from '../../data/khanavaliContent';
import { MealShowcase } from '../ui/MealShowcase';
import { heroSizes, ResponsivePhoto } from '../ui/ResponsivePhoto';
import { Photo, PhotoViewer } from '../ui/PhotoViewer';
import { InquiryForm } from './InquiryForm';
import { DEFAULT_FULL_MEAL_PHOTO, getMenuSection, SiteData } from '../../data/siteStore';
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
  const fullMealItems = getMenuSection(siteData.menuItems, 'full_meal');
  const smallerMeals = getMenuSection(siteData.menuItems, 'smaller_meal');
  const activeOffers = siteData.offers;
  const announcementText =
    lang === 'en' ? siteData.settings.announcementEn : siteData.settings.announcementKn;
  const hoursText = (lang === 'en' ? siteData.settings.hoursEn : siteData.settings.hoursKn)
    .replace(/ (?:\(Dine-in • Takeaway • Custom Catering\)|\(ಡೈನ್-ಇನ್ • ಟೇಕ್‌ಅವೇ • ಕೇಟರಿಂಗ್\))$/, '');
  const [activeSection, setActiveSection] = useState('#home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [viewer, setViewer] = useState<{ photos: Photo[]; start: number } | null>(null);
  const setLightboxImg = (photo: Photo) => setViewer({ photos: [photo], start: 0 });
  const [failedMealPhoto, setFailedMealPhoto] = useState('');
  const requestedPhoto = siteData.settings.fullMealPhotoUrl;
  const mealPhoto = requestedPhoto && requestedPhoto !== failedMealPhoto
    ? requestedPhoto : DEFAULT_FULL_MEAL_PHOTO;
  const gallery = REAL_GALLERY.map(photo => ({
    src: photo.src,
    caption: lang === 'en' ? photo.captionEn : photo.captionKn,
  }));
  const showcase = [{ src: mealPhoto, caption: t.heroTitle }, ...gallery];
  const progress = useRef<HTMLDivElement>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  // Track scroll progress & back-to-top visibility
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]')).reverse();
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) {
        const fraction = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
        progress.current.style.transform = 'scaleX(' + fraction + ')';
      }
      setShowScrollTop(scrollTop > 420);
      const current = sections.find(section => section.getBoundingClientRect().top <= 110);
      setActiveSection(scrollTop >= docHeight - 1 ? '#contact' : '#' + (current?.id ?? 'home'));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    };
    const closeOutside = (event: Event) => {
      if (event.target instanceof Element && !event.target.closest('header')) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      window.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [mobileMenuOpen]);

  const instagramUrl = 'https://www.instagram.com/sridoddabasaveshwara_khanavali/';
  const facebookUrl = 'https://www.facebook.com/profile.php?id=61598056209783';

  const navLinks = [
    { href: '#home', label: t.navHome },
    { href: '#meals', label: t.navMeals },
    { href: '#catering', label: t.navCatering },
    { href: '#gallery', label: t.navGallery },
    { href: '#reviews', label: t.navReviews },
    { href: '#about', label: t.navAbout },
    { href: '#faq', label: t.navFaq },
    { href: '#contact', label: t.navContact },
  ];

  const mapsUrl = GOOGLE.directions;
  const [catering, setCatering] = useState(true);
  const [selection, setSelection] = useState<string[]>([]);
  const dishes = CATERING_MENU_EXAMPLES.filter(dish => selection.includes(dish.id))
    .map(dish => lang === 'en' ? dish.nameEn : dish.nameKn);
  const cateringPhotos = siteData.cateringSlots.filter(slot => slot.photoUrl?.trim()).map(slot => ({
    src: slot.photoUrl,
    caption: (lang === 'en' ? slot.titleEn : slot.titleKn) || t.cateringPhotos,
  }));
  const draft = CATERING_WHATSAPP_DRAFT[lang].replace('{dishes}', dishes.join(', '));
  const menuLinks = (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 text-xs font-bold">
      <span className="hidden sm:inline">{t.downloads}</span>
      {(['en', 'kn'] as const).map(code => (
        <a key={code} href={`/menus/sdb-menu-${code}.pdf`} download lang={code}
          aria-label={code === 'en' ? 'Download English menu PDF' : 'ಕನ್ನಡ ಮೆನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ'}
          className="inline-flex min-h-11 items-center gap-1.5 underline underline-offset-4 hover:no-underline">
          <Download size={16} /> {code === 'en' ? 'English menu' : 'ಕನ್ನಡ ಮೆನು'} PDF
        </a>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-cream-100 pb-16 text-ink-900 sm:pb-0">
      <div aria-hidden="true" className="site-intro pointer-events-none fixed inset-0 z-[60] grid place-content-center justify-items-center gap-4 bg-cream-100">
        <div className="relative rounded-full bg-white p-2 shadow-lg">
          <img src="/favicon.jpg?v=3" alt="" className="h-24 w-24 rounded-full object-cover" />
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-ghee-500/25 border-t-ghee-500 border-r-ghee-500" />
        </div>
        <span className="font-serif text-2xl font-bold text-leaf-800">{t.brandShort}</span>
      </div>

      {/* Smooth Scroll Progress Bar */}
      <div className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-1 bg-transparent">
        <div
          ref={progress}
          className="h-full origin-left scale-x-0 bg-gradient-to-r from-leaf-700 via-ghee-400 to-maroon-600"
        />
      </div>

      {/* Top Announcement Strip */}
      <div className="bg-leaf-900 px-4 py-2 text-center text-[11px] font-medium tracking-wide text-ghee-400 sm:text-xs">
        {announcementText}
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-leaf-800/10 bg-cream-50/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#home" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 sm:gap-3">
            <img
              src="/favicon.jpg?v=3"
              alt="SDB Khanavali Logo"
              className="h-10 w-10 shrink-0 rounded-full sm:h-11 sm:w-11 border-2 border-ghee-500/60 object-cover shadow-sm"
            />
            <div className="leading-tight">
              <span className="block font-serif text-sm font-bold text-leaf-800 min-[375px]:text-base sm:text-lg">
                {t.brandShort}
              </span>
              <span className="hidden text-[11px] font-semibold text-maroon-600 min-[410px]:block">
                {t.pureVeg}
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-4 whitespace-nowrap xl:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={activeSection === link.href ? 'location' : undefined}
                className="text-sm font-semibold text-ink-700 transition hover:text-leaf-800 aria-[current=location]:text-maroon-600 aria-[current=location]:underline aria-[current=location]:underline-offset-8 [html:lang(kn)_&]:text-xs"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
              lang={lang === 'en' ? 'kn' : 'en'}
              className="flex items-center gap-1.5 rounded-full border border-leaf-800/25 bg-cream-200/70 px-3 py-1.5 text-xs font-bold text-leaf-800 transition hover:bg-leaf-800 hover:text-white"
            >
              <Languages className="hidden h-3.5 w-3.5 min-[380px]:block" />
              <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
            </button>

            <a
              href="tel:+917411768889"
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-maroon-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-maroon-700 sm:flex"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>74117 68889</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/15 bg-white text-ink-900 xl:hidden"
              id="menu-toggle"
              aria-label={lang === 'en' ? 'Menu' : 'ಮೆನು'}
              aria-controls="mobile-nav"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav id="mobile-nav" className="absolute inset-x-0 top-full max-h-[calc(100dvh-8.5rem)] overflow-auto border-t border-leaf-800/10 bg-cream-50 px-4 py-4 shadow-xl xl:hidden">
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={activeSection === link.href ? 'location' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl px-3 py-2 text-sm font-semibold text-ink-900 hover:bg-cream-200 aria-[current=location]:bg-cream-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="home" className="relative overflow-hidden bg-gradient-to-b from-cream-50 to-cream-200/70">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-7 px-4 py-7 sm:px-6 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
          <div className="animate-fade-up min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-leaf-800/20 bg-leaf-100 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-leaf-800">
              <span className="h-2 w-2 rounded-full bg-leaf-700" />
              {t.heroBadge}
            </div>

            <h1 className="mt-3 font-serif text-[clamp(1.5rem,8vw,3.125rem)] font-bold leading-[1.16] tracking-tight text-ink-900 [overflow-wrap:anywhere] lg:text-[min(4vw,3.125rem)]">
              {t.brand}
            </h1>
            <p className="mt-2 text-sm font-bold text-maroon-600 sm:text-lg">
              {t.tagline}
            </p>
            <h2 className="mt-4 text-balance font-serif text-xl font-semibold text-leaf-800 sm:text-3xl">
              {t.heroTitle}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-700 sm:text-base">
              {t.heroSub}
            </p>

            <div className="mt-5 flex flex-wrap gap-2 sm:mt-7 sm:gap-3">
              <a href="#meals" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-leaf-800 px-3 py-3.5 text-center text-sm font-bold text-white shadow-md hover:bg-leaf-700 sm:flex-none sm:px-6">
                <Utensils className="h-4 w-4 shrink-0 text-ghee-400" />
                {t.navMeals}
                <ArrowDown className="hidden h-3.5 w-3.5 min-[380px]:block" />
              </a>
              <a href="#catering" className="flex flex-1 items-center justify-center gap-2 rounded-full bg-maroon-600 px-3 py-3.5 text-sm font-bold text-white shadow-md hover:bg-maroon-700 sm:flex-none sm:px-6">
                <HeartHandshake className="h-4 w-4 shrink-0" />
                {t.navCatering}
              </a>
              <a href={mapsUrl} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-full border border-ink-900/20 bg-white px-5 py-3.5 text-sm font-semibold text-ink-900 transition hover:border-leaf-800 hover:text-leaf-800 sm:flex">
                <MapPin className="h-4 w-4 text-maroon-600" />
                {t.ctaDirections}
              </a>
            </div>
            {menuLinks}
          </div>

          <MealShowcase
            photos={showcase}
            lang={lang}
            viewerOpen={viewer !== null}
            onOpen={start => setViewer({ photos: showcase, start })}
            onMealError={() => setFailedMealPhoto(requestedPhoto)}
          />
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
                      <ResponsivePhoto
                        src={offer.photoUrl}
                        sizes="(min-width: 1280px) 394px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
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
              {menuLinks}
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-ghee-400/40 bg-leaf-900/70 px-4 py-2 text-xs font-semibold text-ghee-400">
              <Droplets className="h-4 w-4" />
              {t.freeWaterBadge}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <button
              type="button"
              onClick={() => setLightboxImg({ src: mealPhoto, caption: t.fullMealTitle })}
              className="group self-center overflow-hidden rounded-3xl border-4 border-white/25 shadow-xl lg:col-span-5"
            >
              <ResponsivePhoto
                src={mealPhoto}
                sizes={heroSizes}
                onError={() => setFailedMealPhoto(requestedPhoto)}
                alt={t.fullMealTitle}
                loading="lazy"
                className="aspect-[4/3] w-full object-contain transition duration-300 group-hover:scale-[1.02]"
              />
            </button>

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

          <div className="mt-12 rounded-3xl border border-ghee-400/30 bg-cream-100 p-6 text-ink-900 sm:p-8">
            <div className="text-center">
              <h3 className="font-serif text-2xl font-bold text-maroon-600 sm:text-3xl">
                {t.smallerTitle}
              </h3>
              <p className="mt-1 text-sm text-ink-700">{t.smallerSub}</p>
            </div>
            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {smallerMeals.map((item, idx) => {
                const name = lang === 'en' ? item.nameEn : item.nameKn;
                return (
                  <Reveal key={item.id} delayMs={idx * 80}>
                    <article className="flex h-full flex-wrap items-center gap-4 rounded-2xl border border-ink-900/10 bg-white p-4 shadow-sm">
                      {item.photoUrl ? (
                        <button
                          type="button"
                          onClick={() => setLightboxImg({ src: item.photoUrl, caption: name })}
                          className="overflow-hidden rounded-xl"
                        >
                          <ResponsivePhoto src={item.photoUrl} alt={name} sizes="80px" width={80} height={80}
                            className="h-20 w-20 object-cover" />
                        </button>
                      ) : (
                        <div className="grid h-20 w-20 place-items-center rounded-xl bg-leaf-100 text-leaf-800">
                          <Utensils aria-hidden className="h-8 w-8" />
                        </div>
                      )}
                      <div className="min-w-[9rem] flex-1">
                        <h4 className="font-serif text-lg font-bold text-leaf-800">{name}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-ink-700">
                          {lang === 'en' ? item.descEn : item.descKn}
                        </p>
                        {item.price && <p className="mt-1 font-bold text-leaf-800">{item.price}</p>}
                        {!item.available && (
                          <p className="mt-1 text-xs font-bold text-maroon-600">
                            {lang === 'en' ? 'Sold out' : 'ಮುಗಿದಿದೆ'}
                          </p>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="catering" className="bg-cream-100 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-3xl bg-leaf-900 text-white lg:grid-cols-2">
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-widest text-ghee-400">{t.cateringBadge}</p>
              <h2 className="mt-3 text-balance font-serif text-3xl font-bold leading-tight sm:text-4xl">
                {t.cateringTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-cream-200 sm:text-base">{t.cateringSub}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
                <a href="#enquiry" onClick={() => setCatering(true)}
                  className="flex items-center gap-2 rounded-full bg-ghee-400 px-5 py-3 text-ink-900 hover:bg-cream-100">
                  {t.cateringQuote} <ArrowDown size={16} />
                </a>
                <a href="tel:+917411768889" className="flex items-center gap-2 rounded-full border border-white/60 px-5 py-3 hover:bg-white/10">
                  <Phone size={16} /> {t.cateringCallBtn}
                </a>
              </div>
            </div>
            <ResponsivePhoto src="/images/catering-meal.jpg" alt={t.heroTitle}
              sizes="(min-width: 1280px) 608px, (min-width: 1024px) calc(50vw - 32px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
              className="aspect-[16/9] h-full w-full object-cover lg:aspect-[4/3]" />
          </div>

          <div className="my-8 grid gap-6 md:grid-cols-3">
            {CATERING_OCCASIONS.map(occ => {
              const Icon = occ.icon === 'rings' ? HeartHandshake : occ.icon === 'home' ? Home : Building2;
              return (
                <div key={occ.id} className="flex gap-3">
                  <Icon className="mt-1 shrink-0 text-maroon-600" />
                  <div>
                    <h3 className="font-serif text-xl font-bold text-leaf-800">{lang === 'en' ? occ.titleEn : occ.titleKn}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-700">{lang === 'en' ? occ.descEn : occ.descKn}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="border-y border-ghee-500/40 py-4 text-center text-sm font-semibold text-maroon-600">{t.cateringExpNote}</p>

          {cateringPhotos.length > 0 && (
            <div className="mt-8">
              <h3 className="font-serif text-2xl font-bold">{t.cateringPhotos}</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {cateringPhotos.map((photo, start) => (
                  <button key={photo.src} onClick={() => setViewer({ photos: cateringPhotos, start })}>
                    <ResponsivePhoto src={photo.src} alt={photo.caption} sizes="(min-width: 1280px) 395px, (min-width: 640px) 33vw, 100vw"
                      className="aspect-[4/3] w-full rounded-xl object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="lg:sticky lg:top-24">
              <h3 className="font-serif text-3xl font-bold text-leaf-800">{t.cateringMenuTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-700">{t.cateringMenuNote}</p>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {CATERING_MENU_EXAMPLES.map(dish => (
                  <label key={dish.id} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-ink-900/15 bg-white px-4 py-3 text-sm font-semibold has-[:checked]:border-leaf-800 has-[:checked]:bg-leaf-100">
                    <input type="checkbox" checked={selection.includes(dish.id)}
                      onChange={() => {
                        setCatering(true);
                        setSelection(prev => prev.includes(dish.id) ? prev.filter(id => id !== dish.id) : [...prev, dish.id]);
                      }}
                      className="h-5 w-5 shrink-0 accent-leaf-800" />
                    {lang === 'en' ? dish.nameEn : dish.nameKn}
                  </label>
                ))}
              </div>
              <a href={`https://wa.me/917411768889?text=${encodeURIComponent(draft)}`} target="_blank" rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-leaf-800 px-5 py-3 text-sm font-bold text-leaf-800 hover:bg-leaf-100">
                <MessageCircle size={18} /> {t.cateringWaBtn}
              </a>
            </div>
            <InquiryForm lang={lang} catering={catering} setCatering={setCatering} dishes={dishes} />
          </div>
        </div>
      </section>

      <section id="gallery" className="bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-bold text-ink-900 sm:text-4xl">{t.galleryTitle}</h2>
          <p className="mt-2 text-center text-sm text-ink-700">{t.gallerySub}</p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((photo, start) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setViewer({ photos: gallery, start })}
                className="group overflow-hidden rounded-2xl border border-ink-900/10 bg-white text-left shadow-sm transition hover:shadow-lg"
              >
                <div className="overflow-hidden">
                  <ResponsivePhoto
                    src={photo.src}
                    alt=""
                    sizes="(min-width: 1280px) 393px, (min-width: 1024px) calc((100vw - 96px) / 3), (min-width: 640px) calc(50vw - 32px), calc(100vw - 32px)"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="px-4 py-3 text-xs font-semibold text-ink-900">{photo.caption}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="border-y border-ink-900/10 bg-cream-200/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <h2 className="font-serif text-3xl font-bold sm:text-4xl">{t.reviewsTitle}</h2>
              <p className="mt-3 flex items-center gap-2 text-sm text-ink-700">
                <Star className="shrink-0 fill-ghee-400 text-ghee-600" size={20} />
                <strong>5.0/5</strong> · {t.reviewsSub}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm font-bold">
              <a href={GOOGLE.reviews} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-leaf-800 px-4 py-3 text-leaf-800 hover:bg-leaf-100">
                {t.viewAllReviewsBtn} <ExternalLink size={15} />
              </a>
              <a href={GOOGLE.write} target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-leaf-800 px-4 py-3 text-white hover:bg-leaf-700">
                {t.leaveReviewBtn} <ExternalLink size={15} />
              </a>
            </div>
          </div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {GOOGLE_REVIEWS.map(review => (
              <figure key={review.author} className="rounded-2xl border border-ink-900/10 bg-white p-6">
                <figcaption className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
                  {review.author}
                  <span className="tracking-wider text-ghee-600" aria-label="5/5">★★★★★</span>
                </figcaption>
                <blockquote className="mt-4 font-serif text-lg text-ink-700">“{review[lang]}”</blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT & CULINARY HERITAGE */}
      <section id="about" className="border-y border-ink-900/10 bg-cream-100 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border-4 border-white shadow-xl">
              <ResponsivePhoto
                src="/images/reception.jpg"
                sizes="(min-width: 1280px) 476px, (min-width: 1024px) 40vw, (min-width: 640px) calc(100vw - 56px), calc(100vw - 40px)"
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
                      {item.id === 'hours' ? hoursText : lang === 'en' ? item.aEn : item.aKn}
                      {item.id === 'booking' && (
                        <a href="#enquiry" onClick={() => setCatering(true)} className="ml-2 font-bold text-leaf-800 underline">{t.cateringQuote}</a>
                      )}
                      {item.id === 'faq-6' && (
                        <a href={mapsUrl} target="_blank" rel="noreferrer" className="ml-2 font-bold text-leaf-800 underline">{t.ctaDirections}</a>
                      )}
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
                    className="mt-0.5 block break-all text-sm font-semibold text-ink-900 hover:text-leaf-800 hover:underline"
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

              <a href="#enquiry" onClick={() => setCatering(false)} className="inline-flex items-center gap-2 font-bold text-leaf-800 underline">
                {t.table} <ArrowUp size={16} />
              </a>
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

            <div className="relative min-h-80 overflow-hidden rounded-3xl border border-ink-900/10 bg-cream-200 shadow-md lg:col-span-6">
              <iframe
                title="Shri Doddabasaveshwara Khanavali — Infantry Road, near Vasavi School, Ballari"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3851.100352765733!2d76.9060444!3d15.1528896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb7130064ab8a69%3A0x99406cbd250470c7!2sShri%20Doddabasaveshwara%20Khanavali!5e0!3m2!1sen!2sin!4v1798744926713!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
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
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-leaf-900 py-10 text-cream-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/favicon.jpg?v=3"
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
        aria-label={lang === 'en' ? 'Back to top' : 'ಮೇಲಕ್ಕೆ ಹೋಗಿ'}
        disabled={!showScrollTop}
        onClick={() => window.scrollTo({ top: 0 })}
        className={`fixed bottom-6 right-5 z-40 hidden h-11 w-11 items-center justify-center rounded-full border border-ghee-500/40 bg-leaf-800 text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-leaf-700 xl:flex ${
          showScrollTop
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <ArrowUp className="h-5 w-5 text-ghee-400" />
      </button>

      {viewer && <PhotoViewer {...viewer} lang={lang} onClose={() => setViewer(null)} />}
    </div>
  );
};
