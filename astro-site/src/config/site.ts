/**
 * Facts shared by every page, the prerender plugin and the JSON-LD.
 * Relative imports only: vite.config.ts loads this file through the plugin.
 */
/** Origin of the deployed site: set PUBLIC_SITE_URL at build time (see astro.config.mjs). */
export const SITE_DOMAIN = (
  (import.meta.env.SITE as string | undefined) ?? "https://vibeconnectvs.com"
).replace(/\/$/, "");
export const SITE_NAME = "Vibe Connect Virtual";
export const SITE_LEGAL_NAME = "Vibe Connect Virtual Services";
/** Registered business name, used in the copyright line, Terms, Privacy and structured data. */
export const LEGAL_ENTITY = "Vibe Connect Virtual Services LLC";

/** Hosted GoHighLevel form. It is the href of every Apply Now link, so visitors without JavaScript can
 *  still apply; with JavaScript the link opens the on-site pop-up form instead. */
export const GHL_FORM_URL = "https://api.leadconnectorhq.com/widget/form/QmbwgwlB0obs3GKFFY78";
export const APPLY_URL = GHL_FORM_URL;
export const HUB_URL = "/remote-work-from-home-jobs-us";

export const CONTACT_PHONE_DISPLAY = "+1 (903) 847-7904";
export const CONTACT_PHONE_TEL = "+19038477904";
export const CONTACT_PHONE_SCHEMA = "+1-903-847-7904";
export const CONTACT_EMAIL = "hello@mail.vibeconnectvs.com";

export const ORG_LOGO_URL =
  "https://assets.cdn.filesafe.space/2pGpEHYvndYECBOCEp4h/media/6a6aba12cf81b06f05cfd1fe.png";

/** Update with every pay change (and the "Last updated" line below). */
export const PAY_RATE = "$18.00 per hour or more";
export const LAST_UPDATED_DISPLAY = "December 3, 2026";
export const LAST_UPDATED_ISO = "2026-12-03";
export const PAY_SOURCE =
  "Source: Vibe Connect program announcements, December 2026.";

/**
 * Exact program wording. Every page, the FAQ, the Terms and llms.txt build their pay, payout,
 * certification and fee statements from these constants so they cannot drift apart.
 */
export const PAY_STATEMENT =
  "Service revenue rates vary by client opportunity, with earning potential of $18.00 per hour or more, including available performance-based incentives. Incentives are not guaranteed.";
export const PAID_INTERVALS = "Paid in 30-minute serviced intervals.";
export const RATES_UNLOCK =
  "Exact client-specific rates, bonus structures, and class schedules unlock inside the Arise portal after registration and signing the standard Agent NDA.";
export const PAYOUT_STATEMENT =
  "Paid semi-monthly by direct deposit following Arise's semi-monthly invoice schedule (typically around the 8th\u201311th and 23rd\u201326th of each month).";
export const CERTIFICATION_STATEMENT =
  "U.S. client certification courses generate Certification Service Revenue from Day 1 of class. Initial Arise registration/assessment and the background check are unpaid before client enrollment.";
export const UPFRONT_COST = "Vibe Connect charges $0.00 upfront to apply or register.";
export const CONTRACTOR_STATEMENT =
  "These are 1099 independent contractor opportunities, not W-2 jobs.";

export const FEES = {
  background:
    "Arise Background Check: a one-time $30.00 third-party background check fee, paid directly to Arise's screening vendor prior to client enrollment (valid for 36 months).",
  admin:
    "Vibe Connect Admin Fee: a flat $35.00 per semi-monthly pay period, deducted from semi-monthly payouts following each Arise Service Revenue issue date, only during pay periods where revenue is generated (including paid certification from Day 1 and live production). If $0.00 is earned in a pay period, $0.00 is charged. It is a flat dollar fee, not a percentage of earnings.",
  platform:
    "Arise Platform Fee: 5% deducted directly by Arise from service revenue (both certification and production).",
  earlyWithdrawal:
    "Early Withdrawal / Class Abandonment Fee: a one-time $75.00 fee if an active agent (enrolled in a certification class or on a client SOW) voluntarily drops class early, abandons their contract, or requests release before completing their SOW. It is deducted from the final available payout, or charged or invoiced to the payment method on file if no payout balance remains. It does not apply to applicants in initial registration or screening, agents not yet enrolled in a client program, or agents who complete their full SOW normally.",
} as const;

export const ELIGIBLE_STATES = [
  "Alabama",
  "Arizona",
  "Arkansas",
  "Delaware",
  "Florida",
  "Georgia",
  "Kentucky",
  "Louisiana",
  "Michigan",
  "Mississippi",
  "Missouri",
  "Nevada",
  "North Carolina",
  "Ohio",
  "Oklahoma",
  "South Carolina",
  "Texas",
  "Washington",
] as const;

/** "Alabama, Arizona, ... Texas, and Washington" (Oxford comma, as in the FAQ copy). */
export const STATES_LIST_OXFORD = `${ELIGIBLE_STATES.slice(0, -1).join(", ")}, and ${ELIGIBLE_STATES[ELIGIBLE_STATES.length - 1]}`;
/** "Alabama, ... Texas and Washington" (no Oxford comma, as in the page copy). */
export const STATES_LIST = `${ELIGIBLE_STATES.slice(0, -1).join(", ")} and ${ELIGIBLE_STATES[ELIGIBLE_STATES.length - 1]}`;


/** Where applicants land after a successful submission (noindex, not in the sitemap). */
export const THANK_YOU_URL = "/thank-you";
