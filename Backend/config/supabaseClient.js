
const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

let supabase = null;

if (supabaseUrl && supabaseKey) {
    try {
        supabase = createClient(supabaseUrl, supabaseKey);
    } catch (e) {
        console.warn("Supabase client initialization failed:", e.message);
    }
} else {
    console.warn("Missing SUPABASE_URL or SUPABASE_KEY. Running in offline/fallback mode.");
}

module.exports = supabase;
