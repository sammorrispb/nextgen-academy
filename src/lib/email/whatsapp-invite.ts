import { c, s } from "./brand";

export const WHATSAPP_PARENT_GROUP_URL =
  "https://nextgenpbacademy.com/community/whatsapp#parents";

// Rides along on every registrant-facing email (booking confirmation,
// reminder, post-session recap, no-show rebook) plus the newsletter welcome —
// so every family has a standing way to reach Coach Sam and each other.
// Rendered as a utility block, not a CTA, so it never competes with the host
// email's single primary CTA (per BRAND_GUIDELINES.md → COMMS TEMPLATES → CTA
// hierarchy). The invite is ALSO published on the public site since
// 2026-08-25 (Sam's call — BRAND_GUIDELINES.md "Community-channel invites",
// Discoverability SUPERSEDED): CommunityGroupsCard + the footer link. This
// card's own gating (first-touch families only) is unchanged.
export function whatsappInviteHtml(): string {
  return `<div style="${s.card}">
    <p style="margin:0 0 6px 0;font-size:13px;color:${c.muted};text-transform:uppercase;letter-spacing:0.15em;font-weight:700;">You&rsquo;re invited &mdash; Next Gen parent WhatsApp</p>
    <p style="margin:0;color:${c.text};font-size:14px;line-height:1.55;">
      Quickest way to reach the other Next Gen parents &mdash; carpool plans, who&rsquo;s coming this week, what&rsquo;s working for your kid. Coach Sam&rsquo;s in there too. <a href="${WHATSAPP_PARENT_GROUP_URL}" style="${s.link}font-weight:700;">Request to join the parent group.</a> Better, together.
    </p>
  </div>`;
}

export function whatsappInviteText(): string {
  return [
    `You're invited — Next Gen parent WhatsApp. Quickest way to reach the other parents (carpool plans, who's coming this week, what's working for your kid). Coach Sam's in there too. Better, together.`,
    `Open the group: ${WHATSAPP_PARENT_GROUP_URL}`,
  ].join("\n");
}
