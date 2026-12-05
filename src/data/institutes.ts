/**
 * Consultancies on Prepyo's institute software, for the "Trusted by" strip.
 *
 * Only real, active institution accounts from production (read 2026-12-05),
 * with the logos they uploaded themselves. Add one only when it really uses
 * Prepyo.
 */
export const INSTITUTES = [
  { name: 'Pragmatic International Education Consultancy', logo: '/images/institutes/pragmatic-international.webp' },
  { name: 'Y Axis International Education Services', logo: '/images/institutes/y-axis-international.webp' },
  { name: 'Umbrella Real Vision Education Consultancy', logo: '/images/institutes/umbrella-real-vision.webp' },
  { name: 'Star Builders Educational Consultancy', logo: '/images/institutes/star-builder.webp' },
  { name: 'Study Park Education', logo: '/images/institutes/study-park-education.webp' },
];

/** The "Trusted by" heading: the user's figure (2026-12-05), production had 5 institution accounts then. */
export const TRUSTED_COUNT = '10+';

import type { Faq } from '@/data/faq';

export type InstituteTrack = 'ENGLISH' | 'JAPANESE';

/**
 * `from` is a credit tier's smallest pack, for the price calculator. `offer` is the
 * same price for structured data: what is paid in NPR, for what, and over how many months.
 */
type PricePlan = {
  name: string;
  price: string;
  unit: string;
  extra?: string;
  best?: string;
  from?: number;
  offer: { npr: number; per: string; months?: number };
};

export const INSTITUTE_PAGES: Record<
  InstituteTrack,
  {
    href: string;
    label: string;
    title: string;
    description: string;
    navText: string;
    /** Icon tile in the nav dropdown. */
    navIcon: string;
    intro: string;
    /** The student dashboard capture (base name in /images), and how a student sits a mock on this track. */
    shot: string;
    sit: string;
    /** The "Why you need dedicated software" section; `skills` are highlighted in one bullet. */
    why: { intro: string; skills: string[]; points: string[] };
    /** Prices in NPR, as the user set them (2026-12-05). `best` puts a badge on that plan. */
    pricing: { intro: string; plans: PricePlan[]; includes: string[]; note: string; credit?: { facts: string[] } };
    /** Shown on the page and sent as FAQPage data: one array, so the two always match. */
    faqs: Faq[];
    /** When the page's facts (prices, features) were last checked. */
    updated: string;
  }
> = {
  ENGLISH: {
    href: '/ielts-pte-institute-software/',
    label: 'IELTS & PTE',
    title: 'IELTS & PTE Institute Software in Nepal — Prepyo',
    description:
      'Software for IELTS and PTE consultancies in Nepal: AI-scored mock tests, practice, and student and fee management. From Rs 300 a student. Free demo.',
    navText: 'AI-scored mock tests and student management',
    navIcon: 'lucide:graduation-cap',
    intro:
      'Power your IELTS and PTE institute with AI-scored mock tests. Assign full tests, track every student’s band or score, and see where each one needs to improve.',
    shot: 'hero-dashboard-pte',
    sit: 'On screen and timed, the way the real computer test runs.',
    why: {
      intro: 'Paper tests can’t prepare a student for a computer-based exam. With Prepyo you get:',
      skills: ['Listening', 'Reading', 'Writing', 'Speaking'],
      points: [
        'Mock tests just like the real computer test',
        'Speaking and Writing scored for you',
        'Trainers check scores before students see them',
        'All your students in one dashboard',
      ],
    },
    pricing: {
      intro: 'Pay per student. More students, lower price.',
      plans: [
        { name: '1–25 students', price: '499', unit: 'a student', from: 1, offer: { npr: 499, per: 'student credit (30 days of access)' } },
        { name: '26–50 students', price: '400', unit: 'a student', from: 26, offer: { npr: 400, per: 'student credit (30 days of access)' } },
        { name: '51+ students', price: '300', unit: 'a student', from: 51, offer: { npr: 300, per: 'student credit (30 days of access)' } },
      ],
      includes: ['Unlimited practice', 'New questions every week', 'Full mock tests', 'Speaking and Writing scored', 'Fee management', 'Batches and reports'],
      note: 'Same credits for IELTS and PTE.',
      credit: {
        facts: [
          'Buy credits. They never expire.',
          'Give one to a student when they start',
          'Their 30 days begin that day',
        ],
      },
    },
    faqs: [
      {
        question: 'What is Prepyo’s IELTS and PTE institute software?',
        answer:
          'An online platform for consultancies in Nepal that teach IELTS and PTE Academic. Students practise and sit full mock tests on screen, Speaking and Writing are scored for them, and you manage students, batches and fees from one dashboard.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'You pay per student with credits: Rs 499 a credit when you buy 1 to 25, Rs 400 for 26 to 50, and Rs 300 for 51 or more. One credit gives one student 30 days of full IELTS or PTE access.',
      },
      {
        question: 'Do credits expire?',
        answer:
          'No. Credits stay until you use them. A student’s 30 days start on the day you give them a credit, and you can give them another one when it ends.',
      },
      {
        question: 'Who scores Speaking and Writing?',
        answer:
          'Prepyo scores them against the published IELTS and PTE criteria. Your trainers can check a score and change it before the student sees it.',
      },
      {
        question: 'Is Prepyo part of IDP, the British Council or Pearson?',
        answer: 'No. Prepyo is independent, and its scores are practice estimates, not official results.',
      },
      {
        question: 'Can we see it before we pay?',
        answer: 'Yes. Book a free demo with the form at the top of this page and we will walk you through it.',
      },
    ],
    updated: '2026-12-05',
  },
  JAPANESE: {
    href: '/japanese-institute-software/',
    label: 'Japanese',
    title: 'Japanese Institute Software for JLPT & NAT-TEST — Prepyo',
    description:
      'JLPT and NAT-TEST N5 and N4 mocks with native audio, plus student and fee management, for Japanese institutes in Nepal. Rs 2,200 a month, unlimited students.',
    navText: 'JLPT and NAT-TEST mocks with native audio',
    navIcon: 'lucide:languages',
    intro:
      'Run your Japanese classes on Prepyo. Give students JLPT and NAT-TEST mock papers at N5 and N4 with native audio, and see each one’s result section by section.',
    shot: 'hero-dashboard-jlpt',
    sit: 'On screen, with the listening in native audio.',
    why: {
      intro: 'Photocopies and a phone speaker are not real test practice. With Prepyo you get:',
      skills: ['Vocabulary', 'Grammar', 'Reading', 'Listening'],
      points: [
        'N5 and N4 mock papers with native audio',
        'Results for every section',
        '“Help in English” on every question',
        'Practice for caregiving, food and farm jobs',
      ],
    },
    pricing: {
      intro: 'One price for your whole institute, however many students you have.',
      plans: [
        { name: 'Monthly', price: '2,200', unit: 'per month', offer: { npr: 2200, per: 'month, every student included', months: 1 } },
        {
          name: '6 months',
          price: '2,000',
          unit: 'per month',
          extra: 'Rs 12,000 paid once, Rs 1,200 saved',
          best: 'Best value',
          offer: { npr: 12000, per: '6 months, every student included', months: 6 },
        },
      ],
      includes: ['Unlimited students', 'Unlimited practice', 'New questions every week', 'N5 and N4 mock tests', 'Fee management', 'Batches and reports'],
      note: 'Every student in your institute gets JLPT and NAT-TEST practice and mocks while your plan runs.',
    },
    faqs: [
      {
        question: 'What does the Japanese institute software include?',
        answer:
          'JLPT and NAT-TEST practice and mock tests at N5 and N4, with listening in native audio and results for every section. You also get student, batch and fee management in one dashboard.',
      },
      {
        question: 'How much does it cost?',
        answer: 'Rs 2,200 a month for your whole institute, or Rs 2,000 a month on the 6-month plan (Rs 12,000 paid once).',
      },
      {
        question: 'Is there a limit on students?',
        answer: 'No. One plan covers every student in your institute while it runs.',
      },
      {
        question: 'Can students get help in English?',
        answer: 'Yes. Every practice question has a “Help in English” button that shows the whole item in English.',
      },
      {
        question: 'Is there practice for Japan work visas (SSW)?',
        answer: 'Yes. Students can practise for caregiving, food and farm jobs at N5 and N4.',
      },
      {
        question: 'Is Prepyo part of the Japan Foundation or JEES?',
        answer: 'No. Prepyo is independent, and its results are practice estimates, not official JLPT or NAT-TEST results.',
      },
      {
        question: 'Can we see it before we pay?',
        answer: 'Yes. Book a free demo with the form at the top of this page and we will walk you through it.',
      },
    ],
    updated: '2026-12-05',
  },
};

/** "Why Prepyo", written as a postcard from the team: the same for every track. Plain words, no slogans. */
export const WHY_PREPYO = {
  heading: 'Made in Nepal',
  note: [
    'Namaste,',
    'We are a small team in Nepal. We know what one test score can mean for a family here.',
    'So we built Prepyo for Nepali students, and for the consultancies that help them go abroad.',
  ],
  signoff: 'The Prepyo team',
  ps: 'P.S. Students pay in rupees with eSewa or Khalti, and you talk to the people who build it.',
  to: ['Every consultancy', 'helping students go abroad', 'Nepal'],
};
