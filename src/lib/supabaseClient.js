import { createClient } from "@supabase/supabase-js";

// Public client values for the HomeGym Supabase project. The publishable key
// is meant to ship in browser code (RLS protects the data). It is set here
// directly because a mistyped VITE_SUPABASE_ANON_KEY in Vercel made Supabase
// reject every request as "Invalid API key" and bounced users back to sign-in.
const HOMEGYM_SUPABASE_URL = "https://uudzrvznniticrxmvzhk.supabase.co";
const HOMEGYM_PUBLISHABLE_KEY = "sb_publishable__W3R4lEaHGbgO6c1oJkhTw_C9NE29ww";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || HOMEGYM_SUPABASE_URL;
const supabaseAnonKey = HOMEGYM_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // Fail loudly in dev rather than silently no-op-ing every DB call.
  // eslint-disable-next-line no-console
  console.error(
    "Missing VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY. Copy .env.example to .env and fill in your Supabase project's values."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Bucket used for body-log progress photos. Created per-user-scoped paths:
// `${user.id}/<filename>` — see storage policies in supabase/schema.sql.
export const PHOTO_BUCKET = "body-photos";
