/**
 * The questions answered on the landing page.
 *
 * These live here rather than inside FAQSection because they are rendered
 * twice: once as the visible accordion, and once as FAQPage structured data.
 * Google requires the two to match, so they have to come from one array —
 * an answer edited in the component alone would quietly make the markup a lie.
 */
import { CDS_PLANS, EXACT_PLANS, NCC_PLANS, type ExactPricingPlan } from '@/data/pricing';

export interface Faq {
  question: string;
  answer: string;
}

const price = (id: string, plans: ExactPricingPlan[] = EXACT_PLANS) => plans.find(plan => plan.id === id)!.priceNPR;

export const FAQS: Faq[] = [
  {
    question: 'What is Prepyo?',
    answer:
      'Prepyo is an online exam practice platform built in Nepal. It covers PTE Academic, IELTS Academic, TCF and TEF Canada, EPS-TOPIK, and JLPT N5 and N4, with practice for each question type and AI feedback on speaking and writing. You can start free. Prepyo is independent, and its scores are estimates, not official results.',
  },
  {
    question: 'How accurate is the AI score?',
    answer:
      'Prepyo marks your work against the official PTE and IELTS band descriptors — the same checklist an examiner uses. Treat it as a close estimate to study against, not a guaranteed exam score.',
  },
  {
    question: 'How do I pay from Nepal?',
    answer: 'Pay with eSewa, Khalti or a bank transfer. Each plan is a single payment for 30 days and never renews on its own; our team confirms the payment and your plan starts.',
  },
  {
    question: 'Which Premium do I need?',
    answer:
      `EPS-TOPIK & JLPT Premium (NPR ${price('elite_asia')} for 30 days) covers Korean and Japanese: unlimited practice, unlimited JLPT mock tests and Help in English on every question. IELTS & PTE Premium (NPR ${price('elite')} for 30 days) covers every exam, including Korean and Japanese, with AI gradings for speaking and writing, 12 full mock exams a month and the AI Coach.`,
  },
  {
    question: 'Can I practise both PTE and IELTS?',
    answer: 'Yes. Switch between them any time. Your progress and mistakes are saved separately for each.',
  },
  {
    question: 'What do I get for free?',
    answer:
      'One full mock test, five practice tasks a day, five AI gradings a month for speaking and writing, and your progress. The mistake bank and the AI Coach come with Premium.',
  },
  {
    question: 'Do you work with consultancies and institutes?',
    answer:
      'Yes. Run your whole batch on Prepyo and track their results in one place. Email contact@prepyo.online.',
  },
];

/** The India page's questions (/in/): UPSC CDS and NCC. */
export const INDIA_FAQS: Faq[] = [
  {
    question: 'Which papers are in the UPSC CDS written exam?',
    answer:
      'Candidates for IMA, INA and AFA sit three papers: English, General Knowledge and Elementary Mathematics. Candidates for OTA sit English and General Knowledge only. Each paper is two hours, and a wrong answer costs one third of the marks for that question.',
  },
  {
    question: 'How are the NCC B and C certificate mock tests marked on Prepyo?',
    answer:
      'Each full mock has 175 questions and a 3-hour timer, with 2 marks for a right answer and 0.5 taken off for a wrong one. There are papers for the Army, Naval and Air Wings, and a written score report by subject.',
  },
  {
    question: 'How much does Prepyo cost for CDS and NCC?',
    answer: `Both start free. CDS is ₹${price('cds_monthly', CDS_PLANS)} for 30 days or ₹${price('cds_annual', CDS_PLANS)} for a year. NCC is ₹${price('ncc_monthly', NCC_PLANS)} for 30 days or ₹${price('ncc_pass', NCC_PLANS)} for three years. You pay once with any UPI app and nothing renews.`,
  },
  {
    question: 'What do I get for free?',
    answer:
      'Unlimited topic-wise practice for CDS and NCC, one free CDS full mock test, one free NCC B or C certificate mock test, answer keys and the Mistake Notebook.',
  },
  {
    question: 'Is Prepyo an official UPSC or NCC website?',
    answer: 'No. Prepyo is an independent practice platform. It is not affiliated with UPSC or the National Cadet Corps.',
  },
];
