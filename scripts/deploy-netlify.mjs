#!/usr/bin/env node
/**
 * Deploy the static export in `out/` to Netlify via the zip-deploy API.
 *
 * Usage:
 *   npm run build
 *   NETLIFY_AUTH_TOKEN=... NETLIFY_SITE_ID=... node scripts/deploy-netlify.mjs
 *
 * Used by .github/workflows/deploy.yml on every push to main, and available
 * locally for manual hot-fixes without waiting for CI. Zero dependencies —
 * relies on the `zip` binary (present on macOS, Linux and GitHub runners).
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const API = "https://api.netlify.com/api/v1";
const token = process.env.NETLIFY_AUTH_TOKEN;
const siteId = process.env.NETLIFY_SITE_ID;

if (!token) {
  console.error("Missing NETLIFY_AUTH_TOKEN");
  process.exit(1);
}
if (!siteId) {
  console.error("Missing NETLIFY_SITE_ID");
  process.exit(1);
}

const outDir = path.resolve(process.cwd(), "out");
if (!existsSync(path.join(outDir, "index.html"))) {
  console.error(`No static export found at ${outDir}. Run "npm run build" first.`);
  process.exit(1);
}

const workDir = mkdtempSync(path.join(tmpdir(), "portfolio-deploy-"));
const zipPath = path.join(workDir, "site.zip");

async function main() {
  execFileSync("zip", ["-qry", zipPath, "."], { cwd: outDir, stdio: "inherit" });
  const size = statSync(zipPath).size;
  console.log(`Uploading ${(size / 1024 / 1024).toFixed(2)} MB static export to Netlify…`);

  const created = await fetch(`${API}/sites/${siteId}/deploys`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/zip",
      "User-Agent": "anirban-portfolio-deploy",
    },
    body: readFileSync(zipPath),
  });

  if (!created.ok) {
    console.error(`Netlify deploy failed (${created.status}): ${await created.text()}`);
    process.exit(1);
  }

  const deploy = await created.json();
  console.log(`Deploy ${deploy.id} uploaded — waiting for Netlify to publish…`);

  for (let attempt = 0; attempt < 90; attempt += 1) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const res = await fetch(`${API}/deploys/${deploy.id}`, {
      headers: { Authorization: `Bearer ${token}`, "User-Agent": "anirban-portfolio-deploy" },
    });
    if (!res.ok) continue;
    const current = await res.json();
    if (current.state === "ready" || current.state === "current") {
      console.log(`Published: ${current.ssl_url ?? current.deploy_ssl_url}`);
      return;
    }
    if (current.state === "error") {
      console.error(`Netlify deploy errored: ${current.error_message ?? "unknown error"}`);
      process.exit(1);
    }
  }

  console.error("Timed out waiting for Netlify to publish the deploy.");
  process.exit(1);
}

try {
  await main();
} finally {
  rmSync(workDir, { recursive: true, force: true });
}
