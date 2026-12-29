/**
 * Pricing shown on the marketing site.
 *
 * Extracted from SubscriptionSection so the Product/Offer structured data can
 * be generated from the same numbers the cards render. Two copies of a price
 * is how a page ends up advertising one figure to Google and another to the
 * visitor.
 */
export interface ExactPricingPlan {
  id: string;
  name: string;
  /** The exams the plan is premium on. */
  exams: string;
  priceNPR: number;
  /** The monthly plan's real price and how many months the pass lasts: the total is crossed out beside the price. */
  versusMonthly?: { price: number; months: number };
  /** What the plan will cost once prices are raised (NEXT_PRICES in prepyo/src/lib/subscriptions.ts); delete it then. */
  nextPrice?: number;
  subtitle: string;
  popular: boolean;
  cta: string;
  features: string[];
  /** After the price; "/ 30 days" when left out. */
  period?: string;
  /** The ribbon over the name; "Best value" on a popular plan when left out. */
  badge?: string;
}

/**
 * These must agree with the `plans` table (migrations 000205 and 000206),
 * which is what checkout charges and the app enforces. Nothing here is
 * fetched — the two live in separate repositories — so a change to plan
 * quotas has to be made in both. Abhyas and Taiyari are no longer sold.
 *
 * Each feature is a rule the server enforces: the AI coach and the mistake bank
 * need a paid plan, and there is no coach on EPS-TOPIK or JLPT.
 */
export const EXACT_PLANS: ExactPricingPlan[] = [
  {
    id: "free",
    name: "Basic",
    exams: "Every exam",
    priceNPR: 0,
    subtitle: "Free forever, nothing to buy",
    popular: false,
    cta: "Continue for free",
    features: [
      "Practice for every exam",
      "5 practice tasks a day",
      "5 AI gradings a month for speaking & writing",
      "1 full mock exam",
    ],
  },
  {
    id: "elite_asia",
    name: "EPS-TOPIK & JLPT Premium",
    exams: "Korean and Japanese",
    priceNPR: 249,
    nextPrice: 599,
    subtitle: "One-time · 30 days",
    popular: false,
    cta: "Get Premium",
    features: [
      "Everything in Basic",
      "Unlimited EPS-TOPIK and JLPT practice",
      "Unlimited JLPT mock tests at N5 and N4",
      "Help in English on every question",
      "Mistake bank",
      "Word bank for up to 2,000 words",
    ],
  },
  {
    id: "elite",
    name: "IELTS & PTE Premium",
    exams: "IELTS Academic and PTE Academic",
    priceNPR: 499,
    nextPrice: 999,
    subtitle: "One-time · 30 days",
    popular: true,
    cta: "Get Premium",
    features: [
      "Everything in Basic",
      "Unlimited IELTS and PTE practice",
      "Unlimited section mock tests",
      "12 full mock exams a month",
      "1,100 AI gradings for speaking & writing",
      "AI Coach",
      "Mistake bank",
      "Word bank for up to 2,000 words",
    ],
  },
];

const [BASIC, ASIA_PREMIUM, PREMIUM] = EXACT_PLANS;

/** The two plans on the EPS-TOPIK and JLPT pages: nothing about IELTS or PTE. */
export const ASIA_PLANS: ExactPricingPlan[] = [
  {
    ...BASIC,
    exams: "EPS-TOPIK and JLPT",
    features: ["5 practice tasks a day", "Korean and Japanese lessons", "1 full JLPT mock test"],
  },
  ASIA_PREMIUM,
];

/** The two plans on the IELTS and PTE pages: nothing about EPS-TOPIK or JLPT. */
export const ELITE_PLANS: ExactPricingPlan[] = [
  {
    ...BASIC,
    exams: "IELTS Academic and PTE Academic",
    features: ["5 practice tasks a day", "5 AI gradings a month for speaking & writing", "1 full mock exam"],
  },
  PREMIUM,
];

/**
 * UPSC CDS and NCC plans, shown to visitors in India, priced in Indian rupees
 * (the field, like the backend column, is called priceNPR). Each exam has its own
 * Basic, monthly and long pass, as the app's /subscription page shows them
 * (buildSubscriptionCards in prepyo/src/lib/subscriptions.ts). The prices must
 * agree with the `plans` rows: CDS 000215, NCC 000322, 000325 and 000329 (NCC Monthly
 * ₹119, 2026-12-09; 3-Year Pass ₹199, 2026-12-10). Kept out of EXACT_PLANS so the Nepal page, its FAQ and its
 * structured data are unchanged.
 */
export const CDS_PLANS: ExactPricingPlan[] = [
  {
    id: "free",
    name: "Basic",
    exams: "UPSC CDS",
    priceNPR: 0,
    subtitle: "Included with every account",
    popular: false,
    cta: "Start free",
    features: [
      "Unlimited topic-wise practice in English, GK and Maths",
      "1 free CDS full mock test",
      "UPSC 1/3 negative marking and 2-hour timer",
      "Answer keys and explanations",
      "Automatic Mistake Notebook",
    ],
  },
  {
    id: "cds_monthly",
    name: "CDS Monthly",
    exams: "For IMA, INA, AFA and OTA written prep",
    priceNPR: 199,
    nextPrice: 499,
    period: "/ month",
    subtitle: "One-time · 30 days, nothing renews",
    popular: true,
    badge: "Recommended",
    cta: "Get CDS Monthly",
    features: [
      "Everything in Basic",
      "Unlimited full CDS mock tests",
      "Full score reports by section",
      "UPSC CDS access only",
    ],
  },
  {
    id: "cds_annual",
    name: "CDS 1-Year Pass",
    exams: "Both CDS cycles (I and II) in one year",
    priceNPR: 1199,
    nextPrice: 2999,
    versusMonthly: { price: 199, months: 12 },
    period: "/ year",
    subtitle: "One-time · 365 days, nothing renews",
    popular: false,
    cta: "Get the 1-Year Pass",
    features: [
      "Everything in CDS Monthly",
      "365 days of unlimited CDS mock tests",
      "UPSC CDS access only",
    ],
  },
];

/**
 * TCF and TEF Canada plans, priced in Canadian dollars and paid through Paddle (the
 * field, like the backend column, is called priceNPR). Must agree with the `plans`
 * rows (000344, 000360) and the app's cards (buildSubscriptionCards, FRENCH).
 */
export const FRENCH_PLANS: ExactPricingPlan[] = [
  {
    id: "free",
    name: "Basic",
    exams: "TCF Canada and TEF Canada",
    priceNPR: 0,
    subtitle: "Included with every account",
    popular: false,
    cta: "Take the free level check",
    features: [
      "Free level check with your NCLC estimate",
      "Lessons at every level",
      "5 practice tasks a day",
      "5 AI-marked answers a month",
      "1 full mock",
    ],
  },
  {
    id: "french_monthly",
    name: "French Monthly",
    exams: "TCF Canada and TEF Canada",
    priceNPR: 18,
    nextPrice: 30,
    period: "/ month",
    subtitle: "Renews automatically every month. Cancel anytime.",
    popular: true,
    badge: "Most popular",
    cta: "Get French Monthly",
    features: [
      "Unlimited practice",
      "1,100 AI-marked answers",
      "40 full mocks a month",
      "Help in English",
      "AI Coach",
    ],
  },
  {
    id: "french_annual",
    name: "French 1-Year Pass",
    exams: "A year to reach your NCLC target",
    priceNPR: 99,
    nextPrice: 149,
    versusMonthly: { price: 18, months: 12 },
    period: "/ year",
    subtitle: "Renews automatically every year. Cancel anytime.",
    popular: false,
    cta: "Get the 1-Year Pass",
    features: [
      "Everything in French Monthly",
      "13,200 AI-marked answers",
      "40 full mocks a month",
    ],
  },
];

export const NCC_PLANS: ExactPricingPlan[] = [
  {
    id: "free",
    name: "Basic",
    exams: "NCC 'B' and 'C' certificate",
    priceNPR: 0,
    subtitle: "Included with every account",
    popular: false,
    cta: "Start free",
    features: [
      "Unlimited practice in Common and Wing subjects",
      "1 free 'B' or 'C' certificate mock test",
      "DG NCC marking (+2 right, -0.5 wrong) and 3-hour timer",
      "Army, Naval and Air Wing syllabi",
      "Answer keys and Mistake Notebook",
    ],
  },
  {
    id: "ncc_monthly",
    name: "NCC Monthly",
    exams: "For 'B' and 'C' certificate cadets",
    priceNPR: 119,
    nextPrice: 299,
    period: "/ month",
    subtitle: "One-time · 30 days, nothing renews",
    popular: true,
    badge: "Recommended",
    cta: "Get NCC Monthly",
    features: [
      "Everything in Basic",
      "Unlimited 'B' and 'C' full mocks (175 questions)",
      "Written score report by subject",
      "NCC access only",
    ],
  },
  {
    id: "ncc_pass",
    name: "NCC 3-Year Pass",
    exams: "One payment from your 'B' to your 'C'",
    priceNPR: 199,
    nextPrice: 999,
    period: "/ 3 years",
    subtitle: "One-time · 1,095 days, nothing renews",
    popular: false,
    badge: "Best value",
    cta: "Get the 3-Year Pass",
    features: [
      "Everything in NCC Monthly",
      "3 years of unlimited NCC mock tests",
      "Costs less than 2 months of NCC Monthly",
      "NCC access only",
    ],
  },
];
