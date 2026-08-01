import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from 'react';
import * as api from '../api/client';
import { saveToken, loadToken, clearToken } from '../api/tokenStore';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // One-time session restore on launch. Gate waits on this so an already
  // signed-in user never sees the auth screen flash.
  const [booting, setBooting] = useState(true);
  // Client-side only: tapped "Browse as guest". Server has no guest concept,
  // and checkout still requires a real token.
  const [guest, setGuest] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const token = await loadToken();
        if (!token) return;
        api.setToken(token);
        // Token may be expired (7-day TTL) or the account gone; /auth/me checks.
        const me = await api.fetchMe();
        if (!cancelled) setUser(me);
      } catch {
        api.setToken(null);
        await clearToken();
      } finally {
        if (!cancelled) setBooting(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Every sign-in path funnels through here: persist token, load the user.
  const establish = useCallback(async (accessToken) => {
    api.setToken(accessToken);
    await saveToken(accessToken);
    const me = await api.fetchMe();
    setUser(me);
    setGuest(false);
    return me;
  }, []);

  const signIn = useCallback(
    async ({ phone, password }) => {
      const { access_token } = await api.login({ phone, password });
      return establish(access_token);
    },
    [establish]
  );

  const signUp = useCallback(
    async ({ phone, password, name, email }) => {
      const { access_token } = await api.register({ phone, password, name, email });
      return establish(access_token);
    },
    [establish]
  );

  // Google already holds our JWT (from /auth/google), so skip credentials.
  const signInWithToken = useCallback(
    async (accessToken) => establish(accessToken),
    [establish]
  );

  const continueAsGuest = useCallback(() => setGuest(true), []);

  const signOut = useCallback(async () => {
    api.setToken(null);
    await clearToken();
    setUser(null);
    setGuest(false);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        booting,
        guest,
        signedIn: !!user,
        signIn,
        signUp,
        signInWithToken,
        signOut,
        continueAsGuest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
