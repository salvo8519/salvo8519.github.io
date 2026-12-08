// Reads projects.yml, asks GitHub for what each project says about itself and
// writes src/data/projects.json plus the showcase images under public/showcase/.
//
// In CI every failure stops the build: a portfolio that silently drops a
// project or an image is worse than a red build. Locally, when GitHub cannot
// be reached, the last generated data is kept and a warning is printed.

import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname } from "node:path";
import { parse } from "yaml";

const SHOWCASE_PATH = "docs/assets/showcase.png";
const OUT_DATA = "src/data/projects.json";
const OUT_IMAGES = "public/showcase";
const STRICT = process.env.CI === "true";
const token = process.env.GITHUB_TOKEN;

const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "salvo8519.github.io build",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

// GitHub answers 5xx now and then; a short retry keeps a transient error
// from stopping the publication. 4xx answers are not retried.
const RETRIES = 3;
const RETRY_DELAY_MS = 2000;

async function fetchWithRetry(url, options) {
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(url, options);
    if (response.status < 500 || attempt === RETRIES) return response;
    console.warn(`fetch-projects: ${url} answered ${response.status}, retry ${attempt} of ${RETRIES - 1}`);
    await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS * attempt));
  }
}

async function getJson(url, { optional = false } = {}) {
  const response = await fetchWithRetry(url, { headers });
  if (optional && response.status === 404) return null;
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.json();
}

async function getShowcase(repo, branch, name) {
  const url = `https://raw.githubusercontent.com/${repo}/${branch}/${SHOWCASE_PATH}`;
  const response = await fetchWithRetry(url, { headers: { "User-Agent": headers["User-Agent"] } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  const file = `${OUT_IMAGES}/${name}.png`;
  await writeFile(file, Buffer.from(await response.arrayBuffer()));
  return `/showcase/${name}.png`;
}

async function describe(entry) {
  const name = entry.repo.split("/")[1];
  const repo = await getJson(`https://api.github.com/repos/${entry.repo}`);
  const release = await getJson(`https://api.github.com/repos/${entry.repo}/releases/latest`, {
    optional: true,
  });
  const image = await getShowcase(entry.repo, repo.default_branch, name);
  return {
    id: name,
    name: entry.name,
    repo: entry.repo,
    url: repo.html_url,
    docs: entry.docs ?? repo.homepage ?? null,
    description: repo.description ?? "",
    release: release?.tag_name ?? null,
    // A published release always wins, so a new release reaches the site
    // without editing projects.yml. GitHub's "latest" skips pre-releases.
    status: release?.tag_name ?? entry.status ?? null,
    released: Boolean(release),
    featured: Boolean(entry.featured),
    stack: entry.stack,
    links: entry.links ?? [],
    tagline: entry.tagline,
    image,
  };
}

const config = parse(await readFile("projects.yml", "utf8"));

try {
  await rm(OUT_IMAGES, { recursive: true, force: true });
  await mkdir(OUT_IMAGES, { recursive: true });
  await mkdir(dirname(OUT_DATA), { recursive: true });
  const projects = [];
  for (const entry of config.projects) projects.push(await describe(entry));
  await writeFile(OUT_DATA, JSON.stringify({ generatedAt: new Date().toISOString(), projects }, null, 2) + "\n");
  const withImage = projects.filter((p) => p.image).length;
  console.log(`projects: ${projects.length}, with showcase image: ${withImage}`);
} catch (error) {
  if (STRICT || !existsSync(OUT_DATA)) {
    console.error(`fetch-projects: ${error.message}`);
    process.exit(1);
  }
  console.warn(`fetch-projects: ${error.message}. Keeping the last generated data.`);
}
