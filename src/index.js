"use strict";

const { EXTENDED_PATTERNS } = require("./patterns.js");

const DEFAULT_PLACEHOLDERS = Object.freeze({
  email: "[EMAIL REMOVED]",
  phone: "[PHONE REMOVED]",
  card: "[CARD REMOVED]",
  generic: "[SENSITIVE REMOVED]"
});
const DEFAULT_OPTIONS = Object.freeze({ extended: true });

const EMAIL_RE = /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g;
const CARD_CANDIDATE_RE = /(?<!\d)(?:\d[ -]?){13,19}(?!\d)/g;
const PHONE_RE =
  /(?<!\w)(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)[\s.-]?|\d{2,4}[\s.-]?)\d{2,4}[\s.-]?\d{2,4}(?:[\s.-]?\d{1,4})?(?!\w)/g;

function luhnValid(cardDigits) {
  let total = 0;
  const reverse = cardDigits.split("").reverse();
  for (let i = 0; i < reverse.length; i += 1) {
    let num = Number(reverse[i]);
    if (i % 2 === 1) {
      num *= 2;
      if (num > 9) num -= 9;
    }
    total += num;
  }
  return total % 10 === 0;
}

function stripNonDigits(value) {
  return value.replace(/\D/g, "");
}

function replaceCards(text, placeholder) {
  return text.replace(CARD_CANDIDATE_RE, (candidate) => {
    const digits = stripNonDigits(candidate);
    if (digits.length >= 13 && digits.length <= 19 && luhnValid(digits)) {
      return placeholder;
    }
    return candidate;
  });
}

function replacePhones(text, placeholder) {
  return text.replace(PHONE_RE, (candidate) => {
    if (/^\d{3}-\d{2}-\d{4}$/.test(candidate.trim())) {
      return candidate;
    }
    const digits = stripNonDigits(candidate);
    if (digits.length >= 7 && digits.length <= 15) {
      return placeholder;
    }
    return candidate;
  });
}

function replaceExtendedPatterns(text, placeholders) {
  let cleaned = text;
  for (const pattern of EXTENDED_PATTERNS) {
    const regex = new RegExp(pattern.regex.source, pattern.regex.flags);
    const replacement = pattern.placeholder || placeholders.generic;
    cleaned = cleaned.replace(regex, replacement);
  }
  return cleaned;
}

function maskSensitiveInfo(text, options = {}) {
  const merged = { ...DEFAULT_OPTIONS, ...options };
  const placeholders = { ...DEFAULT_PLACEHOLDERS, ...merged.placeholders, ...options };
  let cleaned = String(text);
  cleaned = cleaned.replace(EMAIL_RE, placeholders.email);
  cleaned = replaceCards(cleaned, placeholders.card);
  cleaned = replacePhones(cleaned, placeholders.phone);
  if (merged.extended) {
    cleaned = replaceExtendedPatterns(cleaned, placeholders);
  }
  return cleaned;
}

module.exports = {
  DEFAULT_PLACEHOLDERS,
  DEFAULT_OPTIONS,
  EXTENDED_PATTERNS,
  maskSensitiveInfo
};
