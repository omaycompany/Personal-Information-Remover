"use strict";

const EXTENDED_PATTERNS = Object.freeze([
  { name: "us_ssn", regex: /\b\d{3}-\d{2}-\d{4}\b/g, placeholder: "[SSN REMOVED]" },
  { name: "us_ein", regex: /\b\d{2}-\d{7}\b/g, placeholder: "[EIN REMOVED]" },
  { name: "ipv4", regex: /\b(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)\b/g, placeholder: "[IP REMOVED]" },
  { name: "ipv6", regex: /\b(?:[0-9a-fA-F]{1,4}:){2,7}[0-9a-fA-F]{1,4}\b/g, placeholder: "[IP REMOVED]" },
  { name: "mac_address", regex: /\b(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}\b/g, placeholder: "[DEVICE ID REMOVED]" },
  { name: "iban", regex: /\b[A-Z]{2}\d{2}[A-Z0-9]{10,30}\b/g, placeholder: "[IBAN REMOVED]" },
  { name: "swift_bic", regex: /\b[A-Z]{6}[A-Z0-9]{2}(?:[A-Z0-9]{3})?\b/g, placeholder: "[BANK CODE REMOVED]" },
  { name: "routing_number", regex: /\b\d{9}\b/g, placeholder: "[ROUTING NUMBER REMOVED]" },
  {
    name: "bank_account_context",
    regex: /\b(?:account(?:\s*number)?|acc(?:ount)?)\s*[:#-]?\s*[A-Z0-9-]{6,34}\b/gi,
    placeholder: "[BANK ACCOUNT REMOVED]"
  },
  {
    name: "passport_context",
    regex: /\b(?:passport(?:\s*number)?|pp\s*no)\s*[:#-]?\s*[A-Z0-9]{6,12}\b/gi,
    placeholder: "[PASSPORT REMOVED]"
  },
  {
    name: "drivers_license_context",
    regex: /\b(?:driver'?s?\s*license|driving\s*licen[cs]e|dl)\s*[:#-]?\s*[A-Z0-9-]{5,20}\b/gi,
    placeholder: "[DRIVER LICENSE REMOVED]"
  },
  {
    name: "national_id_context",
    regex: /\b(?:national\s*id|identity\s*number|id\s*no)\s*[:#-]?\s*[A-Z0-9-]{6,20}\b/gi,
    placeholder: "[NATIONAL ID REMOVED]"
  },
  {
    name: "dob_context",
    regex: /\b(?:dob|date\s*of\s*birth|birth\s*date)\s*[:#-]?\s*(?:\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}|\d{4}[\/.-]\d{1,2}[\/.-]\d{1,2})\b/gi,
    placeholder: "[DOB REMOVED]"
  },
  {
    name: "full_address_context",
    regex: /\b(?:address|billing\s*address|shipping\s*address)\s*[:#-]?\s*[^,\n]{6,120}/gi,
    placeholder: "[ADDRESS REMOVED]"
  },
  {
    name: "zip_postal_context",
    regex: /\b(?:zip|zipcode|postal\s*code)\s*[:#-]?\s*[A-Z0-9 -]{3,12}\b/gi,
    placeholder: "[POSTAL CODE REMOVED]"
  },
  { name: "jwt", regex: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9._-]{10,}\.[A-Za-z0-9._-]{10,}\b/g, placeholder: "[JWT REMOVED]" },
  { name: "openai_key", regex: /\bsk-[A-Za-z0-9_-]{20,}\b/g, placeholder: "[API KEY REMOVED]" },
  { name: "aws_access_key", regex: /\b(?:AKIA|ASIA|A3T|AGPA|AIDA|ANPA|ANVA|AROA|AIPA)[A-Z0-9]{16}\b/g, placeholder: "[API KEY REMOVED]" },
  { name: "github_token", regex: /\bgh[pousr]_[A-Za-z0-9]{20,255}\b/g, placeholder: "[API KEY REMOVED]" },
  { name: "github_pat", regex: /\bgithub_pat_[A-Za-z0-9_]{20,255}\b/g, placeholder: "[API KEY REMOVED]" },
  { name: "stripe_live", regex: /\b(?:sk|pk)_live_[A-Za-z0-9]{16,}\b/g, placeholder: "[API KEY REMOVED]" },
  { name: "google_api_key", regex: /\bAIza[0-9A-Za-z-_]{35}\b/g, placeholder: "[API KEY REMOVED]" },
  { name: "slack_token", regex: /\bxox(?:a|b|p|o|r|s)-[A-Za-z0-9-]{10,}\b/g, placeholder: "[API KEY REMOVED]" },
  { name: "discord_token", regex: /\b(?:mfa\.)?[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{6,}\.[A-Za-z0-9_-]{20,}\b/g, placeholder: "[API KEY REMOVED]" },
  {
    name: "private_key_block",
    regex: /-----BEGIN(?: [A-Z]+)? PRIVATE KEY-----[\s\S]*?-----END(?: [A-Z]+)? PRIVATE KEY-----/g,
    placeholder: "[PRIVATE KEY REMOVED]"
  },
  {
    name: "connection_string",
    regex: /\b(?:mongodb(?:\+srv)?:\/\/|postgres(?:ql)?:\/\/|mysql:\/\/|redis:\/\/)[^\s'"]+/gi,
    placeholder: "[CONNECTION STRING REMOVED]"
  },
  {
    name: "url_basic_auth",
    regex: /\b[a-z][a-z0-9+.-]*:\/\/[^/\s:@]+:[^@\s/]+@[^/\s]+\b/gi,
    placeholder: "[CREDENTIAL URL REMOVED]"
  },
  {
    name: "bearer_token",
    regex: /\b(?:bearer|token)\s+[A-Za-z0-9._-]{16,}\b/gi,
    placeholder: "[TOKEN REMOVED]"
  },
  {
    name: "authorization_header",
    regex: /\bauthorization\s*:\s*(?:basic|bearer)\s+[A-Za-z0-9+/=._-]{12,}\b/gi,
    placeholder: "[AUTH HEADER REMOVED]"
  },
  {
    name: "password_assignment",
    regex: /\b(?:password|passwd|pwd)\s*[:=]\s*["']?[^"'\s]{6,}["']?/gi,
    placeholder: "[PASSWORD REMOVED]"
  }
]);

module.exports = {
  EXTENDED_PATTERNS
};
