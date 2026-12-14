// Single gateway to Supabase Edge Functions (same pattern as the main Routiva app).
// The landing page never queries tables directly. It only calls the public
// join-waitlist function; leads are managed in the main app's admin panel.

export async function invokeFunction(name, payload = {}) {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    throw new Error('The service is not configured yet. Please try again later.');
  }

  let response;
  try {
    response = await fetch(`${url}/functions/v1/${name}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`
      },
      body: JSON.stringify(payload)
    });
  } catch {
    throw new Error('Unable to connect. Please check your internet connection and try again.');
  }

  const data = await response.json().catch(() => null);
  if (!data) {
    throw new Error('Unexpected server response. Please try again.');
  }
  if (!response.ok || data.success === false) {
    const err = new Error(data.error || `Request failed (${response.status})`);
    err.status = response.status;
    throw err;
  }
  return data;
}
