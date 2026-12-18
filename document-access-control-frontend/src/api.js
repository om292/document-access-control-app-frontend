const BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/$/, '');

export const routes = {
  csrf: '/api/auth/csrf',
  login: '/api/auth/login',
  register: '/api/auth/register',
  me: '/api/auth/me',
  logout: '/api/auth/logout',
  documents: '/api/documents',
  adminDocuments: '/api/admin/documents',
  myRequests: '/api/access-requests/my',
  requests: '/api/admin/access-requests'
};

// Keep the token only for the request it was fetched for. The backend clears
// the CSRF cookie after authentication, and another browser tab can rotate it.
let csrf = '';

async function token() {
  const res = await fetch(BASE + routes.csrf, {
    credentials: 'include',
    cache: 'no-store'
  });

  const data = await res.json().catch(() => null);

  if (!res.ok || !data?.data?.token) {
    throw new Error(data?.message || 'Could not obtain CSRF token');
  }

  csrf = data.data.token;
}

export async function api(path, opt = {}) {
  const method = (opt.method || 'GET').toUpperCase();
  const headers = new Headers(opt.headers || {});

  if (opt.body && !(opt.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    // Fetch a fresh token immediately before every state-changing request.
    // This avoids sending a cached token after login or from another tab.
    await token();
    headers.set('X-XSRF-TOKEN', csrf);
  }

  const res = await fetch(BASE + path, {
    ...opt,
    method,
    headers,
    credentials: 'include'
  });

  const ct = res.headers.get('content-type') || '';
  const data = ct.includes('json')
    ? await res.json().catch(() => null)
    : await res.text();

  // Spring Security clears the CSRF cookie after login/logout. Do not reuse
  // the token that was sent with either authentication request.
  if (path === routes.login || path === routes.logout) {
    csrf = '';
  }

  if (!res.ok) {
    throw new Error(data?.message || data?.error || ('HTTP ' + res.status));
  }

  return data;
}

export async function signIn(email, password) {
  return api(routes.login, {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
}

export async function signUp(name, email, password) {
  return api(routes.register, {
    method: 'POST',
    body: JSON.stringify({ name, email, password })
  });
}
