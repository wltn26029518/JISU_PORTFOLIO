"use strict";
const assert = require("node:assert/strict");
const { test } = require("node:test");
const { blocks, gaps } = require("./check-advisories.cjs");
const { scan } = require("./check-secrets.cjs");

// Built from parts, so this file does not trip the check itself.
const fake = "a1B2".repeat(10);

test("finds secrets", () => {
  for (const line of [
    "figd" + "_" + fake,
    "ghp" + "_" + fake,
    "sk" + "-ant-" + fake,
    "-----BEGIN " + "PRIVATE KEY-----",
    "postgres" + "://admin:hunter22@db.example.com/app",
    "ACCESS_TOK" + `EN=${fake}`,
    "AWS_SECRET_" + `ACCESS_KEY=${fake}`,
    "STRIPE_SECRET_" + `KEY: "${fake}"`,
    "C:" + "\\Users\\someone\\x",
  ])
    assert.equal(scan("a.ts", line).length > 0, true, line.slice(0, 8));
  assert.equal(scan("a.ts", "x = plainword", ["plainword"]).length, 1);
  const utf16 = Buffer.from("figd" + "_" + fake, "utf16le").toString("utf8");
  assert.equal(scan("a.txt", utf16).length, 1);
});

test("finds files that must stay local", () => {
  for (const file of [".env", "sites/britz/.env.local", ".component-contracts", "a/key.pem"])
    assert.equal(scan(file, "").length, 1, file);
  assert.equal(scan(".env.example", "").length, 0);
});

test("lets ordinary code pass", () => {
  for (const line of [
    'const token = "--color-background";',
    "https://www.figma.com/design/gl7cXrOHpbWYAdODislfsp/?node-id=2-17",
    "API_KEY: ${{ secrets.API_KEY }}",
    "http://localhost:3000/britz",
  ])
    assert.deepEqual(scan("a.ts", line), []);
});

test("does not pass a scan that skipped something", () => {
  const ok = { advisories: [], errors: [], lockfiles: [{}], packages: [{ name: "a", private: null }] };
  assert.deepEqual(gaps(ok), []);
  for (const bad of [
    { advisories: undefined },
    { errors: ["x"] },
    { lockfiles: [{ error: "x" }] },
    { packages: [] },
    { packages: [{ name: "a", private: "registry" }] },
  ])
    assert.equal(gaps({ ...ok, ...bad }).length, 1);
});

test("blocks high, critical and unknown advisories only", () => {
  assert.deepEqual(
    ["LOW", "MODERATE", "HIGH", "CRITICAL", null].map((severity) => blocks({ severity })),
    [false, false, true, true, true],
  );
});
