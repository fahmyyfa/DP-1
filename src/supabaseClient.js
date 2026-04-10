import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://tfdpnuoopoojijmfahkx.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRmZHBudW9vcG9vamlqbWZhaGt4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU4MTY3NTgsImV4cCI6MjA5MTM5Mjc1OH0.HF9xlIbSUEyfJRRLizsSboTs6ZWuElHfHnV0TxiBWF8";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
