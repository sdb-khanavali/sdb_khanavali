import { ADMIN_EMAIL, getSupabase } from '../lib/supabase';
import {
  COPY,
  FULL_MEAL_ITEMS,
  SMALLER_MEALS,
} from './khanavaliContent';

export interface DynamicMenuItem {
  id: string;
  section: 'full_meal' | 'smaller_meal';
  nameEn: string;
  nameKn: string;
  descEn: string;
  descKn: string;
  tagEn: string;
  tagKn: string;
  price: string;
  available: boolean;
  photoUrl: string;
}

// Use the same display order for local, cached and Supabase menus.
export function getMenuSection(items: DynamicMenuItem[], section: DynamicMenuItem['section']) {
  const dishes = section === 'full_meal' ? FULL_MEAL_ITEMS : SMALLER_MEALS;
  const order = new Map(dishes.map((dish, index) => [dish.id, index]));
  // Keep extra dishes in their saved order, before the final rice course.
  if (section === 'full_meal') order.set('lemon-white-rice', dishes.length + 1);
  const extra = dishes.length;
  return items
    .filter(item => item.section === section)
    .sort((a, b) => (order.get(a.id) ?? extra) - (order.get(b.id) ?? extra));
}

export interface DynamicCateringSlot {
  id: string;
  titleEn: string;
  titleKn: string;
  capacityEn: string;
  capacityKn: string;
  promptEn: string;
  promptKn: string;
  photoUrl: string;
}

export interface DynamicOffer {
  id: string;
  titleEn: string;
  titleKn: string;
  detailsEn: string;
  detailsKn: string;
  badge: string;
  photoUrl?: string;
  expiresAt: string; // ISO string
}

export interface SiteSettings {
  fullMealPhotoUrl: string;
  announcementEn: string;
  announcementKn: string;
  hoursEn: string;
  hoursKn: string;
}

export interface SiteData {
  menuItems: DynamicMenuItem[];
  cateringSlots: DynamicCateringSlot[];
  offers: DynamicOffer[];
  settings: SiteSettings;
}

const LOCAL_STORAGE_KEY = 'sdb_khanavali_site_data_v1';
const LOCAL_ADMIN_HASH =
  'bf018762deb2c71c2103b7090e67a5a330153381f6e682db9786a1295d94c7d8';

const DEFAULT_SMALLER_MEAL_PHOTOS: Record<string, string> = {
  'sm-chapathi': '/images/chapathi-palya.jpg',
  'sm-holige': '/images/holige-ghee.jpg',
};
export const DEFAULT_FULL_MEAL_PHOTO = '/images/full-banana-leaf-meal.jpg';

export function getInitialCachedSiteData(): SiteData {
  const fallback = getDefaultSiteData();
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as SiteData;
    const { active } = pruneExpiredOffers(parsed.offers || []);
    return {
      menuItems: parsed.menuItems?.length ? parsed.menuItems : fallback.menuItems,
      cateringSlots: parsed.cateringSlots?.length ? parsed.cateringSlots : fallback.cateringSlots,
      offers: active,
      settings: { ...fallback.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return fallback;
  }
}

export function getDefaultSiteData(): SiteData {
  const fullItems: DynamicMenuItem[] = FULL_MEAL_ITEMS.map((item) => ({
    id: item.id,
    section: 'full_meal',
    nameEn: item.nameEn,
    nameKn: item.nameKn,
    descEn: item.descEn,
    descKn: item.descKn,
    tagEn: item.tagEn,
    tagKn: item.tagKn,
    price: '',
    available: true,
    photoUrl: DEFAULT_SMALLER_MEAL_PHOTOS[item.id] || '',
  }));

  const smallItems: DynamicMenuItem[] = SMALLER_MEALS.map((item) => ({
    id: item.id,
    section: 'smaller_meal',
    nameEn: item.nameEn,
    nameKn: item.nameKn,
    descEn: item.descEn,
    descKn: item.descKn,
    tagEn: 'À La Carte',
    tagKn: 'ಲಘು ಊಟ',
    price: '',
    available: true,
    photoUrl: DEFAULT_SMALLER_MEAL_PHOTOS[item.id] || '',
  }));

  const catering: DynamicCateringSlot[] = [];

  return {
    menuItems: [...fullItems, ...smallItems],
    cateringSlots: catering,
    offers: [],
    settings: {
      fullMealPhotoUrl: DEFAULT_FULL_MEAL_PHOTO,
      announcementEn: COPY.en.announcement,
      announcementKn: COPY.kn.announcement,
      hoursEn: COPY.en.hoursValue,
      hoursKn: COPY.kn.hoursValue,
    },
  };
}

export function pruneExpiredOffers(offers: DynamicOffer[]): {
  active: DynamicOffer[];
  expiredIds: string[];
} {
  const now = Date.now();
  const active: DynamicOffer[] = [];
  const expiredIds: string[] = [];
  for (const offer of offers) {
    if (new Date(offer.expiresAt).getTime() > now) {
      active.push(offer);
    } else {
      expiredIds.push(offer.id);
    }
  }
  return { active, expiredIds };
}

export async function loadSiteData(): Promise<SiteData> {
  const fallback = getDefaultSiteData();

  // If the optional SDK chunk is offline, keep the same cached photos as the first paint.
  const supabase = await getSupabase()?.catch(() => null);
  if (supabase) {
    try {
      const [menuRes, catRes, offerRes, setRes] = await Promise.all([
        supabase.from('sdb_menu_items').select('*').order('sort_order', { ascending: true }),
        supabase.from('sdb_catering_photos').select('*').order('created_at', { ascending: true }),
        supabase.from('sdb_offers').select('*').order('expires_at', { ascending: true }),
        supabase.from('sdb_site_settings').select('*').eq('id', 'main').maybeSingle(),
      ]);

      const menuItems: DynamicMenuItem[] =
        menuRes.data && menuRes.data.length > 0
          ? menuRes.data.map((r) => ({
              id: r.id,
              section: r.section,
              nameEn: r.name_en,
              nameKn: r.name_kn,
              descEn: r.desc_en,
              descKn: r.desc_kn,
              tagEn: r.tag_en || '',
              tagKn: r.tag_kn || '',
              price: r.price || '',
              available: r.available ?? true,
              photoUrl: r.photo_url || DEFAULT_SMALLER_MEAL_PHOTOS[r.id] || '',
            }))
          : fallback.menuItems;

      const cateringSlots: DynamicCateringSlot[] =
        catRes.data && catRes.data.length > 0
          ? catRes.data.map((r) => ({
              id: r.id,
              titleEn: r.title_en,
              titleKn: r.title_kn,
              capacityEn: r.capacity_en,
              capacityKn: r.capacity_kn,
              promptEn: 'Past Catering Photo',
              promptKn: 'ಕೇಟರಿಂಗ್ ಫೋಟೋ',
              photoUrl: r.photo_url || DEFAULT_SMALLER_MEAL_PHOTOS[r.id] || '',
            }))
          : fallback.cateringSlots;

      const rawOffers: DynamicOffer[] = (offerRes.data || []).map((r) => ({
        id: r.id,
        titleEn: r.title_en,
        titleKn: r.title_kn,
        detailsEn: r.details_en,
        detailsKn: r.details_kn,
        badge: r.badge || 'Special Offer',
        photoUrl: r.photo_url || '',
        expiresAt: r.expires_at,
      }));

      const { active } = pruneExpiredOffers(rawOffers);

      const settings: SiteSettings = setRes.data
        ? {
            fullMealPhotoUrl: setRes.data.full_meal_photo_url || DEFAULT_FULL_MEAL_PHOTO,
            announcementEn: setRes.data.announcement_en || fallback.settings.announcementEn,
            announcementKn: setRes.data.announcement_kn || fallback.settings.announcementKn,
            hoursEn: setRes.data.hours_en || fallback.settings.hoursEn,
            hoursKn: setRes.data.hours_kn || fallback.settings.hoursKn,
          }
        : fallback.settings;

      const finalData: SiteData = { menuItems, cateringSlots, offers: active, settings };
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(finalData));
      } catch {
        // ignore storage quota errors
      }
      return finalData;
    } catch {
      return fallback;
    }
  }

  // LocalStorage fallback
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as SiteData;
    const { active, expiredIds } = pruneExpiredOffers(parsed.offers || []);
    const cleaned: SiteData = {
      menuItems: parsed.menuItems?.length ? parsed.menuItems : fallback.menuItems,
      cateringSlots: parsed.cateringSlots?.length ? parsed.cateringSlots : fallback.cateringSlots,
      offers: active,
      settings: { ...fallback.settings, ...(parsed.settings || {}) },
    };
    if (expiredIds.length > 0) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cleaned));
    }
    return cleaned;
  } catch {
    return fallback;
  }
}

export async function saveSiteData(data: SiteData): Promise<void> {
  const { active, expiredIds } = pruneExpiredOffers(data.offers);
  const cleanData: SiteData = { ...data, offers: active };

  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cleanData));

  const supabase = await getSupabase();
  if (supabase) {
    // Sync Settings
    await supabase.from('sdb_site_settings').upsert({
      id: 'main',
      full_meal_photo_url: cleanData.settings.fullMealPhotoUrl,
      announcement_en: cleanData.settings.announcementEn,
      announcement_kn: cleanData.settings.announcementKn,
      hours_en: cleanData.settings.hoursEn,
      hours_kn: cleanData.settings.hoursKn,
      updated_at: new Date().toISOString(),
    });

    // Sync Menu Items
    if (cleanData.menuItems.length > 0) {
      await supabase.from('sdb_menu_items').upsert(
        cleanData.menuItems.map((m, idx) => ({
          id: m.id,
          section: m.section,
          name_en: m.nameEn,
          name_kn: m.nameKn,
          desc_en: m.descEn,
          desc_kn: m.descKn,
          tag_en: m.tagEn,
          tag_kn: m.tagKn,
          price: m.price,
          available: m.available,
          photo_url: m.photoUrl,
          sort_order: idx,
        }))
      );
    }

    // Sync Catering Slots
    if (cleanData.cateringSlots.length > 0) {
      await supabase.from('sdb_catering_photos').upsert(
        cleanData.cateringSlots.map((c) => ({
          id: c.id,
          title_en: c.titleEn,
          title_kn: c.titleKn,
          capacity_en: c.capacityEn,
          capacity_kn: c.capacityKn,
          photo_url: c.photoUrl,
        }))
      );
    }

    // Sync Active Offers & Auto-delete Expired Offers
    if (cleanData.offers.length > 0) {
      const { error: offerErr } = await supabase.from('sdb_offers').upsert(
        cleanData.offers.map((o) => ({
          id: o.id,
          title_en: o.titleEn,
          title_kn: o.titleKn,
          details_en: o.detailsEn,
          details_kn: o.detailsKn,
          badge: o.badge,
          photo_url: o.photoUrl || '',
          expires_at: o.expiresAt,
        }))
      );
      // Graceful fallback if photo_url column hasn't been added in Supabase yet
      if (offerErr) {
        await supabase.from('sdb_offers').upsert(
          cleanData.offers.map((o) => ({
            id: o.id,
            title_en: o.titleEn,
            title_kn: o.titleKn,
            details_en: o.detailsEn,
            details_kn: o.detailsKn,
            badge: o.badge,
            expires_at: o.expiresAt,
          }))
        );
      }
    }
    if (expiredIds.length > 0) {
      await supabase.from('sdb_offers').delete().in('id', expiredIds);
    }
  }
}

export async function deleteStoragePhotoByUrl(photoUrl?: string): Promise<void> {
  const supabase = await getSupabase();
  if (!photoUrl || !supabase) return;
  const marker = '/storage/v1/object/public/sdb-media/';
  const idx = photoUrl.indexOf(marker);
  if (idx === -1) return;
  const objectPath = decodeURIComponent(photoUrl.slice(idx + marker.length).split('?')[0]);
  if (objectPath) {
    await supabase.storage.from('sdb-media').remove([objectPath]);
  }
}

export async function deleteOfferFromBackend(offerId: string): Promise<void> {
  const supabase = await getSupabase();
  if (supabase) {
    await supabase.from('sdb_offers').delete().eq('id', offerId);
  }
}

export async function deleteMenuItemFromBackend(itemId: string): Promise<void> {
  const supabase = await getSupabase();
  if (supabase) {
    await supabase.from('sdb_menu_items').delete().eq('id', itemId);
  }
}

export async function deleteCateringFromBackend(slotId: string): Promise<void> {
  const supabase = await getSupabase();
  if (supabase) {
    await supabase.from('sdb_catering_photos').delete().eq('id', slotId);
  }
}

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 900;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export async function uploadPhotoFile(file: File, folder: string): Promise<string> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Only JPG, PNG, or WebP images are allowed.');
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Image must be smaller than 5 MB.');
  }
  const supabase = await getSupabase();
  if (supabase) {
    const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
    const { error } = await supabase.storage.from('sdb-media').upload(path, file, {
      upsert: true,
    });
    if (!error) {
      const { data } = supabase.storage.from('sdb-media').getPublicUrl(path);
      return data.publicUrl;
    }
  }
  return compressImageToDataUrl(file);
}

async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function signInAdmin(
  email: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const normalized = email.trim().toLowerCase();
  if (normalized !== ADMIN_EMAIL) {
    return { ok: false, error: `Access denied. Only ${ADMIN_EMAIL} is authorized.` };
  }

  const connection = getSupabase();
  if (connection) {
    // A failed SDK download must not switch cloud authentication to local mode.
    const supabase = await connection.catch(() => null);
    if (!supabase) return { ok: false };
    const { error } = await supabase.auth.signInWithPassword({
      email: normalized,
      password,
    });
    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  }

  // Local strong password verification (SHA-256)
  const hash = await sha256Hex(password);
  if (hash !== LOCAL_ADMIN_HASH) {
    return { ok: false, error: 'Incorrect password. Please try again.' };
  }
  sessionStorage.setItem('sdb_local_admin_auth', '1');
  return { ok: true };
}

export async function checkAdminSession(): Promise<boolean> {
  const connection = getSupabase();
  if (connection) {
    const supabase = await connection.catch(() => null);
    if (!supabase) return false;
    const { data } = await supabase.auth.getSession();
    return data.session?.user?.email?.toLowerCase() === ADMIN_EMAIL;
  }
  return sessionStorage.getItem('sdb_local_admin_auth') === '1';
}

export async function signOutAdmin(): Promise<void> {
  sessionStorage.removeItem('sdb_local_admin_auth');
  const supabase = await getSupabase();
  if (supabase) {
    await supabase.auth.signOut();
  }
}
