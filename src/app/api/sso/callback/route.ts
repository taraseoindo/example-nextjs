import { NextRequest } from "next/server";
import { redirect } from "next/navigation";
import { ds } from "@/lib/ds-client";
import { createSession } from "@/lib/auth/session";

interface OAuthState {
  redirectPath?: string;
  timestamp: number;
}

function decodeState(stateStr: string): OAuthState | null {
  try {
    const json = Buffer.from(stateStr, "base64url").toString("utf8");
    return JSON.parse(json) as OAuthState;
  } catch {
    return null;
  }
}

function validateStateTimestamp(state: OAuthState): boolean {
  const maxAgeMs = 5 * 60 * 1000;
  return Date.now() - state.timestamp < maxAgeMs;
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const stateStr = searchParams.get("state");
  const error = searchParams.get("error");

  if (error) {
    const errorDescription =
      searchParams.get("error_description") || "Authentication failed";
    redirect(`/login?error=${encodeURIComponent(errorDescription)}`);
  }

  if (!code) {
    redirect("/login?error=missing_code");
  }

  let redirectPath = "/dashboard";

  if (stateStr) {
    const state = decodeState(stateStr);

    if (!state || !validateStateTimestamp(state)) {
      redirect("/login?error=invalid_state");
    }

    redirectPath = state.redirectPath || "/dashboard";
  }

  try {
    const result = await ds.auth.exchangeCode(
      code!,
      `${request.nextUrl.origin}/api/sso/callback`,
    );

    await createSession({
      token: result.access_token,
      user: result.user,
      tenant: result.tenant,
      subscription: result.subscription,
      expiresAt: Date.now() + result.expires_in * 1000,
    });

    redirect(redirectPath);
  } catch (err) {
    let errorMessage = "auth_failed";

    if (
      (err as Error)?.message?.includes("Invalid") ||
      (err as Error)?.message?.includes("expired")
    ) {
      errorMessage = "invalid_code";
    }

    redirect(`/login?error=${errorMessage}`);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, state: stateStr } = body as {
      code?: string;
      state?: string;
    };

    if (!code) {
      return Response.json(
        { success: false, message: "Missing authorization code" },
        { status: 400 },
      );
    }

    const result = await ds.auth.exchangeCode(
      code,
      `${request.nextUrl.origin}/api/sso/callback`,
    );

    await createSession({
      token: result.access_token,
      user: result.user,
      tenant: result.tenant,
      subscription: result.subscription,
      expiresAt: Date.now() + result.expires_in * 1000,
    });

    let redirectPath = "/dashboard";
    if (stateStr) {
      const state = decodeState(stateStr);
      if (state && validateStateTimestamp(state)) {
        redirectPath = state.redirectPath || "/dashboard";
      }
    }

    return Response.json({
      success: true,
      redirectPath,
      user: result.user,
      tenant: result.tenant,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Authentication failed",
      },
      { status: 500 },
    );
  }
}

