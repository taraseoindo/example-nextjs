import { NextRequest } from "next/server";
import { ds } from "@/lib/ds-client";

/**
 * Proxy route for fetching pricing/plans
 * This avoids CORS issues by forwarding requests from server-side
 */
export async function GET(request: NextRequest) {
    try {
        const pricing = await ds.pricing.getAppPricing();

        return Response.json(pricing || { plans: [] }, {
            headers: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Methods": "GET, OPTIONS",
                "Access-Control-Allow-Headers": "Content-Type",
            },
        });
    } catch (error) {
        console.error("[API] Failed to fetch pricing:", error);
        return Response.json(
            {
                error: error instanceof Error ? error.message : "Failed to fetch pricing",
                plans: [],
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
