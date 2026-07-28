import {createClient} from '@supabase/supabase-js'

const SUPABASE_URL ="https://ajzpcnyzwsawkpguwddb.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFqenBjbnl6d3Nhd2twZ3V3ZGRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUxNjUwMzMsImV4cCI6MjEwMDc0MTAzM30.IA9kH0mWlDd3X2HfQK5xJRHCWC40yFtIfjUm46y7B7g";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
