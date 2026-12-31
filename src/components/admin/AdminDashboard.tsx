import React, { useEffect, useState } from 'react';
import {
  Camera,
  Clock,
  LogOut,
  Plus,
  Tag,
  Trash2,
  Utensils,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Upload,
} from 'lucide-react';
import {
  deleteCateringFromBackend,
  deleteMenuItemFromBackend,
  deleteOfferFromBackend,
  DynamicCateringSlot,
  DynamicMenuItem,
  DynamicOffer,
  pruneExpiredOffers,
  saveSiteData,
  signOutAdmin,
  SiteData,
  uploadPhotoFile,
} from '../../data/siteStore';
import { isSupabaseConfigured } from '../../lib/supabase';

interface AdminDashboardProps {
  siteData: SiteData;
  setSiteData: React.Dispatch<React.SetStateAction<SiteData>>;
  onExitToSite: () => void;
  onLoggedOut: () => void;
}

type AdminTab = 'offers' | 'photos' | 'menu' | 'settings';

function formatRemaining(expiresAt: string): string {
  const diff = new Date(expiresAt).getTime() - Date.now();
  if (diff <= 0) return 'Expired (auto-removing...)';
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(mins / 60);
  const days = Math.floor(hrs / 24);
  if (days > 0) return `Auto-deletes in ${days}d ${hrs % 24}h`;
  if (hrs > 0) return `Auto-deletes in ${hrs}h ${mins % 60}m`;
  return `Reminder: Auto-deletes in ${mins}m!`;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  siteData,
  setSiteData,
  onExitToSite,
  onLoggedOut,
}) => {
  const [tab, setTab] = useState<AdminTab>('offers');
  const [toast, setToast] = useState('');
  const [uploading, setUploading] = useState(false);

  // Offer Form State
  const [offerTitle, setOfferTitle] = useState('');
  const [offerTitleKn, setOfferTitleKn] = useState('');
  const [offerDetails, setOfferDetails] = useState('');
  const [offerDetailsKn, setOfferDetailsKn] = useState('');
  const [offerBadge, setOfferBadge] = useState('Limited Offer');
  const [offerExpiry, setOfferExpiry] = useState('');

  // New Catering Event State
  const [catTitle, setCatTitle] = useState('');
  const [catGuests, setCatGuests] = useState('50 – 200 Guests');

  // New Menu Item State
  const [newDishName, setNewDishName] = useState('');
  const [newDishNameKn, setNewDishNameKn] = useState('');
  const [newDishDesc, setNewDishDesc] = useState('');
  const [newDishPrice, setNewDishPrice] = useState('');
  const [newDishSection, setNewDishSection] = useState<'full_meal' | 'smaller_meal'>('smaller_meal');

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  // Auto-prune expired offers every 30s while in Admin
  useEffect(() => {
    const timer = setInterval(async () => {
      const { active, expiredIds } = pruneExpiredOffers(siteData.offers);
      if (expiredIds.length > 0) {
        const next = { ...siteData, offers: active };
        setSiteData(next);
        await saveSiteData(next);
      }
    }, 30000);
    return () => clearInterval(timer);
  }, [siteData, setSiteData]);

  const persist = async (next: SiteData, message: string) => {
    setSiteData(next);
    await saveSiteData(next);
    notify(message);
  };

  // --- OFFERS ---
  const handleAddOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerTitle.trim() || !offerExpiry) return;
    const newOffer: DynamicOffer = {
      id: `offer-${Date.now()}`,
      titleEn: offerTitle.trim(),
      titleKn: offerTitleKn.trim() || offerTitle.trim(),
      detailsEn: offerDetails.trim() || 'Available for Dine-in & Takeaway.',
      detailsKn: offerDetailsKn.trim() || offerDetails.trim() || 'ಡೈನ್-ಇನ್ ಮತ್ತು ಪಾರ್ಸೆಲ್‌ಗೆ ಲಭ್ಯವಿದೆ.',
      badge: offerBadge.trim() || 'Special Offer',
      expiresAt: new Date(offerExpiry).toISOString(),
    };
    const next = { ...siteData, offers: [...siteData.offers, newOffer] };
    await persist(next, 'Offer added! It will auto-delete after expiry.');
    setOfferTitle('');
    setOfferTitleKn('');
    setOfferDetails('');
    setOfferDetailsKn('');
    setOfferExpiry('');
  };

  const handleDeleteOffer = async (id: string) => {
    const next = { ...siteData, offers: siteData.offers.filter((o) => o.id !== id) };
    await persist(next, 'Offer deleted.');
    await deleteOfferFromBackend(id);
  };

  // --- PHOTOS ---
  const handleFullMealPhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const url = await uploadPhotoFile(file, 'meals');
    setUploading(false);
    await persist(
      { ...siteData, settings: { ...siteData.settings, fullMealPhotoUrl: url } },
      'Full Banana Leaf Meal photo updated!'
    );
  };

  const handleSmallerMealPhoto = async (
    itemId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const url = await uploadPhotoFile(file, 'smaller-meals');
    setUploading(false);
    const nextMenu = siteData.menuItems.map((m) =>
      m.id === itemId ? { ...m, photoUrl: url } : m
    );
    await persist({ ...siteData, menuItems: nextMenu }, 'Dish photo updated!');
  };

  const handleCateringPhotoUpload = async (
    slotId: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const url = await uploadPhotoFile(file, 'catering');
    setUploading(false);
    const nextSlots = siteData.cateringSlots.map((c) =>
      c.id === slotId ? { ...c, photoUrl: url } : c
    );
    await persist({ ...siteData, cateringSlots: nextSlots }, 'Catering photo uploaded!');
  };

  const handleAddCateringEvent = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !catTitle.trim()) return;
    setUploading(true);
    const url = await uploadPhotoFile(file, 'catering');
    setUploading(false);
    const newSlot: DynamicCateringSlot = {
      id: `cat-${Date.now()}`,
      titleEn: catTitle.trim(),
      titleKn: catTitle.trim(),
      capacityEn: catGuests.trim() || '20+ Guests',
      capacityKn: catGuests.trim() || '20+ ಅತಿಥಿಗಳು',
      promptEn: 'Past Catering Photo',
      promptKn: 'ಕೇಟರಿಂಗ್ ಫೋಟೋ',
      photoUrl: url,
    };
    await persist(
      { ...siteData, cateringSlots: [...siteData.cateringSlots, newSlot] },
      'New catering event added!'
    );
    setCatTitle('');
  };

  const handleDeleteCatering = async (id: string) => {
    const next = {
      ...siteData,
      cateringSlots: siteData.cateringSlots.filter((c) => c.id !== id),
    };
    await persist(next, 'Catering photo removed.');
    await deleteCateringFromBackend(id);
  };

  // --- MENU ---
  const handleAddMenuItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDishName.trim()) return;
    const item: DynamicMenuItem = {
      id: `dish-${Date.now()}`,
      section: newDishSection,
      nameEn: newDishName.trim(),
      nameKn: newDishNameKn.trim() || newDishName.trim(),
      descEn: newDishDesc.trim() || 'Freshly prepared homestyle dish.',
      descKn: newDishDesc.trim() || 'ತಾಜಾ ಮನೆ ಶೈಲಿಯ ಅಡುಗೆ.',
      tagEn: newDishSection === 'full_meal' ? 'Unlimited' : 'À La Carte',
      tagKn: newDishSection === 'full_meal' ? 'ಅನಿಯಮಿತ' : 'ಲಘು ಊಟ',
      price: newDishPrice.trim(),
      available: true,
      photoUrl: '',
    };
    await persist(
      { ...siteData, menuItems: [...siteData.menuItems, item] },
      'New dish added to menu!'
    );
    setNewDishName('');
    setNewDishNameKn('');
    setNewDishDesc('');
    setNewDishPrice('');
  };

  const handleToggleAvailable = async (id: string) => {
    const nextMenu = siteData.menuItems.map((m) =>
      m.id === id ? { ...m, available: !m.available } : m
    );
    await persist({ ...siteData, menuItems: nextMenu }, 'Availability updated.');
  };

  const handlePriceChange = async (id: string, price: string) => {
    const nextMenu = siteData.menuItems.map((m) =>
      m.id === id ? { ...m, price } : m
    );
    setSiteData({ ...siteData, menuItems: nextMenu });
    await saveSiteData({ ...siteData, menuItems: nextMenu });
  };

  const handleDeleteMenuItem = async (id: string) => {
    const next = {
      ...siteData,
      menuItems: siteData.menuItems.filter((m) => m.id !== id),
    };
    await persist(next, 'Dish deleted from menu.');
    await deleteMenuItemFromBackend(id);
  };

  return (
    <div className="min-h-screen bg-cream-100 text-ink-900">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-ink-900/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.jpg?v=3"
              alt="SDB Khanavali"
              className="h-10 w-10 rounded-full border border-ghee-500/60 object-cover"
            />
            <div>
              <h1 className="font-serif text-lg font-bold text-leaf-800 sm:text-xl">
                SDB Khanavali — Owner Panel
              </h1>
              <p className="text-[11px] text-ink-500">
                Signed in as sdbkhanavali@gmail.com •{' '}
                {isSupabaseConfigured ? 'Supabase Cloud Synced' : 'Local Mode'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onExitToSite}
              className="flex items-center gap-1.5 rounded-full border border-leaf-800/25 bg-cream-100 px-3.5 py-1.5 text-xs font-bold text-leaf-800 hover:bg-leaf-800 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Live Site
            </button>
            <button
              onClick={async () => {
                await signOutAdmin();
                onLoggedOut();
              }}
              className="flex items-center gap-1.5 rounded-full bg-maroon-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-maroon-700"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* Simple 4-Tab Bar */}
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-2.5 sm:px-6">
          {(
            [
              { id: 'offers', label: 'Offers & Auto-Expiry', icon: <Tag className="h-4 w-4" /> },
              { id: 'photos', label: 'Catering & Food Photos', icon: <Camera className="h-4 w-4" /> },
              { id: 'menu', label: 'Menu Manager', icon: <Utensils className="h-4 w-4" /> },
              { id: 'settings', label: 'Hours & Banner', icon: <Clock className="h-4 w-4" /> },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                tab === t.id
                  ? 'bg-leaf-800 text-white shadow-sm'
                  : 'bg-cream-200/70 text-ink-700 hover:bg-cream-200'
              }`}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-leaf-800 px-5 py-3 text-xs font-bold text-white shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-ghee-400" />
          {toast}
        </div>
      )}

      {uploading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="rounded-2xl bg-white px-6 py-4 text-sm font-bold text-leaf-800 shadow-xl">
            Uploading photo... please wait
          </div>
        </div>
      )}

      <main className="mx-auto max-w-6xl p-4 sm:p-6">
        {/* TAB 1: OFFERS & AUTO-EXPIRY */}
        {tab === 'offers' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddOffer}
              className="space-y-4 rounded-3xl border border-ink-900/10 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <h2 className="font-serif text-2xl font-bold text-leaf-800">
                Add Upcoming Offer
              </h2>
              <p className="text-xs text-ink-500">
                Set an expiry date &amp; time. The offer will automatically disappear and
                delete once completed!
              </p>

              <input
                required
                type="text"
                value={offerTitle}
                onChange={(e) => setOfferTitle(e.target.value)}
                placeholder="Offer Title (e.g. Ugadi Special Holige Feast)"
                className="w-full rounded-xl border border-ink-900/15 bg-cream-50 px-4 py-2.5 text-sm focus:border-leaf-800 focus:outline-none"
              />
              <input
                type="text"
                value={offerTitleKn}
                onChange={(e) => setOfferTitleKn(e.target.value)}
                placeholder="Kannada Title (optional)"
                className="w-full rounded-xl border border-ink-900/15 bg-cream-50 px-4 py-2.5 text-sm focus:border-leaf-800 focus:outline-none"
              />
              <input
                type="text"
                value={offerBadge}
                onChange={(e) => setOfferBadge(e.target.value)}
                placeholder="Badge (e.g. Limited Time / 10% Off)"
                className="w-full rounded-xl border border-ink-900/15 bg-cream-50 px-4 py-2.5 text-sm focus:border-leaf-800 focus:outline-none"
              />
              <textarea
                rows={2}
                value={offerDetails}
                onChange={(e) => setOfferDetails(e.target.value)}
                placeholder="Offer description (English)..."
                className="w-full rounded-xl border border-ink-900/15 bg-cream-50 p-3 text-sm focus:border-leaf-800 focus:outline-none"
              />
              <textarea
                rows={2}
                value={offerDetailsKn}
                onChange={(e) => setOfferDetailsKn(e.target.value)}
                placeholder="Offer description in Kannada (optional)..."
                className="w-full rounded-xl border border-ink-900/15 bg-cream-50 p-3 text-sm focus:border-leaf-800 focus:outline-none"
              />
              <div>
                <label className="mb-1 block text-xs font-bold text-ink-700">
                  Auto-Delete Date &amp; Time (Reminder)
                </label>
                <input
                  required
                  type="datetime-local"
                  value={offerExpiry}
                  onChange={(e) => setOfferExpiry(e.target.value)}
                  className="w-full rounded-xl border border-ink-900/15 bg-cream-50 px-4 py-2.5 text-sm focus:border-leaf-800 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-leaf-800 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-leaf-700"
              >
                <Plus className="h-4 w-4" />
                Publish Offer
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              <h2 className="font-serif text-2xl font-bold text-ink-900">
                Active Offers ({siteData.offers.length})
              </h2>
              {siteData.offers.length === 0 ? (
                <div className="rounded-3xl border-2 border-dashed border-ink-900/15 bg-white p-8 text-center text-sm text-ink-500">
                  No active offers right now. Add an offer on the left!
                </div>
              ) : (
                siteData.offers.map((offer) => (
                  <div
                    key={offer.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-ink-900/10 bg-white p-5 shadow-sm"
                  >
                    <div>
                      <span className="rounded-full bg-ghee-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase text-ghee-600">
                        {offer.badge}
                      </span>
                      <h3 className="mt-1.5 font-serif text-xl font-bold text-ink-900">
                        {offer.titleEn}
                      </h3>
                      <p className="mt-1 text-xs text-ink-700">{offer.detailsEn}</p>
                      <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-maroon-600/10 px-3 py-1 text-[11px] font-bold text-maroon-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {formatRemaining(offer.expiresAt)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDeleteOffer(offer.id)}
                      className="rounded-full border border-maroon-600/20 p-2 text-maroon-600 hover:bg-maroon-600 hover:text-white"
                      title="Delete Offer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 2: CATERING & FOOD PHOTOS */}
        {tab === 'photos' && (
          <div className="space-y-8">
            {/* Full Meal Photo */}
            <div className="rounded-3xl border border-ink-900/10 bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-leaf-800">
                1. Full Banana Leaf Meal Photo
              </h2>
              <div className="mt-4 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                {siteData.settings.fullMealPhotoUrl ? (
                  <img
                    src={siteData.settings.fullMealPhotoUrl}
                    alt="Full Banana Leaf Meal"
                    className="h-36 w-52 rounded-2xl bg-cream-50 object-contain shadow"
                  />
                ) : (
                  <div className="flex h-36 w-52 items-center justify-center rounded-2xl border-2 border-dashed border-ink-900/20 bg-cream-100 text-xs text-ink-500">
                    No photo uploaded yet
                  </div>
                )}
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-leaf-800 px-5 py-2.5 text-xs font-bold text-white hover:bg-leaf-700">
                  <Upload className="h-4 w-4" />
                  Upload Full Meal Photo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFullMealPhoto}
                  />
                </label>
              </div>
            </div>

            {/* Smaller Meals Photos */}
            <div className="rounded-3xl border border-ink-900/10 bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-leaf-800">
                2. Smaller Meal Photos
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {siteData.menuItems
                  .filter((m) => m.section === 'smaller_meal')
                  .map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-ink-900/10 bg-cream-50 p-4"
                    >
                      {item.photoUrl ? (
                        <img
                          src={item.photoUrl}
                          alt={item.nameEn}
                          className="h-36 w-full rounded-xl bg-white object-contain"
                        />
                      ) : (
                        <div className="flex h-32 items-center justify-center rounded-xl border-2 border-dashed border-ink-900/15 bg-white text-xs text-ink-500">
                          No photo yet
                        </div>
                      )}
                      <p className="mt-2 font-serif text-lg font-bold">{item.nameEn}</p>
                      <label className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-maroon-600 px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-maroon-700">
                        <Upload className="h-3.5 w-3.5" />
                        Upload Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleSmallerMealPhoto(item.id, e)}
                        />
                      </label>
                    </div>
                  ))}
              </div>
            </div>

            {/* Past Catering Photos */}
            <div className="rounded-3xl border border-ink-900/10 bg-white p-6 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-leaf-800">
                3. Past Catering Photos
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {siteData.cateringSlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex flex-col justify-between rounded-2xl border border-ink-900/10 bg-cream-50 p-4"
                  >
                    <div>
                      {slot.photoUrl ? (
                        <img
                          src={slot.photoUrl}
                          alt={slot.titleEn}
                          className="h-36 w-full rounded-xl bg-white object-contain"
                        />
                      ) : (
                        <div className="flex h-36 items-center justify-center rounded-xl border-2 border-dashed border-ink-900/15 bg-white text-xs text-ink-500">
                          No catering photo yet
                        </div>
                      )}
                      <p className="mt-2 font-serif text-lg font-bold">{slot.titleEn}</p>
                      <p className="text-xs text-ink-500">{slot.capacityEn}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-leaf-800 px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-leaf-700">
                        <Upload className="h-3.5 w-3.5" />
                        {slot.photoUrl ? 'Replace' : 'Upload'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleCateringPhotoUpload(slot.id, e)}
                        />
                      </label>
                      <button
                        onClick={() => handleDeleteCatering(slot.id)}
                        className="rounded-full p-1.5 text-maroon-600 hover:bg-maroon-600/10"
                        title="Delete Slot"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Catering Event */}
              <div className="mt-6 rounded-2xl border border-leaf-800/20 bg-leaf-100/50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-leaf-800">
                  + Add New Catering Event Photo
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={catTitle}
                    onChange={(e) => setCatTitle(e.target.value)}
                    placeholder="Event Title (e.g. Ballari Wedding Reception)"
                    className="flex-1 rounded-xl border border-ink-900/15 bg-white px-3.5 py-2 text-sm"
                  />
                  <input
                    type="text"
                    value={catGuests}
                    onChange={(e) => setCatGuests(e.target.value)}
                    placeholder="Guests (e.g. 250 Guests)"
                    className="w-44 rounded-xl border border-ink-900/15 bg-white px-3.5 py-2 text-sm"
                  />
                  <label
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white ${
                      catTitle.trim()
                        ? 'cursor-pointer bg-maroon-600 hover:bg-maroon-700'
                        : 'cursor-not-allowed bg-ink-500/40'
                    }`}
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Choose Photo &amp; Add
                    <input
                      type="file"
                      accept="image/*"
                      disabled={!catTitle.trim()}
                      className="hidden"
                      onChange={handleAddCateringEvent}
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MENU MANAGER */}
        {tab === 'menu' && (
          <div className="space-y-6">
            <form
              onSubmit={handleAddMenuItem}
              className="rounded-3xl border border-ink-900/10 bg-white p-6 shadow-sm"
            >
              <h2 className="font-serif text-2xl font-bold text-leaf-800">
                Add New Dish to Menu
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5">
                <input
                  required
                  type="text"
                  value={newDishName}
                  onChange={(e) => setNewDishName(e.target.value)}
                  placeholder="Dish Name (English)"
                  className="rounded-xl border border-ink-900/15 bg-cream-50 px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  value={newDishNameKn}
                  onChange={(e) => setNewDishNameKn(e.target.value)}
                  placeholder="Kannada Name (optional)"
                  className="rounded-xl border border-ink-900/15 bg-cream-50 px-3.5 py-2 text-sm"
                />
                <input
                  type="text"
                  value={newDishPrice}
                  onChange={(e) => setNewDishPrice(e.target.value)}
                  placeholder="Price (e.g. ₹120)"
                  className="rounded-xl border border-ink-900/15 bg-cream-50 px-3.5 py-2 text-sm"
                />
                <select
                  value={newDishSection}
                  onChange={(e) =>
                    setNewDishSection(e.target.value as 'full_meal' | 'smaller_meal')
                  }
                  className="rounded-xl border border-ink-900/15 bg-cream-50 px-3.5 py-2 text-sm"
                >
                  <option value="smaller_meal">Smaller / À La Carte</option>
                  <option value="full_meal">Full Banana Leaf Item</option>
                </select>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-1.5 rounded-full bg-leaf-800 px-4 py-2 text-xs font-bold text-white hover:bg-leaf-700"
                >
                  <Plus className="h-4 w-4" />
                  Add Dish
                </button>
              </div>
              <input
                type="text"
                value={newDishDesc}
                onChange={(e) => setNewDishDesc(e.target.value)}
                placeholder="Short description..."
                className="mt-3 w-full rounded-xl border border-ink-900/15 bg-cream-50 px-3.5 py-2 text-sm"
              />
            </form>

            <div className="space-y-3">
              {siteData.menuItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink-900/10 bg-white p-4 shadow-sm"
                >
                  <div>
                    <span className="rounded-full bg-cream-200 px-2.5 py-0.5 text-[10px] font-bold uppercase text-ink-700">
                      {item.section === 'full_meal' ? 'Full Meal' : 'Smaller Meal'}
                    </span>
                    <h3 className="mt-1 font-serif text-lg font-bold text-ink-900">
                      {item.nameEn}
                    </h3>
                    <p className="text-xs text-ink-500">{item.descEn}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      value={item.price}
                      onChange={(e) => handlePriceChange(item.id, e.target.value)}
                      placeholder="₹ Price"
                      className="w-24 rounded-xl border border-ink-900/15 bg-cream-50 px-3 py-1.5 text-xs font-semibold"
                    />
                    <button
                      onClick={() => handleToggleAvailable(item.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                        item.available
                          ? 'bg-leaf-100 text-leaf-800'
                          : 'bg-maroon-600/15 text-maroon-600'
                      }`}
                    >
                      {item.available ? 'Available' : 'Sold Out'}
                    </button>
                    <button
                      onClick={() => handleDeleteMenuItem(item.id)}
                      className="rounded-full p-2 text-maroon-600 hover:bg-maroon-600/10"
                      title="Delete Dish"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: HOURS & BANNER */}
        {tab === 'settings' && (
          <div className="max-w-2xl space-y-4 rounded-3xl border border-ink-900/10 bg-white p-6 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-leaf-800">
              Hours &amp; Top Announcement
            </h2>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink-700">
                Top Announcement Bar (English)
              </label>
              <input
                type="text"
                value={siteData.settings.announcementEn}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    settings: { ...siteData.settings, announcementEn: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-ink-900/15 bg-cream-50 px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-ink-700">
                Opening Hours (English)
              </label>
              <input
                type="text"
                value={siteData.settings.hoursEn}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    settings: { ...siteData.settings, hoursEn: e.target.value },
                  })
                }
                className="w-full rounded-xl border border-ink-900/15 bg-cream-50 px-4 py-2.5 text-sm"
              />
            </div>
            <button
              onClick={() => persist(siteData, 'Restaurant settings saved!')}
              className="rounded-full bg-leaf-800 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-leaf-700"
            >
              Save Settings
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
