"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const path = require("node:path");
const { maskSensitiveInfo } = require("../src/index.js");

test("masks email addresses", () => {
  const input = "Contact john.doe@example.com today.";
  const output = maskSensitiveInfo(input);
  assert.equal(output, "Contact [EMAIL REMOVED] today.");
});

test("masks phone numbers", () => {
  const input = "Call +1 (415) 555-2671 now.";
  const output = maskSensitiveInfo(input);
  assert.equal(output, "Call [PHONE REMOVED] now.");
});

test("masks valid card numbers and keeps non-card long numbers", () => {
  const validCard = maskSensitiveInfo("Card: 4242 4242 4242 4242");
  const invalidCard = maskSensitiveInfo("Ref: 1234 5678 9012 3456");

  assert.equal(validCard, "Card: [CARD REMOVED]");
  assert.equal(invalidCard, "Ref: 1234 5678 9012 3456");
});

test("cli works with --text", () => {
  const cliPath = path.resolve(__dirname, "../bin/personal-information-remover.js");
  const output = execFileSync(
    "node",
    [cliPath, "--text", "Email: jane@site.org Phone: 555-444-3322"],
    { encoding: "utf8" }
  );

  assert.equal(output.trim(), "Email: [EMAIL REMOVED] Phone: [PHONE REMOVED]");
});

test("masks extended identifiers like SSN and IBAN", () => {
  const input = "SSN 123-45-6789 and IBAN DE89370400440532013000";
  const output = maskSensitiveInfo(input);
  assert.equal(output, "SSN [SSN REMOVED] and IBAN [IBAN REMOVED]");
});

test("masks common token formats", () => {
  const input =
    "Use key sk-1234567890abcdefghijklmnop and ghp_abcdefghijklmnopqrstuvwxyz123456";
  const output = maskSensitiveInfo(input);
  assert.equal(output, "Use key [API KEY REMOVED] and [API KEY REMOVED]");
});

test("masks jwt and private key blocks", () => {
  const input =
    "JWT eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.c2lnbmF0dXJlVG9rZW5WYWx1ZQ and -----BEGIN PRIVATE KEY-----\nabc123\n-----END PRIVATE KEY-----";
  const output = maskSensitiveInfo(input);
  assert.equal(output, "JWT [JWT REMOVED] and [PRIVATE KEY REMOVED]");
});

test("can disable extended pattern db", () => {
  const input = "SSN 123-45-6789";
  const output = maskSensitiveInfo(input, { extended: false });
  assert.equal(output, input);
});
