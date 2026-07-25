import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  import.meta.env.VITE_FRUTTERIA_SUPABASE_URL,
  import.meta.env.VITE_FRUTTERIA_SUPABASE_KEY
);
