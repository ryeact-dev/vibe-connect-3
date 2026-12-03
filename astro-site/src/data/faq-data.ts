import {
  CERTIFICATION_STATEMENT,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTRACTOR_STATEMENT,
  FEES,
  PAID_INTERVALS,
  PAY_STATEMENT,
  PAYOUT_STATEMENT,
  RATES_UNLOCK,
  STATES_LIST_OXFORD,
  UPFRONT_COST,
} from "../config/site";

/**
 * Single source of truth for the FAQ content that is both rendered on the
 * page (FAQSection.tsx) and emitted as JSON-LD structured data (Index page).
 * Keeping them in sync from one array prevents the structured data from
 * drifting out of sync with the visible copy.
 */
export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_DATA: FAQItem[] = [
  {
    question: "What is Arise, and how does it relate to Vibe Connect?",
    answer:
      "Arise is the platform where independent contractors register and find online jobs. Vibe Connect Virtual Services helps you get started on Arise: you apply and complete onboarding with us, pass the Arise assessment, complete your Arise registration and background check (unpaid before client enrollment), take your certification course (paid from Day 1 of class), and then find jobs on Arise.",
  },
  {
    question: "Is this a real job or a scam?",
    answer: `No money is required to apply: Vibe Connect charges $0.00 upfront to apply or register. Agents are independent contractors, not employees, and applying does not promise you a job. You can reach us any time at ${CONTACT_EMAIL} or ${CONTACT_PHONE_DISPLAY}.`,
  },
  {
    question: "Which states do you accept?",
    answer: `We currently accept applicants residing in the following 18 states: ${STATES_LIST_OXFORD}.`,
  },
  {
    question: "Do I need prior call center experience?",
    answer:
      "No prior call center experience is required for entry-level support roles! While previous customer service, retail, or hospitality experience is a plus, certification on Arise covers client software, call handling, and customer interaction guidelines.",
  },
  {
    question: "What equipment do I need?",
    answer:
      "You will need a Windows 10 or 11 desktop or laptop computer (Macs and Chromebooks are not compatible with client systems), a hardwired Ethernet connection to your router (no Wi-Fi), a USB corded headset with microphone, and a working webcam (required for the initial 10-minute platform assessment).",
  },
  {
    question: "Is there a cost to apply?",
    answer: `${UPFRONT_COST} ${CONTRACTOR_STATEMENT} Before client enrollment, Arise requires a one-time $30.00 third-party background check fee, paid directly to Arise's screening vendor (valid for 36 months).`,
  },
  {
    question: "What fees apply once I start earning?",
    answer: `${FEES.admin} ${FEES.platform} ${FEES.earlyWithdrawal}`,
  },
  {
    question: "How and when do I get paid?",
    answer: `${PAY_STATEMENT} ${PAID_INTERVALS} ${PAYOUT_STATEMENT} ${RATES_UNLOCK} ${CERTIFICATION_STATEMENT}`,
  },
  {
    question: "Is the schedule flexible?",
    answer:
      "Yes, you choose from available shifts that fit your life. Exact class schedules appear in the Arise portal after you complete registration and sign the standard Agent NDA, and weekly hours depend on the job and the company you apply to.",
  },
  {
    question: "What happens if I don't pass the assessment?",
    answer:
      "If your Arise assessment is unsuccessful, Arise currently requires a waiting period before another attempt. Vibe Connect cannot reset assessments, change assessment results, or bypass Arise eligibility requirements. Contact Arise Support for questions regarding your eligibility date.",
  },
];
