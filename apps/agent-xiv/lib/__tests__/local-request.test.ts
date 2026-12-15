import assert from "node:assert/strict";
import test from "node:test";

import { isTrustedLocalRequest } from "../local-request";

function trusted(headers: Record<string, string>, method = "POST") {
  return isTrustedLocalRequest({
    headers: new Headers({ host: "127.0.0.1:7414", ...headers }),
    method,
  });
}

void test("accepts the app's own page, its server and command-line clients", () => {
  assert.equal(trusted({ origin: "http://127.0.0.1:7414", "sec-fetch-site": "same-origin" }), true);
  assert.equal(trusted({ "sec-fetch-mode": "cors" }), true);
  assert.equal(trusted({}), true);
  assert.equal(trusted({ host: "localhost:7414", "sec-fetch-site": "none" }, "GET"), true);
  assert.equal(trusted({ host: "[::1]:7414" }), true);
  // Next.js forwards the page's origin to Eve, which listens on another port.
  assert.equal(trusted({ host: "127.0.0.1:7415", origin: "http://127.0.0.1:7414" }), true);
});

void test("rejects other sites and other local servers", () => {
  assert.equal(trusted({ "sec-fetch-site": "cross-site" }), false);
  assert.equal(trusted({ "sec-fetch-site": "cross-site" }, "GET"), false);
  assert.equal(trusted({ "sec-fetch-site": "same-site" }), false);
  assert.equal(trusted({ origin: "https://example.com" }), false);
  assert.equal(trusted({ origin: "http://127.0.0.1.example.com" }), false);
  assert.equal(trusted({ origin: "null" }), false);
});

void test("rejects hosts that only resolve to this machine", () => {
  assert.equal(trusted({ host: "example.com:7414" }), false);
  assert.equal(trusted({ host: "localhost.example.com" }), false);
  assert.equal(trusted({ host: "127.0.0.1.nip.io" }), false);
  assert.equal(
    trusted({ host: "example.com", "sec-fetch-site": "same-origin", origin: "http://example.com" }),
    false,
  );
});

void test("lets another site link to a page but not frame it", () => {
  const navigation = { "sec-fetch-mode": "navigate", "sec-fetch-site": "cross-site" };
  assert.equal(trusted({ ...navigation, "sec-fetch-dest": "document" }, "GET"), true);
  assert.equal(trusted({ ...navigation, "sec-fetch-dest": "document" }, "POST"), false);
  assert.equal(trusted({ ...navigation, "sec-fetch-dest": "iframe" }, "GET"), false);
});
