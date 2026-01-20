import { NextRequest } from "next/server";
import { getSession } from "@/lib/auth/session";
import { ds } from "@/lib/ds-client";

/**
 * Proxy route for fetching subscriptions
 * This avoids CORS issues by forwarding requests from server-side
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const tenantId = searchParams.get("tenantId") || session.tenant.id;

    const subscriptions = await ds.billing.listSubscriptions(tenantId);

    return Response.json(subscriptions, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    });
  } catch (error) {
    console.error("[API] Failed to fetch subscriptions:", error);
    return Response.json(
      {
        error: error instanceof Error ? error.message : "Failed to fetch subscriptions",
      },
      {
        status: 500,
        headers: {
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }
}

export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
