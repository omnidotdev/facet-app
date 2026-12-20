import { describe, expect, test } from "bun:test";

import { accountPrivacyUrl } from "./accountPrivacyUrl";

describe("accountPrivacyUrl", () => {
  test("points at the hub's privacy settings", () => {
    expect(accountPrivacyUrl("https://account.omni.dev")).toBe(
      "https://account.omni.dev/settings/privacy",
    );
  });

  test("ignores trailing slashes on the base", () => {
    expect(accountPrivacyUrl("https://account.omni.dev//")).toBe(
      "https://account.omni.dev/settings/privacy",
    );
  });

  test("carries the login hint so the hub opens as the same account", () => {
    expect(
      accountPrivacyUrl("https://account.omni.dev", { loginHint: "user 1" }),
    ).toBe("https://account.omni.dev/settings/privacy?login_hint=user+1");
  });

  test("empty when no base is configured or it is not a URL", () => {
    expect(accountPrivacyUrl(undefined)).toBe("");
    expect(accountPrivacyUrl("")).toBe("");
    expect(accountPrivacyUrl("not a url")).toBe("");
  });
});
