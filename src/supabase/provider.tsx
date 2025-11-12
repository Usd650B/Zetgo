'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  AuthChangeEvent,
  AuthError,
  Session,
  SupabaseClient,
  User,
} from '@supabase/supabase-js';

import { getSupabaseClient } from './client';

type SupabaseContextState = {
  client: SupabaseClient;
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  error: AuthError | null;
};

const SupabaseContext = createContext<SupabaseContextState | null>(null);

export function SupabaseProvider({ children }: { children: ReactNode }) {
  const client = useMemo(() => getSupabaseClient(), []);

  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<AuthError | null>(null);

  useEffect(() => {
    let active = true;

    const init = async () => {
      const { data, error } = await client.auth.getSession();
      if (!active) {
        return;
      }

      setSession(data.session ?? null);
      setUser(data.session?.user ?? null);
      setError(error ?? null);
      setIsLoading(false);
    };

    init();

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((_event: AuthChangeEvent, newSession: Session | null) => {
      if (!active) {
        return;
      }

      setSession(newSession);
      setUser(newSession?.user ?? null);
      setIsLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [client]);

  const value = useMemo(
    () => ({
      client,
      session,
      user,
      isLoading,
      error,
    }),
    [client, session, user, isLoading, error],
  );

  return <SupabaseContext.Provider value={value}>{children}</SupabaseContext.Provider>;
}

function useSupabaseContext() {
  const context = useContext(SupabaseContext);

  if (!context) {
    throw new Error('Supabase hooks must be used within a SupabaseProvider.');
  }

  return context;
}

export function useSupabaseClient(): SupabaseClient {
  return useSupabaseContext().client;
}

export function useSupabase() {
  return useSupabaseContext();
}

export function useSession() {
  const { session, isLoading, error } = useSupabaseContext();

  return {
    session,
    isLoading,
    error,
  };
}

export function useUser() {
  const { user, isLoading, error } = useSupabaseContext();

  return {
    user,
    isUserLoading: isLoading,
    userError: error,
  };
}
