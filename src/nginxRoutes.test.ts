import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

// Regression guard: nginx answers unknown paths with a 404 and only serves the
// SPA with a 200 on the client routes it lists, so every file route in
// `src/routes` must be listed there or its deep links would report a 404
const nginx = readFileSync(join(import.meta.dir, "..", "nginx.conf"), "utf8");

const routePaths = readdirSync(join(import.meta.dir, "routes"))
  .filter((file) => /\.tsx$/.test(file) && !file.startsWith("__"))
  .map((file) => file.replace(/\.tsx$/, ""))
  .filter((name) => name !== "index")
  .map((name) => `/${name.replaceAll(".", "/")}`);

const clientRoutes = (() => {
  const match = nginx.match(/location ~ (\^\/\([^)]*\)\/\?\$)/);
  if (!match?.[1]) throw new Error("client route location not found");
  return new RegExp(match[1]);
})();

describe("nginx client routes", () => {
  test("lists every file route", () => {
    expect(routePaths.length).toBeGreaterThan(0);
    for (const path of routePaths) expect(path).toMatch(clientRoutes);
  });

  test("does not treat unknown paths as client routes", () => {
    expect("/no-such-page").not.toMatch(clientRoutes);
    expect("/studio/extra").not.toMatch(clientRoutes);
  });

  test("returns 404 for unknown paths", () => {
    expect(nginx).toContain("try_files $uri $uri/ =404;");
    expect(nginx).toMatch(/error_page 404 \/index\.html;/);
  });
});
