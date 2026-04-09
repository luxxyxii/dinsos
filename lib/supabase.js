import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.https://qgtjxclxsjmilcoxfhpk.supabase.co
const supabaseKey = process.env.qgtjxclxsjmilcoxfhpk

export const supabase = createClient(supabaseUrl, supabaseKey)