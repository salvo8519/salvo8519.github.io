// Fails when a link or an image of the built site is broken, so a recruiter
// never finds a dead link before the build does. Run after `npm run build`.

import { readdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const SITE = "https://salvo8519.github.io";
// Pages of this site are checked in dist/, because the check runs before they are deployed.
const OWN_PAGES = ["/", "/it/"];
// Hosts that refuse automated requests although the page exists.
const SKIP = [/^https:\/\/www\.linkedin\.com\//, /^https:\/\/fonts\.(googleapis|gstatic)\.com/];
// Some registries (crates.io) refuse requests without an identifying User-Agent
// and answer 404 unless the request asks for a page.
const HEADERS = {
  "User-Agent": "salvo8519.github.io link check (https://github.com/salvo8519/salvo8519.github.io)",
  Accept: "text/html,*/*;q=0.8",
};

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(path)));
    else if (entry.name.endsWith(".html")) out.push(path);
  }
  return out;
}

const urls = new Map();
for (const file of await htmlFiles(DIST)) {
  const html = await readFile(file, "utf8");
  for (const [, url] of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    if (!urls.has(url)) urls.set(url, file);
  }
}

const failures = [];
for (let [url, file] of urls) {
  if (url.startsWith(SITE) && OWN_PAGES.includes(url.slice(SITE.length))) url = url.slice(SITE.length);
  if (url.startsWith("/")) {
    const local = join(DIST, url.endsWith("/") ? `${url}index.html` : url);
    if (!existsSync(local)) failures.push(`${url} (missing file, in ${file})`);
    continue;
  }
  if (!url.startsWith("http") || SKIP.some((re) => re.test(url))) continue;
  try {
    let response = await fetch(url, { method: "HEAD", redirect: "follow", headers: HEADERS });
    if (response.status === 405 || response.status === 403) response = await fetch(url, { redirect: "follow", headers: HEADERS });
    if (!response.ok) failures.push(`${url} answered ${response.status} (in ${file})`);
  } catch (error) {
    failures.push(`${url} unreachable: ${error.message} (in ${file})`);
  }
}

console.log(`checked ${urls.size} links and images`);
if (failures.length) {
  console.error(failures.map((f) => `broken: ${f}`).join("\n"));
  process.exit(1);
}
