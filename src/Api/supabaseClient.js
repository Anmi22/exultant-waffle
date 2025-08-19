import {createClient} from '@supabase/supabase-js'


const supabaseUrl = 'https://rjqnutqyyqegzdldnkwv.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJqcW51dHF5eXFlZ3pkbGRua3d2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM3ODA1ODcsImV4cCI6MjA2OTM1NjU4N30.xWt1I0frrp7HMuZqmqfk4arPmVxR6TMMQT-bMy_TSWg';

export const supabase = createClient(supabaseUrl, supabaseKey);

