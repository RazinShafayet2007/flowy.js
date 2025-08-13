#!/usr/bin/env node
console.log("🚀 Running Flowvibe.js CLI");

// Example: load your dist library
const path = require("path");
const fs = require("fs");

const libPath = path.join(__dirname, "../dist/flowvibe.min.js");
if (fs.existsSync(libPath)) {
  console.log("✅ Flowvibe.js loaded successfully!");
} else {
  console.error("❌ Could not find dist/flowvibe.min.js. Run `npm run build` first.");
}
