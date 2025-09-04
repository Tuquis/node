const { createClient } = require("@supabase/supabase-js");

const SUPABASE_URL = "https://mkbtnjihvmvvysfzfhby.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1rYnRuamlodm12dnlzZnpmaGJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0MzE4MzYsImV4cCI6MjA3MjAwNzgzNn0.nEd1tVMzFjdViETGaaPuy6WOnDtn-PVVcfkcPfz_KLE";

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

module.exports = supabase;
