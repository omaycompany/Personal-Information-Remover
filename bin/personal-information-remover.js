#!/usr/bin/env node
"use strict";

const { maskSensitiveInfo } = require("../src/index.js");

function parseArgs(argv) {
  const args = { text: null, help: false, extended: true };
  for (let i = 0; i < argv.length; i += 1) {
    const item = argv[i];
    if (item === "-h" || item === "--help") {
      args.help = true;
      continue;
    }
    if (item === "-t" || item === "--text") {
      args.text = argv[i + 1] ?? "";
      i += 1;
      continue;
    }
    if (item === "--basic") {
      args.extended = false;
      continue;
    }
    if (item === "--extended") {
      args.extended = true;
    }
  }
  return args;
}

function printHelp() {
  process.stdout.write(
    [
      "Personal Information Remover",
      "",
      "Usage:",
      "  personal-information-remover --text \"my prompt with pii\"",
      "  echo \"my prompt with pii\" | personal-information-remover",
      "",
      "Options:",
      "  -t, --text   Raw text input (if omitted, reads stdin)",
      "  --basic      Disable extended regex database",
      "  --extended   Enable extended regex database (default)",
      "  -h, --help   Show help"
    ].join("\n") + "\n"
  );
}

async function readStdin() {
  if (process.stdin.isTTY) return "";
  let data = "";
  for await (const chunk of process.stdin) {
    data += chunk;
  }
  return data;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    printHelp();
    return;
  }

  const rawText = args.text !== null ? args.text : await readStdin();
  process.stdout.write(maskSensitiveInfo(rawText, { extended: args.extended }) + "\n");
}

main().catch((error) => {
  process.stderr.write(`Error: ${error.message}\n`);
  process.exitCode = 1;
});
