# Personal Information Remover

A lightweight script that stops you from accidentally sending private customer data to AI models.

Lightweight Python tool that scans text and masks:
- Email addresses
- Phone numbers
- Credit card numbers (validated with Luhn checksum)

## Quick Start

Requirements: Python 3.9+

Run with direct text:

```bash
python3 pir.py --text "Email: john@email.com, Phone: +1 415-555-2671, Card: 4111 1111 1111 1111"
```

Run with stdin:

```bash
echo "Contact me at jane@site.org or 555-444-3322" | python3 pir.py
```

## Output Example

Input:

```text
Email: john@email.com, Phone: +1 415-555-2671, Card: 4111 1111 1111 1111
```

Output:

```text
Email: [EMAIL REMOVED], Phone: [PHONE REMOVED], Card: [CARD REMOVED]
```

## Run Tests

```bash
python3 -m unittest -v
```
