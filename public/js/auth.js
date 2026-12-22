import { isSupabaseConfigured, supabaseConfig } from './config.js';

let client;
let loader;

export function loadSupabaseLibrary() {
  if (window.supabase?.createClient) {
    return Promise.resolve(window.supabase);
  }
  if (!loader) {
    loader = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = './assets/vendor/supabase.js';
      script.async = true;
      script.onload = () => {
        if (!window.supabase?.createClient) {
          reject(new Error('Supabase library did not load.'));
          return;
        }
        resolve(window.supabase);
      };
      script.onerror = () => reject(new Error('Supabase library failed to load.'));
      document.head.append(script);
    });
  }
  return loader;
}

export async function getSupabaseClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }
  if (client) {
    return client;
  }
  const library = await loadSupabaseLibrary();
  client = library.createClient(supabaseConfig.url, supabaseConfig.publishableKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: false,
      storage: window.localStorage,
    },
  });
  return client;
}

export async function restoreSession(supabase) {
  const { data, error } = await supabase.auth.getSession();
  if (error || !data.session) {
    return null;
  }

  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) {
    await supabase.auth.signOut();
    return null;
  }
  return userData.user;
}

export async function loginWithKeyword(supabase, keyword) {
  const emails = [supabaseConfig.adminEmail, supabaseConfig.friendEmail];
  let lastError = null;

  for (const email of emails) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: keyword,
    });
    if (!error && data.session) {
      return data.user;
    }
    lastError = error;
  }

  const failure = new Error('Incorrect keyword.');
  failure.cause = lastError;
  throw failure;
}

export async function resolveRole(supabase, userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    throw error;
  }
  if (data?.role !== 'admin' && data?.role !== 'friend') {
    throw new Error('This account is not allowed to use EMI Tracker.');
  }
  return data.role;
}

export async function logout(supabase) {
  if (!supabase) {
    return;
  }
  await supabase.auth.signOut();
}
