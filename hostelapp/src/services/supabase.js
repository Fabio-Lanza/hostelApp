import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://grruludfygcelotbgxbd.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdycnVsdWRmeWdjZWxvdGJneGJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MjAyNjIsImV4cCI6MjA3NjI5NjI2Mn0.wNgPeJgocWiOX8-oRj5A7UdmAaAn47XH_yWe_NBNwJg'

const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase