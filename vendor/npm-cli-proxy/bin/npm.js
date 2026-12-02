#!/usr/bin/env node
"use strict";

const { spawnSync } = require("node:child_process");
const { existsSync } = require("node:fs");
const { dirname, join } = require("node:path");

const candidates = [
  join(dirname(process.execPath), "node_modules", "npm", "bin", "npm-cli.js"),
  join(
    dirname(process.execPath),
    "..",
    "lib",
    "node_modules",
    "npm",
    "bin",
    "npm-cli.js",
  ),
];

const cli = candidates.find((path) => existsSync(path));
if (!cli) {
  console.error(
    "npm-cli-proxy: could not locate the npm CLI shipped with this Node.js installation",
  );
  process.exit(1);
}

const result = spawnSync(process.execPath, [cli, ...process.argv.slice(2)], {
  stdio: "inherit",
  env: process.env,
});
process.exit(result.status === null ? 1 : result.status);
