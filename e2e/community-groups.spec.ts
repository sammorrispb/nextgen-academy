import { test, expect } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { site } from "../src/data/site";
import {
  WHATSAPP_LD_GROUP_URL,
  WHATSAPP_NGA_GROUP_URL,
} from "../src/lib/email/signature";

/** Keep the moderated community entry points visible without publishing an invite. */
const ROOT = process.cwd();
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

/** Every public surface that must carry the invite. */
const PAGES = [
  "src/app/page.tsx",
  "src/app/schedule/page.tsx",
  "src/app/crew/page.tsx",
  "src/app/fall/page.tsx",
];

const CARD = "src/components/CommunityGroupsCard.tsx";

test.describe("community groups — reach", () => {
  for (const page of PAGES) {
    test(`${page} renders CommunityGroupsCard`, () => {
      const src = read(page);
      expect(src).toContain('from "@/components/CommunityGroupsCard"');
      expect(src).toMatch(/<CommunityGroupsCard[\s>]/);
    });
  }

  test("the footer carries the parent group site-wide", () => {
    const footer = read("src/components/Footer.tsx");
    expect(footer).toContain("site.whatsapp");
    expect(footer).toContain("Next Gen parents WhatsApp");
  });
});

test.describe("community groups — the card", () => {
  const card = read(CARD);

  test("links BOTH groups, own group first", () => {
    expect(card).toContain("site.whatsapp");
    expect(card).toContain("site.whatsappLinkAndDink");
    expect(card.indexOf("site.whatsapp\n")).toBeLessThan(
      card.indexOf("site.whatsappLinkAndDink"),
    );
  });

  test("names the shared room, so a parent knows the space is shared", () => {
    // BRAND_GUIDELINES.md §WhatsApp invites — Privacy. The discoverability rule
    // was superseded 2026-08-25; this half of it was not.
    expect(card).toMatch(/other Next Gen parents/);
  });

  test("carries no arrow — it must not compete with a page's primary CTA", () => {
    // Comments stripped first: the component documents this very rule, and an
    // arrow inside that prose is not an arrow on a link.
    const markup = card
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/^\s*\/\/.*$/gm, "");
    expect(markup).not.toContain("&rarr;");
    expect(markup).not.toContain("\u2192");
  });

  test("both links open in a new tab, safely", () => {
    expect(card.match(/target="_blank"/g)).toHaveLength(2);
    expect(card.match(/rel="noopener noreferrer"/g)).toHaveLength(2);
  });

  test("clicks are tracked, like every other CTA", () => {
    expect(card).toContain("community_whatsapp_nga");
    expect(card).toContain("community_whatsapp_ld");
  });
});

test.describe("community groups — no public invite tokens", () => {
  test("web and email use the same moderated destinations", () => {
    expect(site.whatsapp).toBe(WHATSAPP_NGA_GROUP_URL);
    expect(site.whatsappLinkAndDink).toBe(WHATSAPP_LD_GROUP_URL);
    expect(new URL(site.whatsapp).pathname).toBe("/community/whatsapp");
    expect(new URL(site.whatsapp).hash).toBe("#parents");
    expect(new URL(site.whatsappLinkAndDink).hash).toBe("#adults");
  });

  test("the request page stays a private, manual-review handoff", () => {
    const page = read("src/app/community/whatsapp/page.tsx");
    expect(page).toContain("parent or guardian address used for registration");
    expect(page).toContain("mailto:");
    expect(page).not.toMatch(/chat\.whatsapp\.com/);
    expect(page).not.toContain("<form");
  });
});
