export const supabaseConfig = {
  url: 'https://ycuvnvchtbvqwgbkylch.supabase.co',
  publishableKey: '',
  adminEmail: '',
  friendEmail: '',
};

export function isSupabaseConfigured() {
  return Boolean(
    supabaseConfig.url &&
    supabaseConfig.publishableKey &&
    supabaseConfig.adminEmail &&
    supabaseConfig.friendEmail,
  );
}
