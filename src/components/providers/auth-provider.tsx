'use client';

import * as React from "react";
import { AuthTaraProvider } from "authtara-sdk/react";
import type { SessionData } from "@/lib/auth/session";

interface AuthContextValue {
  user: SessionData["user"] | null;
  tenant: SessionData["tenant"] | null;
  subscription: SessionData["subscription"] | null;
  isAuthenticated: boolean;
}

const AuthContext = React.createContext<AuthContextValue | undefined>(
  undefined,
);

interface AuthProviderProps {
  children: React.ReactNode;
  session?: Omit<SessionData, "token"> | null;
}

export function AuthProvider({ children, session }: AuthProviderProps) {
  const appId = process.env.NEXT_PUBLIC_DS_APP_ID || "";
  const apiUrl =
    process.env.NEXT_PUBLIC_DS_API_URL || "http://localhost:3003";

  const value: AuthContextValue = {
    user: session?.user || null,
    tenant: session?.tenant || null,
    subscription: session?.subscription || null,
    isAuthenticated: !!session,
  };

  return (
    <AuthTaraProvider appId={appId} apiUrl={apiUrl}>
      <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    </AuthTaraProvider>
  );
}

export function useAppAuth() {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAppAuth must be used within an AuthProvider");
  }
  return context;
}

