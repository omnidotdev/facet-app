import { accountUrl } from "@omnidotdev/providers/react";

import type { HubLinkOptions } from "@omnidotdev/providers/react";

/**
 * The account hub's privacy settings page (`/settings/privacy`), where the
 * account-wide "Help improve Omni's AI" switch lives. Built on the canonical
 * hub URL, carrying the login hint so the hub opens as the same account.
 * Returns an empty string when no base is configured or it is not a valid URL,
 * so the caller simply omits the link
 */
export const accountPrivacyUrl = (
  accountBaseUrl: string | undefined,
  { loginHint }: HubLinkOptions = {},
): string => {
  const base = accountUrl(accountBaseUrl);
  if (!base) return "";

  try {
    const url = new URL(`${base}/settings/privacy`);
    if (loginHint) url.searchParams.set("login_hint", loginHint);
    return url.toString();
  } catch {
    return "";
  }
};
