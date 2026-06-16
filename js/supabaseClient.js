import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://lyvhoviwikrguwbbtlxc.supabase.co/rest/v1/";
const SUPABASE_KEY = "lyvhoviwikrguwbbtlxc";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);