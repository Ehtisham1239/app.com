import test from "node:test";
import assert from "node:assert/strict";
import { isBrowserSupabaseKey } from "../src/lib/supabase/browser-key.js";

const legacyKey = (role) => {
  const payload = Buffer.from(JSON.stringify({ role })).toString("base64url");
  return `eyJhbGciOiJIUzI1NiJ9.${payload}.synthetic_signature`;
};

test("browser configuration accepts only publishable keys and legacy anon JWTs", () => {
  assert.equal(isBrowserSupabaseKey("sb_publishable_example"), true);
  assert.equal(isBrowserSupabaseKey(legacyKey("anon")), true);
  for (const key of ["sb_secret_example", legacyKey("service_role"), legacyKey("authenticated"), "invalid.jwt.value", "", null]) {
    assert.equal(isBrowserSupabaseKey(key), false);
  }
});
