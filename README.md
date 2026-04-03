# Personal Information Remover

A lightweight script that stops you from accidentally sending private customer data to AI models. 

It scans raw text and automatically masks:
- Email addresses
- Phone numbers
- Credit card numbers
- 30+ additional sensitive patterns (SSN, IBAN, API keys, tokens, credentials, IDs, and more)

## Why use this?
If you are building with OpenAI, Anthropic, or other LLMs, you need to ensure sensitive data doesn't leave your servers. This tool acts as a simple safety filter between your users and external AI APIs.

## How to use
Install:

```bash
npm install personal-information-remover
```

Use in code:

```js
const { maskSensitiveInfo } = require("personal-information-remover");

const input = "Email: john@email.com, Phone: +1 415-555-2671, Card: 4111 1111 1111 1111";
const output = maskSensitiveInfo(input);
console.log(output);
// Email: [EMAIL REMOVED], Phone: [PHONE REMOVED], Card: [CARD REMOVED]
```

Disable extended regex database:

```js
maskSensitiveInfo("SSN 123-45-6789", { extended: false });
```

Use via CLI:

```bash
npx personal-information-remover --text "Contact john@email.com at +1 415-555-2671"
```

or

```bash
echo "Card 4242 4242 4242 4242" | npx personal-information-remover
```

Disable extended regex database in CLI:

```bash
npx personal-information-remover --basic --text "SSN 123-45-6789"
```

## Publish to npm
1. Update version in `package.json`.
2. Login: `npm login`
3. Publish: `npm publish --access public`

---

**Need Enterprise AI Security?**
This is a basic masking tool. For advanced role-based access control, audit logging, and full enterprise AI compliance, visit [Remova](https://remova.org).

Built with support from [GoExpandia](https://www.goexpandia.com) for growth and product scale.
