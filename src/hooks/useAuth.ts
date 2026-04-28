import { useState, useEffect, useCallback } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../config/FirebaseConfig';
import {
  loginWithEmail,
  logout as serviceLogout,
  sendPasswordReset,
  mapAuthError,
} from '../services/AuthService';
import { syncUserToFirestore } from '../services/userService';

interface AuthState {
  user: User | null;
  initializing: boolean;
  loading: boolean;
  error: string | null;
}

export interface UseAuthReturn extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  clearError: () => void;
}

export function useAuth(): UseAuthReturn {
  const [state, setState] = useState<AuthState>({
    user: null,
    initializing: true,
    loading: false,
    error: null,
  });

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    try {
      unsubscribe = onAuthStateChanged(
        auth,
        (user) => {
          if (user && user.email) {
            syncUserToFirestore(user.uid, user.email).catch(console.error);
          }
          
          setState((prev) => ({
            ...prev,
            user,
            initializing: false,
            loading: false,
          }));
        },
        () => {
          /* Firebase emits errors here when the project is unreachable.
             We treat it as "no session" so the login form is still usable. */
          setState((prev) => ({ ...prev, initializing: false, loading: false }));
        },
      );
    } catch {
      setState((prev) => ({ ...prev, initializing: false }));
    }

    return () => unsubscribe?.();
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<void> => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      await loginWithEmail(email, password);
      /* loading → false is handled by the onAuthStateChanged callback above */
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? '';
      setState((prev) => ({ ...prev, loading: false, error: mapAuthError(code) }));
    }
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      await serviceLogout();
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? '';
      setState((prev) => ({ ...prev, loading: false, error: mapAuthError(code) }));
    }
  }, []);

  const resetPassword = useCallback(async (email: string): Promise<void> => {
    setState((prev) => ({ ...prev, error: null }));
    try {
      await sendPasswordReset(email);
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? '';
      setState((prev) => ({ ...prev, error: mapAuthError(code) }));
    }
  }, []);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  return { ...state, login, logout, resetPassword, clearError };
}
