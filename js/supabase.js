import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// ==========================================
// CONFIGURACIÓN DE SUPABASE
// ==========================================

const SUPABASE_URL = "https://rlkkazlysgfnnoxvmlfn.supabase.co";
const SUPABASE_KEY = "sb_publishable_dHDR3IVVlwtKMkRpD174sg_MK_f0sy3";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);