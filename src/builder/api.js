// Build Your Website API (clccrm backend, routes/appRoutes/websiteBuildApi.js).
import { ApiError } from '../lib/api';

const BASE = String(import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

async function call(path, { method = 'GET', body, key, signal } = {}) {
  if (!BASE) throw new ApiError('The website service is not configured.');
  let res;
  try {
    res = await fetch(`${BASE}/api/website-build${path}`, {
      method,
      headers: { Accept: 'application/json', ...(body ? { 'Content-Type': 'application/json' } : {}), ...(key ? { 'X-Build-Key': key } : {}) },
      body: body ? JSON.stringify(body) : undefined,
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
  if (res.status === 413) throw new ApiError('The photos are too large. Please remove a few and try again.', { status: 413 });
  throw new ApiError((data && data.message) || 'Something went wrong on our side. Please try again in a moment.', { status: res.status, fields: (data && data.errors) || null });
}

export const createBuild = (profile, site, website) => call('/builds', { method: 'POST', body: { profile, site, website } });
export const getBuild = (id, key, signal) => call(`/builds/${id}`, { key, signal });
export const saveBuild = (id, key, profile, site) => call(`/builds/${id}`, { method: 'PUT', key, body: { profile, site } });
export const getPreview = (id, p, signal) => call(`/preview/${id}?p=${encodeURIComponent(p || '')}`, { signal });
export const getLiveSite = (slug, signal) => call(`/sites/${encodeURIComponent(slug)}`, { signal });
export const getSiteByHost = (host, signal) => call(`/sites?host=${encodeURIComponent(host)}`, { signal });

// the client's edit key is kept on this device so the editor link works without the #k= part
const store = (id) => `clc-build-key:${id}`;
export const rememberKey = (id, key) => {
  try {
    localStorage.setItem(store(id), key);
    localStorage.setItem('clc-build-last', id);
  } catch {
    /* private mode */
  }
};
export const recallKey = (id) => {
  try {
    return localStorage.getItem(store(id)) || '';
  } catch {
    return '';
  }
};
export const lastBuildId = () => {
  try {
    return localStorage.getItem('clc-build-last') || '';
  } catch {
    return '';
  }
};
