import { Authtara } from "authtara-sdk";

/**
 * Server-side Authtara SDK client
 *
 * Uses API key (app secret) to talk to DigitalSolution Platform:
 * - Authentication (verify session, exchange code)
 * - Billing (entitlements, subscriptions, invoices)
 * - Products & pricing
 */

const appId = process.env.NEXT_PUBLIC_DS_APP_ID || "";
const apiKey = process.env.DS_APP_SECRET || "";
const endpoint = process.env.NEXT_PUBLIC_DS_API_URL || process.env.DS_API_URL;

if (!appId || !apiKey || !endpoint) {
  // Keep it as warning so dev env still boots
  console.warn("[Authtara SDK] Missing configuration", {
    hasAppId: !!appId,
    hasApiKey: !!apiKey,
    endpoint,
  });
}

export const ds = new Authtara({
  appId,
  apiKey,
  endpoint,
});

