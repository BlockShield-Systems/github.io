import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const { renderDocument, pageIds } = await import(
  pathToFileURL(resolve(root, "dist-ssr/pages.js")).href
);

const APP_RE = /<div id="app" data-page="([a-z-]+)"><\/div>/;
const OG_IMAGE = "https://ai-techart.com/images/social/og-cover.webp";

const pick = (html, re) => html.match(re)?.[1].trim() ?? null;

function socialTags(html) {
  if (html.includes('property="og:title"')) return "";
  const title = pick(html, /<title>([\s\S]*?)<\/title>/);
  const desc = pick(html, /<meta name="description" content="([^"]*)"/);
  const url = pick(html, /<link rel="canonical" href="([^"]*)"/);
  if (!title || !desc || !url)
    throw new Error("title/description/canonical fehlt");
  return [
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:url" content="${url}" />`,
    '<meta property="og:site_name" content="AI-Techart &amp; Dynamics" />',
    '<meta property="og:locale" content="en_US" />',
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  ]
    .map((t) => `    ${t}\n`)
    .join("");
}

for (const page of pageIds) {
  const file =
    page === "home"
      ? resolve(dist, "index.html")
      : resolve(dist, page, "index.html");
  let html = await readFile(file, "utf8");
  const match = html.match(APP_RE);
  if (!match || match[1] !== page)
    throw new Error(`#app-Platzhalter für "${page}" fehlt in ${file}`);

  const body = renderDocument(page);
  html = html.replace(
    APP_RE,
    () => `<div id="app" data-page="${page}">${body}</div>`,
  );
  const tags = socialTags(html);
  if (tags) html = html.replace("</head>", () => `${tags}  </head>`);

  await writeFile(file, html, "utf8");
  console.log(`prerendered ${page} (${body.length} chars)`);
}
