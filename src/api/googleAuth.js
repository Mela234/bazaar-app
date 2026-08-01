import { useEffect } from 'react';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { BASE_URL } from './client';

WebBrowser.maybeCompleteAuthSession();

// Your three Google OAuth client IDs (from Google Cloud Console). These are
// client IDs, not secrets — safe in source. A missing one just disables Google
// sign-in on that platform; it won't crash the others.
// NOTE: no "http://" prefixes — these are bare client IDs.
const GOOGLE_CLIENT_IDS = {
  webClientId:
    '1024542944483-fliasic13uec0lhtkl2gr7nuaumt1sbi.apps.googleusercontent.com',
  iosClientId:
    '1024542944483-0bumtuf57mujkiln6or9gmss592od2pv.apps.googleusercontent.com',
  androidClientId:
    '1024542944483-n7oobtvmq7mpdcfir71kijkg9u75o22h.apps.googleusercontent.com',
};

// Flow: promptGoogle() -> Google account picker -> Google ID token ->
// POST /auth/google -> backend verifies + returns OUR JWT -> onToken(jwt),
// which AuthContext.signInWithToken turns into a session, same as phone login.
export function useGoogleSignIn({ onToken, onError }) {
  const [request, response, promptAsync] =
    Google.useIdTokenAuthRequest(GOOGLE_CLIENT_IDS);

  useEffect(() => {
    if (!response) return;

    if (response.type === 'success') {
      const idToken = response.params?.id_token;
      if (!idToken) {
        onError?.('Google did not return a token');
        return;
      }
      exchangeWithBackend(idToken)
        .then(onToken)
        .catch((e) => onError?.(e.message));
    } else if (response.type === 'error') {
      onError?.(response.error?.message || 'Google sign-in failed');
    }
  }, [response]);

  return {
    promptGoogle: () => promptAsync(),
    googleReady: !!request,
  };
}

async function exchangeWithBackend(idToken) {
  let res;
  try {
    res = await fetch(`${BASE_URL}/auth/google`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id_token: idToken }),
    });
  } catch {
    throw new Error(`Can't reach the server at ${BASE_URL}`);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(data?.detail || `Google sign-in failed (${res.status})`);
  }
  return data.access_token;
}
