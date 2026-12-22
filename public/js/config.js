export const supabaseConfig = {
  url: 'https://ycuvnvchtbvqwgbkylch.supabase.co',
  publishableKey: 'sb_publishable_uuCehqprZHLjMGixu-xDGA_W0PYePIr',
  adminEmail: 'admin@emi-tracker.example',
  viewerEmail: 'viewer@emi-tracker.example',
};

export function isSupabaseConfigured() {
  return Boolean(
    supabaseConfig.url &&
    supabaseConfig.publishableKey &&
    supabaseConfig.adminEmail &&
    supabaseConfig.viewerEmail,
  );
}
