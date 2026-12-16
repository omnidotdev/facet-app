import { describe, expect, test } from "bun:test";

import { SIGN_IN_PROMPT } from "./session";

describe("Omni sign-in", () => {
  test("opens the account picker instead of forcing the password screen", () => {
    expect(SIGN_IN_PROMPT).toBe("select_account");
  });
});
