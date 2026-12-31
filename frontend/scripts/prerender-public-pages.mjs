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
        <h1>Learn. Share. Grow. with each other.</h1>
        <p>SkillFlow helps people exchange skills, connect with learning partners, and grow with a community of curious minds.</p>

        <section aria-labelledby="what-is-skillflow">
          <h2 id="what-is-skillflow">What is SkillFlow?</h2>
          <p>SkillFlow is a peer-to-peer skill exchange platform where people can share what they know, discover learning partners, and learn through knowledge exchange.</p>
        </section>

        <section aria-labelledby="skill-exchange">
          <h2 id="skill-exchange">What is skill exchange?</h2>
          <p>Skill exchange means learning directly from people who know the skills you want to build and sharing your own knowledge in return. You might know design while another learner knows Python.</p>
        </section>

        <section aria-labelledby="who-is-skillflow-for">
          <h2 id="who-is-skillflow-for">Who is SkillFlow for?</h2>
          <p>SkillFlow is for students, skill enthusiasts, self-learners, knowledge sharers, and study partners who want to learn with other people.</p>
        </section>

        <section aria-labelledby="how-skill-exchange-works">
          <h2 id="how-skill-exchange-works">How skill exchange works</h2>
          <ol>
            <li><strong>Build your profile:</strong> Add the skills you can teach, the skills you want to learn, and your learning interests.</li>
            <li><strong>Find your people:</strong> Discover learners through profiles, skills, and shared interests.</li>
            <li><strong>Learn and share:</strong> Send a skill exchange request, discuss the opportunity, and grow through knowledge exchange.</li>
          </ol>
        </section>

        <section aria-labelledby="profiles-and-discovery">
          <h2 id="profiles-and-discovery">Profiles and skill discovery</h2>
          <p>Profiles let learners showcase their skills, interests, and expertise so people can find a learning partner with relevant knowledge.</p>
        </section>

        <section aria-labelledby="ai-and-study-planner">
          <h2 id="ai-and-study-planner">AI and Study Planner</h2>
          <p>SkillFlow includes dedicated AI and Study Planner areas to support learning goals and organize study planning alongside the peer-learning journey.</p>
        </section>

        <section aria-labelledby="community-and-messaging">
          <h2 id="community-and-messaging">Community and messaging</h2>
          <p>The community features support posts, discussions, direct messages, and attachments so learners can share ideas and connect around their goals.</p>
        </section>

        <section aria-labelledby="requests-and-reviews">
          <h2 id="requests-and-reviews">Requests and reviews</h2>
          <p>Learning requests help people manage skill exchanges, while reviews support feedback and trust across learning interactions.</p>
        </section>

        <section id="faqs" aria-labelledby="frequently-asked-questions">
          <h2 id="frequently-asked-questions">Frequently asked questions</h2>
          <details><summary>How do I start on SkillFlow?</summary><p>Create an account, set up your profile, add skills you can offer, and list what you want to learn.</p></details>
          <details><summary>Do I need to add skills right away?</summary><p>No. You can join first, then update your offered and wanted skills from your profile.</p></details>
          <details><summary>What skills can I list?</summary><p>List practical skills you can teach or want to learn, from coding and design to communication, tools, and creative work.</p></details>
          <details><summary>How does SkillFlow match people?</summary><p>SkillFlow helps people discover others through profiles, posts, listed skills, and swap requests.</p></details>
          <details><summary>Can I share posts with the community?</summary><p>Yes. Use the community area to post updates, ask questions, and find people with similar learning goals.</p></details>
          <details><summary>How do swap requests work?</summary><p>Send a request to someone whose skills fit your goal. They can accept, reject, or continue the conversation.</p></details>
          <details><summary>Do swaps cost money?</summary><p>SkillFlow is built around peer learning exchanges, so the value comes from trading knowledge and time.</p></details>
          <details><summary>How do I report an issue?</summary><p>Use the report button on the site and include what happened so the team can review it.</p></details>
          <details><summary>What if I forget my password?</summary><p>Use the forgot password page from login to request a reset link for your SkillFlow account.</p></details>
        </section>
      </main>
    `,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://skillflow-lime.vercel.app/#organization",
          name: "SkillFlow",
          url: "https://skillflow-lime.vercel.app/",
          logo: "https://skillflow-lime.vercel.app/logo.svg",
          sameAs: ["https://github.com/harsh-027/SKILLFLOW"],
        },
        {
          "@type": "WebSite",
          "@id": "https://skillflow-lime.vercel.app/#website",
          name: "SkillFlow",
          url: "https://skillflow-lime.vercel.app/",
          publisher: { "@id": "https://skillflow-lime.vercel.app/#organization" },
        },
        {
          "@type": "SoftwareApplication",
          "@id": "https://skillflow-lime.vercel.app/#software",
          name: "SkillFlow",
          url: "https://skillflow-lime.vercel.app/",
          description:
            "A web platform for peer-to-peer skill exchange, learning partners, community discussions, and AI-powered study planning.",
          applicationCategory: "EducationalApplication",
          operatingSystem: "Web",
          publisher: { "@id": "https://skillflow-lime.vercel.app/#organization" },
        },
      ],
    },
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

function setJsonLd(html, data) {
  const serialized = JSON.stringify(data).replaceAll("<", "\\u003c");
  return html.replace(
    "</head>",
    `    <script type="application/ld+json">${serialized}</script>\n  </head>`
  );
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
  if (page.jsonLd) {
    html = setJsonLd(html, page.jsonLd);
  }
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
