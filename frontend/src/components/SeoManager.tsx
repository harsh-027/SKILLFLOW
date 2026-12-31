import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const SEO_ORIGIN = "https://skillflow-lime.vercel.app";
export const SEO_IMAGE = `${SEO_ORIGIN}/og-image.svg`;

type SeoMetadata = {
  title: string;
  description: string;
  robots: "index, follow" | "noindex, nofollow";
};

type Snapshot = {
  element: HTMLElement;
  wasConnected: boolean;
  content: string | null;
  marker: string | null;
};

const PUBLIC_METADATA: Record<string, SeoMetadata> = {
  "/": {
    title: "SkillFlow | Smart Skill Exchange & AI Learning",
    description:
      "SkillFlow helps people exchange skills, connect with learning partners, and build AI-powered study plans together.",
    robots: "index, follow",
  },
  "/privacy": {
    title: "Privacy Policy | SkillFlow",
    description:
      "Read the SkillFlow Privacy Policy to learn what information the platform uses and how it supports accounts, content, messaging, and AI features.",
    robots: "index, follow",
  },
  "/terms": {
    title: "Terms & Conditions | SkillFlow",
    description:
      "Review the SkillFlow Terms & Conditions for account use, user content, community conduct, AI features, and project updates.",
    robots: "index, follow",
  },
};

const FALLBACK_METADATA: SeoMetadata = {
  title: "SkillFlow",
  description: "SkillFlow is a smart skill exchange and AI learning platform.",
  robots: "noindex, nofollow",
};

function normalizePathname(pathname: string) {
  if (pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

function getCanonicalUrl(pathname: string) {
  const normalizedPathname = normalizePathname(pathname);
  return `${SEO_ORIGIN}${normalizedPathname}`;
}

function getMetadata(pathname: string) {
  const normalizedPathname = normalizePathname(pathname);
  return PUBLIC_METADATA[normalizedPathname] || FALLBACK_METADATA;
}

function upsertMeta(
  attribute: "name" | "property",
  key: string,
  content: string,
  snapshots: Snapshot[]
) {
  const selector = `meta[${attribute}="${key}"]`;
  const matches = Array.from(document.head.querySelectorAll<HTMLMetaElement>(selector));
  const element = matches[0] || document.createElement("meta");

  snapshots.push({
    element,
    wasConnected: Boolean(element.parentNode),
    content: element.getAttribute("content"),
    marker: element.getAttribute("data-skillflow-seo"),
  });

  matches.slice(1).forEach((duplicate) => duplicate.remove());

  element.setAttribute(attribute, key);
  element.setAttribute("content", content);
  element.setAttribute("data-skillflow-seo", "managed");

  if (!element.parentNode) {
    document.head.appendChild(element);
  }
}

function upsertCanonical(url: string, snapshots: Snapshot[]) {
  const matches = Array.from(document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'));
  const element = matches[0] || document.createElement("link");

  snapshots.push({
    element,
    wasConnected: Boolean(element.parentNode),
    content: element.getAttribute("href"),
    marker: element.getAttribute("data-skillflow-seo"),
  });

  matches.slice(1).forEach((duplicate) => duplicate.remove());

  element.setAttribute("rel", "canonical");
  element.setAttribute("href", url);
  element.setAttribute("data-skillflow-seo", "managed");

  if (!element.parentNode) {
    document.head.appendChild(element);
  }
}

function restoreSnapshots(snapshots: Snapshot[]) {
  snapshots.reverse().forEach(({ element, wasConnected, content, marker }) => {
    if (!wasConnected) {
      element.remove();
      return;
    }

    if (content === null) {
      element.removeAttribute(element.tagName === "LINK" ? "href" : "content");
    } else {
      element.setAttribute(element.tagName === "LINK" ? "href" : "content", content);
    }

    if (marker === null) {
      element.removeAttribute("data-skillflow-seo");
    } else {
      element.setAttribute("data-skillflow-seo", marker);
    }
  });
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = getMetadata(pathname);
    const canonicalUrl = getCanonicalUrl(pathname);
    const snapshots: Snapshot[] = [];
    const previousTitle = document.title;

    document.title = metadata.title;

    upsertMeta("name", "description", metadata.description, snapshots);
    upsertMeta("name", "robots", metadata.robots, snapshots);
    upsertMeta("property", "og:type", "website", snapshots);
    upsertMeta("property", "og:site_name", "SkillFlow", snapshots);
    upsertMeta("property", "og:url", canonicalUrl, snapshots);
    upsertMeta("property", "og:title", metadata.title, snapshots);
    upsertMeta("property", "og:description", metadata.description, snapshots);
    upsertMeta("property", "og:image", SEO_IMAGE, snapshots);
    upsertMeta("property", "og:image:alt", "SkillFlow smart skill exchange platform", snapshots);
    upsertMeta("name", "twitter:card", "summary_large_image", snapshots);
    upsertMeta("name", "twitter:title", metadata.title, snapshots);
    upsertMeta("name", "twitter:description", metadata.description, snapshots);
    upsertMeta("name", "twitter:image", SEO_IMAGE, snapshots);
    upsertCanonical(canonicalUrl, snapshots);

    return () => {
      document.title = previousTitle;
      restoreSnapshots(snapshots);
    };
  }, [pathname]);

  return null;
}
