// js/supabase.js

const SUPABASE_URL =
"https://nwcxceitkmeoqjhklrxy.supabase.co";

const SUPABASE_ANON_KEY =
"sb_publishable_VBqVmZ3hR0fZ1_v9DNAyPw_Y68049up";

const supabaseClient =
supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

console.log(
    "Supabase collegato correttamente"
);