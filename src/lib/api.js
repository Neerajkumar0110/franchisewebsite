// The site's only API call: the Contact Us form.
// The backend address comes from VITE_API_BASE_URL (see .env.example) — the
// one place it is read, so no component hard-codes a URL.
const BASE = String(import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, { status = 0, fields = null } = {}) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}

export async function sendContact(payload, { signal } = {}) {
  if (!BASE) throw new ApiError('The contact service is not configured. Please email us instead.');
  let res;
  try {
    res = await fetch(`${BASE}/api/website/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal,
    });
  } catch (e) {
    if (e.name === 'AbortError') throw e;
    throw new ApiError('We could not reach our server. Please check your connection and try again.');
  }
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* non-JSON error page */
  }
  if (res.ok && data && data.success) return data;
  if (res.status === 429) throw new ApiError((data && data.message) || 'Too many messages. Please try again in a few minutes.', { status: 429 });
  if (res.status === 400) throw new ApiError((data && data.message) || 'Please check the highlighted fields.', { status: 400, fields: (data && data.errors) || null });
  throw new ApiError((data && data.message) || 'Something went wrong on our side. Please try again in a moment.', { status: res.status });
}
