import Constants from 'expo-constants';

// In dev, talk to the FastAPI server running on your laptop. Expo hands us the
// laptop's LAN IP via hostUri, so a physical phone in Expo Go reaches it too
// (plain "localhost" from a phone would hit the phone itself, not your machine).
function resolveDevHost() {
  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.expoGoConfig?.debuggerHost ||
    Constants.manifest?.debuggerHost;
  return hostUri ? hostUri.split(':')[0] : null;
}

const DEV_HOST = resolveDevHost();

// TODO: replace the production fallback with your deployed backend URL.
export const BASE_URL =
  __DEV__ && DEV_HOST
    ? `http://${DEV_HOST}:8000`
    : 'https://your-bazaar-api.example.com';

let authToken = null;

export function setToken(token) {
  authToken = token;
}

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(path, { method = 'GET', body } = {}) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(`Can't reach the server at ${BASE_URL}`, 0);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const detail = data?.detail;
    const msg = typeof detail === 'string' ? detail : `Request failed (${res.status})`;
    throw new ApiError(msg, res.status);
  }
  return data;
}

// Backend returns only { access_token }; the caller fetches the user after.
export function register({ phone, password, name, email }) {
  return request('/auth/register', {
    method: 'POST',
    body: { phone, password, name, email },
  });
}

export function login({ phone, password }) {
  return request('/auth/login', { method: 'POST', body: { phone, password } });
}

export function fetchMe() {
  return request('/auth/me');
}
