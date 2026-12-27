import type { APIRoute } from 'astro';
import { asset, CONTACT_EMAIL, GOOGLE_BUSINESS_URL, KOREAN_LIVE, SOCIAL_LINKS } from '@/consts';
import { getCollection } from 'astro:content';
import { EPS_PAGE, FRENCH_PAGE, IELTS_PAGE, JLPT_PAGE, PTE_PAGE } from '@/data/exam-pages';
import { FAQS, INDIA_FAQS } from '@/data/faq';
import { INSTITUTE_PAGES } from '@/data/institutes';

/**
 * llms.txt (llmstxt.org): a plain summary of the site for language-model
 * crawlers, with the pages worth reading and what each one answers.
 *
 * Generated for the same reason robots.txt is — the links have to be absolute
 * and the origin differs per deploy — and so it follows KOREAN_LIVE instead of
 * advertising pages that are not launched.
 */
export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('https://www.prepyo.online');
  const link = (path: string) => new URL(asset(path), origin).href;

  const exams = KOREAN_LIVE
    ? 'PTE Academic, IELTS Academic, TCF Canada, TEF Canada, EPS-TOPIK (Korean) and JLPT N5 and N4 (Japanese)'
    : 'PTE Academic, IELTS Academic, TCF Canada, TEF Canada and JLPT N5 and N4 (Japanese)';

  const pages = [
    `- [Prepyo home](${link('/')}): what Prepyo is, the plans and prices in NPR, and general FAQs.`,
    `- [${PTE_PAGE.name} preparation](${link(PTE_PAGE.slug)}): ${PTE_PAGE.metaDescription}`,
    `- [${IELTS_PAGE.name} preparation](${link(IELTS_PAGE.slug)}): ${IELTS_PAGE.metaDescription}`,
    `- [${FRENCH_PAGE.name} preparation](${link(FRENCH_PAGE.slug)}): ${FRENCH_PAGE.metaDescription}`,
    ...(KOREAN_LIVE
      ? [
          `- [${EPS_PAGE.name} preparation](${link(EPS_PAGE.slug)}): ${EPS_PAGE.metaDescription}`,
          `- [Learn Korean](${link('/learn-korean/')}): a free beginner Korean course from Hangul to the EPS-TOPIK question types.`,
        ]
      : []),
    `- [${JLPT_PAGE.name} preparation](${link(JLPT_PAGE.slug)}): ${JLPT_PAGE.metaDescription}`,
    `- [UPSC CDS and NCC practice](${link('/in/')}): the India page, with CDS and NCC B and C certificate mock tests and prices in Indian rupees.`,
    // For consultancies: what the software does and what it costs, both in the page's own words.
    ...Object.values(INSTITUTE_PAGES).map(
      page => `- [${page.label} institute software](${link(page.href)}): ${page.description} ${page.faqs.find(faq => faq.question === 'How much does it cost?')?.answer ?? ''}`,
    ),
    `- [How scoring works](${link('/how-scoring-works/')}): the criteria Prepyo marks answers against, and what an estimated score cannot tell you.`,
    `- [IELTS band calculator](${link('/tools/ielts-band-calculator/')}): works out the IELTS overall band from four section bands with the official rounding rule.`,
    `- [PTE to IELTS converter](${link('/tools/pte-to-ielts-converter/')}): PTE Academic to IELTS Academic conversion, overall and per skill, from Pearson's July 2025 concordance.`,
    `- [Careers](${link('/careers/')}): open roles at Prepyo.`,
  ];

  const posts = (await getCollection('blog')).sort((a, b) => b.data.published.localeCompare(a.data.published));
  const guides = posts.map(post => `- [${post.data.title}](${link(`/blog/${post.id}/`)}): ${post.data.description}`);

  const body = [
    '# Prepyo',
    '',
    `> Prepyo is an online test-preparation platform for learners in Nepal, covering ${exams}, with UPSC CDS and NCC practice for learners in India. It offers task-by-task practice and full-length mock exams, with AI feedback on speaking and writing scored against the criteria the test owners publish. Payments are in Nepali rupees via eSewa, Khalti and Fonepay; the TCF and TEF plans are in Canadian dollars, by card or PayPal, and renew automatically until cancelled. The CDS and NCC plans are in Indian rupees, paid once by UPI.`,
    '',
    `Prepyo is independent: it is not affiliated with ${KOREAN_LIVE ? 'Pearson, IDP, the British Council, Cambridge, France Éducation international, CCI Paris Île-de-France or HRD Korea' : 'Pearson, IDP, the British Council, Cambridge, France Éducation international or CCI Paris Île-de-France'}, and its scores are estimates for practice, not official results.`,
    '',
    '## Pages',
    '',
    ...pages,
    '',
    '## Guides',
    '',
    ...guides,
    '',
    '## Common questions',
    '',
    ...[...FAQS, ...INDIA_FAQS.filter(faq => !FAQS.some(({ question }) => question === faq.question))].flatMap(faq => [`### ${faq.question}`, '', faq.answer, '']),
    '## Contact',
    '',
    `- Email: ${CONTACT_EMAIL}`,
    ...SOCIAL_LINKS.map(social => `- ${social.label}: ${social.href}`),
    `- Google Maps (Tikapur, Kailali, Nepal): ${GOOGLE_BUSINESS_URL}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
