export const ADMIN_EMAIL = 'sdbkhanavali@gmail.com';

const rawSupabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

let supabaseUrl: string | undefined;
try {
  if (rawSupabaseUrl) {
    supabaseUrl = new URL(rawSupabaseUrl.trim()).origin;
  }
} catch {
  supabaseUrl = rawSupabaseUrl;
}

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseAnonKey.includes('your-supabase-anon-key')
);

// The first render only needs cached photos. Load the SDK on first use and
// share one client between the settings fetch, session check and later uploads.
async function createSiteClient() {
  const { createClient } = await import('@supabase/supabase-js');
  return createClient(supabaseUrl!, supabaseAnonKey!);
}

let client: ReturnType<typeof createSiteClient> | undefined;
export function getSupabase() {
  if (!isSupabaseConfigured) return null;
  return client ??= createSiteClient().catch(error => {
    client = undefined;
    throw error;
  });
}
