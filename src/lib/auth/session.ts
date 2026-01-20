import { cookies } from "next/headers";
import { ds } from "@/lib/ds-client";

const SESSION_COOKIE_NAME = "ds_token";
const SESSION_MAX_AGE = 7 * 24 * 60 * 60; // 7 days

export interface SessionData {
  token: string;
  user: {
    id: string;
    email: string;
    name: string | null;
    avatar?: string | null;
  };
  tenant: {
    id: string;
    name: string;
    subdomain: string;
    role: string;
  };
  subscription: {
    plan: string;
    status: string;
  };
  expiresAt: number;
}

export async function createSession(data: SessionData): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_MAX_AGE,
    path: "/",
  });

  cookieStore.set(
    "ds_session",
    JSON.stringify({
      user: data.user,
      tenant: data.tenant,
      subscription: data.subscription,
      expiresAt: data.expiresAt,
    }),
    {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: SESSION_MAX_AGE,
      path: "/",
    },
  );
}

export async function getSession(): Promise<SessionData | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const sessionDataStr = cookieStore.get("ds_session")?.value;

  if (!token || !sessionDataStr) return null;

  try {
    const sessionData = JSON.parse(sessionDataStr);

    if (sessionData.expiresAt && Date.now() > sessionData.expiresAt) {
      await destroySession();
      return null;
    }

    return {
      token,
      ...sessionData,
    };
  } catch {
    return null;
  }
}

export async function verifySession(
  token?: string,
): Promise<SessionData | null> {
  const cookieStore = await cookies();
  const sessionToken = token || cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (!sessionToken) return null;

  try {
    const result = await ds.auth.verifySession(sessionToken);

    if (!result.isValid) {
      await destroySession();
      return null;
    }

    return {
      token: sessionToken,
      user: result.user!,
      tenant: result.tenant!,
      subscription: result.subscription!,
      expiresAt: Date.now() + SESSION_MAX_AGE * 1000,
    };
  } catch {
    await destroySession();
    return null;
  }
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 0,
    expires: new Date(0),
    path: "/",
  });

  cookieStore.set("ds_session", "", {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 0,
    expires: new Date(0),
    path: "/",
  });
}

export async function getClientSession(): Promise<
  Omit<SessionData, "token"> | null
> {
  const cookieStore = await cookies();
  const sessionDataStr = cookieStore.get("ds_session")?.value;
  if (!sessionDataStr) return null;

  try {
    return JSON.parse(sessionDataStr);
  } catch {
    return null;
  }
}

