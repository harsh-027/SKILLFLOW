import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const distDirectory = path.resolve(scriptDirectory, "../dist");
const baseHtmlPath = path.join(distDirectory, "index.html");

const pages = [
  {
    output: "index.html",
    title: "SkillFlow | Smart Skill Exchange & AI Learning",
    description:
      "SkillFlow helps people exchange skills, connect with learning partners, and build AI-powered study plans together.",
    openGraphDescription:
      "Exchange skills, find learning partners, and build AI-powered study plans with SkillFlow.",
    canonical: "https://skillflow-lime.vercel.app/",
    content: `
      <main>
        <h1>Share what you know. Learn something new with each other.</h1>
        <p>SkillFlow helps people exchange skills, find learning partners, and build AI-powered study plans together.</p>
      </main>
    `,
  },
  {
    output: "privacy/index.html",
    title: "Privacy Policy | SkillFlow",
    description:
      "Read the SkillFlow Privacy Policy to learn what information the platform uses and how it supports accounts, content, messaging, and AI features.",
    openGraphDescription:
      "Learn how SkillFlow uses information to support accounts, content, messaging, and AI features.",
    canonical: "https://skillflow-lime.vercel.app/privacy",
    content: `
      <main>
        <h1>Privacy Policy</h1>
        <p>This page explains what information SkillFlow uses and why. SkillFlow is a student project made for learning and demonstration.</p>
      </main>
    `,
  },
  {
    output: "terms/index.html",
    title: "Terms & Conditions | SkillFlow",
    description:
      "Review the SkillFlow Terms & Conditions for account use, user content, community conduct, AI features, and project updates.",
    openGraphDescription:
      "Review the rules for accounts, content, community conduct, AI features, and project updates on SkillFlow.",
    canonical: "https://skillflow-lime.vercel.app/terms",
    content: `
      <main>
        <h1>Terms &amp; Conditions</h1>
        <p>These simple terms explain how SkillFlow should be used. SkillFlow is a student project made for learning and demonstration.</p>
      </main>
    `,
  },
];

function escapeAttribute(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function setMeta(html, attribute, key, content) {
  const escapedKey = escapeRegExp(key);
  const tag = `<meta ${attribute}="${key}" content="${escapeAttribute(content)}" />`;
  const pattern = new RegExp(`<meta\\s+${attribute}="${escapedKey}"[^>]*\\/?\\s*>`, "i");

  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }

  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function setTitle(html, title) {
  return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttribute(title)}</title>`);
}

function setCanonical(html, canonical) {
  const tag = `<link rel="canonical" href="${escapeAttribute(canonical)}" />`;
  const pattern = /<link\s+rel="canonical"[^>]*\/?\s*>/i;

  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }

  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function removeCanonical(html) {
  return html.replace(/<link\s+rel="canonical"[^>]*\/?\s*>/i, "");
}

function setRootContent(html, content) {
  return html.replace('<div id="root"></div>', `<div id="root">${content}\n    </div>`);
}

function buildPage(baseHtml, page) {
  let html = setTitle(baseHtml, page.title);
  html = setMeta(html, "name", "description", page.description);
  html = setMeta(html, "name", "robots", "index, follow");
  html = setMeta(html, "property", "og:type", "website");
  html = setMeta(html, "property", "og:site_name", "SkillFlow");
  html = setMeta(html, "property", "og:url", page.canonical);
  html = setMeta(html, "property", "og:title", page.title);
  html = setMeta(html, "property", "og:description", page.openGraphDescription);
  html = setMeta(html, "property", "og:image", "https://skillflow-lime.vercel.app/og-image.svg");
  html = setMeta(html, "property", "og:image:alt", "SkillFlow smart skill exchange platform");
  html = setMeta(html, "name", "twitter:card", "summary_large_image");
  html = setMeta(html, "name", "twitter:title", page.title);
  html = setMeta(html, "name", "twitter:description", page.openGraphDescription);
  html = setMeta(html, "name", "twitter:image", "https://skillflow-lime.vercel.app/og-image.svg");
  html = setCanonical(html, page.canonical);
  return setRootContent(html, page.content);
}

const baseHtml = await readFile(baseHtmlPath, "utf8");

let clientShellHtml = setTitle(baseHtml, "SkillFlow");
clientShellHtml = setMeta(
  clientShellHtml,
  "name",
  "description",
  "SkillFlow application area. Sign in to access your workspace."
);
clientShellHtml = setMeta(clientShellHtml, "name", "robots", "noindex, nofollow");
clientShellHtml = setMeta(clientShellHtml, "property", "og:title", "SkillFlow");
clientShellHtml = setMeta(
  clientShellHtml,
  "property",
  "og:description",
  "SkillFlow application area. Sign in to access your workspace."
);
clientShellHtml = removeCanonical(clientShellHtml);
await writeFile(path.join(distDirectory, "app-shell.html"), clientShellHtml, "utf8");

for (const page of pages) {
  const outputPath = path.join(distDirectory, page.output);
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, buildPage(baseHtml, page), "utf8");
}

console.log(`Prerendered ${pages.length} public pages into ${distDirectory}`);
