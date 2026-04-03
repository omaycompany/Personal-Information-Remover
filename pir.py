#!/usr/bin/env python3
"""Personal Information Remover - lightweight CLI tool."""

from __future__ import annotations

import argparse
import re
import sys

EMAIL_PLACEHOLDER = "[EMAIL REMOVED]"
PHONE_PLACEHOLDER = "[PHONE REMOVED]"
CARD_PLACEHOLDER = "[CARD REMOVED]"


EMAIL_RE = re.compile(
    r"\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b"
)

# Supports common formats:
# +1 555 123 4567
# (555) 123-4567
# 555-123-4567
# 5551234567
PHONE_RE = re.compile(
    r"""
    (?<!\w)
    (?:\+?\d{1,3}[\s.-]?)?
    (?:\(\d{2,4}\)[\s.-]?|\d{2,4}[\s.-]?)
    \d{2,4}[\s.-]?\d{2,4}(?:[\s.-]?\d{1,4})?
    (?!\w)
    """,
    re.VERBOSE,
)

# Candidate card numbers with optional spaces or dashes.
CARD_CANDIDATE_RE = re.compile(r"(?<!\d)(?:\d[ -]?){13,19}(?!\d)")


def _luhn_valid(card_digits: str) -> bool:
    """Return True if card digits pass Luhn checksum."""
    total = 0
    reverse = card_digits[::-1]
    for idx, char in enumerate(reverse):
        num = int(char)
        if idx % 2 == 1:
            num *= 2
            if num > 9:
                num -= 9
        total += num
    return total % 10 == 0


def mask_sensitive_info(text: str) -> str:
    """Mask emails, phone numbers, and credit card numbers."""
    cleaned = EMAIL_RE.sub(EMAIL_PLACEHOLDER, text)

    def _replace_card(match: re.Match[str]) -> str:
        candidate = match.group(0)
        digits = re.sub(r"\D", "", candidate)
        # Typical payment cards are 13-19 digits and should pass Luhn.
        if 13 <= len(digits) <= 19 and _luhn_valid(digits):
            return CARD_PLACEHOLDER
        return candidate

    cleaned = CARD_CANDIDATE_RE.sub(_replace_card, cleaned)

    def _replace_phone(match: re.Match[str]) -> str:
        candidate = match.group(0)
        digits = re.sub(r"\D", "", candidate)
        # Ignore very short numbers and card-like long sequences.
        if 7 <= len(digits) <= 15:
            return PHONE_PLACEHOLDER
        return candidate

    cleaned = PHONE_RE.sub(_replace_phone, cleaned)
    return cleaned


def parse_args(argv: list[str]) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Mask personal information in text for safer AI prompts."
    )
    parser.add_argument(
        "-t",
        "--text",
        help="Raw text/prompt to clean. If omitted, reads from stdin.",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv or [])
    raw_text = args.text if args.text is not None else sys.stdin.read()
    print(mask_sensitive_info(raw_text))
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
