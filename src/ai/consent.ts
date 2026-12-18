/**
 * Client for the Facet AI gateway's `/consent` route: set the signed-in user's
 * "Help improve Omni's AI" switch, whether they share their prompts and AI
 * results from Omni products to help train Omni's own AI models. The switch is
 * an Omni account setting that applies to every Omni product (it also lives on
 * the account hub's privacy settings); the account menu's toggle is a shortcut
 * to it, and Facet stores nothing itself.
 *
 * Unlike the other AI clients this one is always authenticated and never takes a
 * BYOK key: the switch belongs to the signed-in account, so the managed bearer
 * token is the only credential. A non-success throws, so the caller can revert
 * an optimistic toggle
 */

import { createGatewayClient } from "@omnidotdev/providers/ai-client";

export interface SetConsentOptions {
  /** Resolve the managed-path bearer token, or null when signed out. */
  getAccessToken?: () => Promise<string | null>;
}

const defaultGetAccessToken = async (): Promise<string | null> => {
  const { getAccessToken } = await import("@/lib/auth/session");
  return getAccessToken();
};

/**
 * Set the account's AI-training switch. Resolves to the state the gateway
 * recorded (so the UI can reconcile), or throws on any non-success, including
 * when the setting cannot be saved right now
 */
export async function setAiTrainingConsent(
  consent: boolean,
  opts: SetConsentOptions = {},
): Promise<boolean> {
  const client = createGatewayClient({
    baseUrl: import.meta.env.VITE_FACET_API_URL,
    getAccessToken: opts.getAccessToken ?? defaultGetAccessToken,
  });

  const result = await client.post<{ consent: boolean }>("consent", {
    consent,
  });
  return result.consent;
}
