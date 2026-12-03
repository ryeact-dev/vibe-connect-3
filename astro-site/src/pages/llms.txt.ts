import type { APIRoute } from "astro";
import { HUB_PAGE, ROLE_PAGES } from "../data/seo-pages";
import { LEGAL_PAGES } from "../data/legal-pages";
import {
  CERTIFICATION_STATEMENT, CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTRACTOR_STATEMENT, ELIGIBLE_STATES, FEES, LAST_UPDATED_DISPLAY,
  PAID_INTERVALS, PAY_SOURCE, PAY_STATEMENT, PAYOUT_STATEMENT, RATES_UNLOCK, SITE_DOMAIN, SITE_LEGAL_NAME, UPFRONT_COST,
} from "../config/site";

/**
 * llms.txt (https://llmstxt.org): an H1, a blockquote summary, free-form facts,
 * then H2 sections that are lists of links with notes. Facts only.
 */
export const GET: APIRoute = () => {
  const link = (title: string, path: string, note?: string) =>
    `- [${title}](${SITE_DOMAIN}${path})${note ? `: ${note}` : ""}`;

  const lines = [
    `# ${SITE_LEGAL_NAME}`,
    "",
    `> ${SITE_LEGAL_NAME} helps people get started as independent contractors on Arise, the platform where independent contractors register and find online jobs. Most jobs are phone-based customer service or sales; some bilingual (English/Spanish) programs are omnichannel. Agents are independent contractors (1099), not employees.`,
    "",
    `Last updated: ${LAST_UPDATED_DISPLAY}. Full page text is available in [llms-full.txt](${SITE_DOMAIN}/llms-full.txt).`,
    "",
    "Key facts:",
    "",
    `- Pay: ${PAY_STATEMENT} ${PAID_INTERVALS} ${PAYOUT_STATEMENT} ${RATES_UNLOCK} ${PAY_SOURCE}`,
    `- Certification: ${CERTIFICATION_STATEMENT}`,
    `- Contract type: ${CONTRACTOR_STATEMENT}`,
    `- Eligible states (${ELIGIBLE_STATES.length}): ${ELIGIBLE_STATES.join(", ")}.`,
    "- Process: apply, onboarding with Vibe Connect, pass the Arise assessment, Arise registration and background check (unpaid), certification days (paid), then find jobs on Arise.",
    `- Cost: ${UPFRONT_COST} ${FEES.background}`,
    `- ${FEES.admin}`,
    `- ${FEES.platform}`,
    `- ${FEES.earlyWithdrawal}`,
    "- Equipment: Windows 10 or 11 desktop or laptop (Macs and Chromebooks are not compatible with client systems), hardwired Ethernet connection to your router (no Wi-Fi), USB corded headset with microphone, and a working webcam (required for the initial 10-minute platform assessment).",
    `- Contact: ${CONTACT_PHONE_DISPLAY}; ${CONTACT_EMAIL}`,
    "",
    "## Main pages",
    "",
    link("Home", "/", "who we are, roles, pay, states and FAQ"),
    link(HUB_PAGE.h1, HUB_PAGE.path, HUB_PAGE.description),
    "",
    "## Role pages",
    "",
    ...ROLE_PAGES.map((p) => link(p.h1, p.path, p.description)),
    "",
    "## Optional",
    "",
    ...LEGAL_PAGES.map((p) => link(p.h1, p.path)),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
