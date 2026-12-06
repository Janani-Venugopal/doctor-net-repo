#!/usr/bin/env node
/**
 * Zero-dependency static site validator for DoctorNet India.
 * Runs locally or in GitHub Actions before deploying to GitHub Pages.
 */

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const errors = [];

const REQUIRED_PAGES = [
  "index.html",
  "about.html",
  "work.html",
  "impact.html",
  "appeals.html",
  "contact.html",
  "update.html",
  "404.html"
];

function fail(msg) {
  errors.push(msg);
}

function fileExists(relPath) {
  const clean = relPath.split(/[?#]/)[0];
  if (!clean) return true;
  const full = path.resolve(ROOT, clean);
  return fs.existsSync(full) && fs.statSync(full).isFile();
}

function isLocalRef(ref) {
  return (
    ref &&
    !ref.startsWith("http://") &&
    !ref.startsWith("https://") &&
    !ref.startsWith("mailto:") &&
    !ref.startsWith("tel:") &&
    !ref.startsWith("#") &&
    !ref.startsWith("data:")
  );
}

// 1. Validate required HTML pages and internal links / assets
for (const page of REQUIRED_PAGES) {
  if (!fileExists(page)) {
    fail(`Missing required HTML page: ${page}`);
    continue;
  }

  const html = fs.readFileSync(path.join(ROOT, page), "utf8");

  if (!/<title>.+<\/title>/i.test(html)) {
    fail(`${page}: missing <title> tag`);
  }

  const attrPattern = /\b(?:href|src)="([^"]+)"/gi;
  let match;
  while ((match = attrPattern.exec(html)) !== null) {
    const ref = match[1].trim();
    if (!isLocalRef(ref)) continue;
    if (ref.startsWith("/")) {
      fail(`${page}: root-relative path "${ref}" breaks GitHub Pages subpath hosting; use a relative path`);
      continue;
    }
    if (!fileExists(ref)) {
      fail(`${page}: broken local reference "${ref}"`);
    }
  }
}

// 2. Validate CSS modules (@import targets + balanced braces)
const cssDir = path.join(ROOT, "css");
if (!fs.existsSync(cssDir)) {
  fail("Missing css/ directory");
} else {
  const cssFiles = fs.readdirSync(cssDir).filter((f) => f.endsWith(".css"));
  if (!cssFiles.includes("main.css")) {
    fail("Missing css/main.css entrypoint");
  }

  for (const file of cssFiles) {
    const full = path.join(cssDir, file);
    const css = fs.readFileSync(full, "utf8");

    // Check @import targets
    const importRegex = /@import\s+url\(["']?([^"')]+)["']?\)/gi;
    let m;
    while ((m = importRegex.exec(css)) !== null) {
      const target = path.resolve(cssDir, m[1]);
      if (!fs.existsSync(target)) {
        fail(`css/${file}: broken @import "${m[1]}"`);
      }
    }

    // Strip comments and check brace balance
    const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
    const opens = (stripped.match(/\{/g) || []).length;
    const closes = (stripped.match(/\}/g) || []).length;
    if (opens !== closes) {
      fail(`css/${file}: unbalanced braces (${opens} "{" vs ${closes} "}")`);
    }
  }
}

// 3. Validate JS syntax and image paths inside js/data.js
const jsDir = path.join(ROOT, "js");
if (!fs.existsSync(jsDir)) {
  fail("Missing js/ directory");
} else {
  const jsFiles = fs.readdirSync(jsDir).filter((f) => f.endsWith(".js"));
  for (const file of jsFiles) {
    const full = path.join(jsDir, file);
    try {
      execFileSync(process.execPath, ["--check", full], { stdio: "pipe" });
    } catch (err) {
      fail(`js/${file}: JavaScript syntax error — ${err.stderr?.toString().trim() || err.message}`);
    }
  }

  const dataPath = path.join(jsDir, "data.js");
  if (fs.existsSync(dataPath)) {
    const dataSrc = fs.readFileSync(dataPath, "utf8");
    const imgPattern = /image:\s*"([^"]+)"/g;
    let m;
    while ((m = imgPattern.exec(dataSrc)) !== null) {
      if (!fileExists(m[1])) {
        fail(`js/data.js: missing image asset "${m[1]}"`);
      }
    }
  }
}

// 4. Validate AppSheet CSV templates exist and are non-empty
const csvDir = path.join(ROOT, "data", "appsheet-template");
const expectedCsvs = [
  "Stats.csv",
  "Appeals.csv",
  "Newsletters.csv",
  "FieldVisits.csv",
  "Press.csv",
  "Volunteers.csv"
];
for (const csv of expectedCsvs) {
  const full = path.join(csvDir, csv);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    fail(`Missing or empty AppSheet template: data/appsheet-template/${csv}`);
  }
}

// 5. Verify .nojekyll exists for clean GitHub Pages serving
if (!fileExists(".nojekyll")) {
  fail("Missing .nojekyll file in repository root");
}

if (errors.length) {
  console.error("Site validation FAILED:");
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`Site validation PASSED (${REQUIRED_PAGES.length} HTML pages, CSS modules, JS modules, assets & CSV templates verified).`);
