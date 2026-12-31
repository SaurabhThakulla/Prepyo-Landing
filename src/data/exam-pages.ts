/**
 * Long-form content for the two exam pages.
 *
 * These exist as separate routes rather than anchors on the landing page
 * because "PTE preparation Nepal" and "IELTS preparation Nepal" are different
 * searches by different people, and one URL trying to rank for both competes
 * with itself. Each page owns its own title, description, H1 and Course markup.
 *
 * Everything stated about the exams themselves is limited to what the test
 * owners publish. Nothing here claims a score, a pass rate or a correlation
 * Prepyo has not measured.
 */
import type { Faq } from '@/data/faq';
import { appUrl, type ExamType } from '@/consts';

export type Skill = 'speaking' | 'writing' | 'reading' | 'listening';

/** What the learner does in a task, as drawn by TaskArt.astro. */
export type TaskLook = 'read-aloud' | 'speak' | 'talk' | 'write' | 'gaps' | 'choice' | 'multi' | 'order' | 'match' | 'picture' | 'chart' | 'mark' | 'labels' | 'verdict';

export interface TaskType {
  name: string;
  blurb: string;
  /** Time shown on the card, if any. */
  timing?: string;
  /** Which skill tab the task sits under. */
  skill: Skill;
  /** The drawing on its card (TaskArt.astro). */
  look: TaskLook;
}

export interface PrepBlock {
  title: string;
  body: string;
  icon: string;
}

/** One question to try on the page: written for Prepyo, never taken from an official test. */
export interface SampleQuestion {
  task: string;
  /** Language of the text and options. */
  lang: string;
  instruction: string;
  passage?: string;
  /** `[…]` marks the part to underline, `___` a gap. */
  question: string;
  options: string[];
  answer: number;
  why: string;
}

export interface ExamPage {
  slug: string;
  exam: ExamType;
  /** Display name of the exam. */
  name: string;
  /** Course name for structured data. */
  courseName: string;
  title: string;
  metaDescription: string;
  /** Social card for this page, site-relative. */
  ogImage: string;
  /** ISO date the page's content was last reviewed, emitted as `dateModified`. */
  updated: string;
  eyebrow: string;
  /** Starts with `name`, which is the part the hero highlights. */
  h1: string;
  standfirst: string;
  primaryCta: { label: string; href: string };
  /** Who sets the test, for the "at a glance" caption. */
  testOwner: string;
  /** The at-a-glance table. */
  format: { label: string; value: string }[];
  scoring: string[];
  /** The number worth remembering, set large beside the scoring notes. */
  goal: { value: string; label: string };
  /** The place behind the hero. */
  scene: 'au' | 'uk' | 'ca' | 'kr' | 'jp';
  /** Base name of the phone capture: `/images/app-phone-<phone>.webp`. */
  phone: string;
  /** The sections in test order, drawn to scale; two charts where the page covers two tests. */
  testDay: { name?: string; total: string; unit: 'min' | 'task types'; parts: { name: string; size: number; shown?: string; detail: string }[] }[];
  sample: SampleQuestion;
  /** Further questions to try, under the first. */
  moreSamples?: SampleQuestion[];
  /** The illustrative score card in the hero. */
  mockup: { tag: string; label: string; value: string; lines: [string, string] };
  taskTypes: TaskType[];
  prepBlocks: PrepBlock[];
  faqs: Faq[];
}

export const PTE_PAGE: ExamPage = {
  slug: '/pte-academic-preparation/',
  exam: 'PTE',
  name: 'PTE Academic',
  courseName: 'PTE Academic Preparation',
  title: 'PTE Academic Preparation in Nepal — Mocks & Scoring | Prepyo',
  metaDescription:
    'Prepare for PTE Academic from Nepal with full mock exams, task-by-task practice and scoring on the official criteria. Start free, pay with eSewa or Khalti.',
  ogImage: '/images/og-pte.jpg',
  updated: '2026-10-04',
  eyebrow: 'Free diagnostic test',
  h1: 'PTE Academic preparation, built for students in Nepal',
  standfirst:
    'Every task type, the real timings, and a score breakdown that tells you which part of the test is costing you points.',
  primaryCta: { label: 'Take the free diagnostic', href: appUrl('/diagnostic') },
  testOwner: 'Pearson',
  mockup: { tag: 'PTE 79+', label: 'Estimated score', value: '86 / 90', lines: ['Fluency: 88', 'Pronunciation: 90'] },
  format: [
    { label: 'Delivery', value: 'On a computer, at a test centre' },
    { label: 'Structure', value: 'Speaking & Writing, Reading, Listening — one sitting' },
    { label: 'Length', value: 'About 2 hours 15 minutes, 22 task types' },
    { label: 'Score range', value: '10–90, on the Global Scale of English' },
    { label: 'Results', value: 'Usually within 48 hours' },
    { label: 'Common target', value: '79+ overall (about IELTS 8.0)' },
  ],
  scoring: [
    'PTE reports one overall score from 10 to 90 and a score for each of the four communicative skills — listening, reading, speaking and writing. Since August 2025, AI scoring works alongside human review, and memorised templates are detected and penalised.',
    'Most tasks are integrated, meaning one task feeds more than one score. Read Aloud counts towards both reading and speaking; Write from Dictation counts towards both listening and writing. This is why a single weak skill drags down parts of the report you were not expecting, and why practising each section in isolation misleads you.',
    'The 79 target comes from Australia’s old rules, which treated 79 in each skill as superior English. For PTE tests taken from 7 August 2025, the Department of Home Affairs instead asks for at least 69 in listening, 70 in reading, 85 in writing and 88 in speaking. 79 overall is still a useful goal: Pearson’s July 2025 concordance places PTE 79–85 at IELTS 8.0.',
  ],
  scene: 'au',
  phone: 'pte',
  goal: { value: '79+', label: 'A common overall target. Pearson places PTE 79–85 at IELTS 8.0.' },
  testDay: [
    {
      total: 'About 2 hours 15 minutes',
      unit: 'task types',
      parts: [
        { name: 'Speaking & Writing', size: 9, detail: 'Read aloud, describe images, reply to situations, write an essay' },
        { name: 'Reading', size: 5, detail: 'Fill gaps, reorder paragraphs, choose answers' },
        { name: 'Listening', size: 8, detail: 'Summarise, fill gaps, write from dictation' },
      ],
    },
  ],
  sample: {
    task: 'Reading & Writing: Fill in the Blanks',
    lang: 'en',
    instruction: 'Choose the word that fits the gap.',
    question: 'Heavy rain during the night ___ the river to rise above its banks.',
    options: ['made', 'caused', 'let', 'resulted'],
    answer: 1,
    why: 'Look at “to rise”. Only “caused” is followed by “the river to rise”. “Made” and “let” take “rise” without “to”, and “resulted” needs “in”.',
  },
  taskTypes: [
    { skill: 'speaking', name: 'Read Aloud', look: 'read-aloud', blurb: 'Scored for both content and how clearly you say it — the task where pronunciation and pace show up first.' },
    { skill: 'speaking', name: 'Repeat Sentence', look: 'speak', blurb: 'Short memory and fluency task. Marks come from how much of the sentence you reproduce, not a perfect accent.' },
    { skill: 'speaking', name: 'Describe Image', look: 'chart', blurb: 'Forty seconds to turn a chart into fluent speech. A repeatable structure beats improvising every time.' },
    { skill: 'speaking', name: 'Re-tell Lecture', look: 'speak', blurb: 'Listening and speaking in one task. Your note-taking method matters more here than your vocabulary.' },
    { skill: 'speaking', name: 'Answer Short Question', look: 'speak', blurb: 'Hear a simple question and answer it in a word or a few words.' },
    { skill: 'speaking', name: 'Summarize Group Discussion', look: 'talk', blurb: 'New in August 2025: hear several speakers discuss a topic, then summarise the main points and views aloud.' },
    { skill: 'speaking', name: 'Respond to a Situation', look: 'talk', blurb: 'New in August 2025: speak a natural reply to an everyday situation, with the right tone for who you are talking to.' },
    { skill: 'writing', name: 'Summarize Written Text', look: 'write', blurb: 'One sentence, strict word count. Grammar and form are scored as heavily as content.' },
    { skill: 'writing', name: 'Write Essay', look: 'write', timing: '20 mins', blurb: 'Twenty minutes, a set structure, and marks for development, coherence and range.' },
    { skill: 'reading', name: 'Reading & Writing: Fill in the Blanks', look: 'gaps', blurb: 'Choose the right word for each gap from a drop-down list. Grammar and collocation do most of the work.' },
    { skill: 'reading', name: 'Multiple Choice, Multiple Answers', look: 'multi', blurb: 'Read a passage and pick every correct option. Wrong picks cost marks, so guessing does not pay.' },
    { skill: 'reading', name: 'Re-order Paragraphs', look: 'order', blurb: 'Pure logic and cohesion. The fastest reading marks to recover once you see the pattern.' },
    { skill: 'reading', name: 'Reading: Fill in the Blanks', look: 'gaps', blurb: 'Drag words from a box into the gaps in a paragraph. There are more words than gaps.' },
    { skill: 'reading', name: 'Multiple Choice, Single Answer', look: 'choice', blurb: 'Read a passage and choose the one best answer.' },
    { skill: 'listening', name: 'Summarize Spoken Text', look: 'write', blurb: 'Fifty to seventy words from a lecture you hear once.' },
    { skill: 'listening', name: 'Multiple Choice, Multiple Answers', look: 'multi', blurb: 'Hear a recording and pick every correct option. Wrong picks cost marks here too.' },
    { skill: 'listening', name: 'Fill in the Blanks', look: 'gaps', blurb: 'Type the missing words into a transcript as the recording plays. Spelling counts.' },
    { skill: 'listening', name: 'Highlight Correct Summary', look: 'choice', blurb: 'Hear a recording and choose the paragraph that summarises it best.' },
    { skill: 'listening', name: 'Multiple Choice, Single Answer', look: 'choice', blurb: 'Hear a recording and choose the one correct answer.' },
    { skill: 'listening', name: 'Select Missing Word', look: 'gaps', blurb: 'The last word of the recording is replaced by a beep. Choose the word that completes it.' },
    { skill: 'listening', name: 'Highlight Incorrect Words', look: 'mark', blurb: 'Follow a transcript as you listen and click the words that differ from what is said.' },
    { skill: 'listening', name: 'Write from Dictation', look: 'write', blurb: 'Short, high-value, and the densest source of recoverable marks in the test.' },
  ],
  prepBlocks: [
    {
      title: 'Full-length mocks with real timings',
      body: 'Sit the whole test in the order and under the clock you will face at the centre, then read a section-by-section breakdown instead of a single number.',
      icon: 'lucide:play-circle',
    },
    {
      title: 'A pronunciation score for every word',
      body: 'Record a Read Aloud, then see which words pulled the score down, how fast you spoke and where you paused — the parts of a speaking score you cannot judge for yourself.',
      icon: 'lucide:mic',
    },
    {
      title: 'Marked against the published criteria',
      body: 'Writing and speaking are scored against the criteria Pearson publishes, with the reason for each deduction shown next to your answer rather than a bare figure.',
      icon: 'lucide:clipboard-check',
    },
    {
      title: 'A mistake bank that brings tasks back',
      body: 'Every question you get wrong is kept and returned to you later, so weak task types get more of your time and the ones you have mastered get less.',
      icon: 'lucide:book-marked',
    },
  ],
  faqs: [
    {
      question: 'How long does PTE Academic preparation usually take?',
      answer:
        'It depends on where your English sits now and how far that is from your target. Start with a diagnostic so you are working from your real baseline rather than a guess, then give the weakest skill the largest share of your practice time.',
    },
    {
      question: 'Will my Nepali accent lower my PTE speaking score?',
      answer:
        'PTE scores intelligibility, not accent. What costs marks is unclear individual sounds, hesitation and uneven pace — all of which show up in a word-by-word pronunciation breakdown, and all of which are fixable with practice.',
    },
    {
      question: 'Is PTE easier than IELTS?',
      answer:
        'Neither is easier — they are different. PTE is entirely computer-marked and returns results faster; IELTS has a speaking test with a human examiner. Choose on which format suits you and what your university or visa route accepts.',
    },
    {
      question: 'How much does the PTE Academic exam cost in Nepal?',
      answer:
        'As of October 2026, PTE Academic costs USD 220 plus 13% VAT (about USD 248.60), which works out at roughly NPR 32,000–33,000 depending on the exchange rate. Check the current price on Pearson’s booking page before you pay.',
    },
    {
      question: 'Where can I take PTE Academic in Nepal?',
      answer:
        'Pearson runs test centres in Kathmandu and several other Nepali cities. Book through Pearson’s official site, where you can see every centre and its open dates.',
    },
    {
      question: 'Can I practise PTE for free on Prepyo?',
      answer:
        'Yes. The free plan includes one full mock test, five practice tasks a day, five AI gradings a month for speaking and writing, and your progress. The mistake bank comes with Premium.',
    },
  ],
};

export const IELTS_PAGE: ExamPage = {
  slug: '/ielts-academic-preparation/',
  exam: 'IELTS',
  name: 'IELTS Academic',
  courseName: 'IELTS Academic Preparation',
  title: 'IELTS Academic Preparation in Nepal — Mocks & Feedback | Prepyo',
  metaDescription:
    'Prepare for IELTS Academic from Nepal with full-length mock tests, Writing and Speaking feedback against the official band descriptors, and a free diagnostic.',
  ogImage: '/images/og-ielts.jpg',
  updated: '2026-10-04',
  eyebrow: 'Free diagnostic test',
  h1: 'IELTS Academic preparation, built for students in Nepal',
  standfirst:
    'Four skills, nine bands, and public descriptors that say exactly what separates a 6.5 from an 8.0. Practise against them.',
  primaryCta: { label: 'Take the free diagnostic', href: appUrl('/diagnostic') },
  testOwner: 'the IELTS partners',
  mockup: { tag: 'Band 8.0', label: 'Estimated band', value: '8.5 / 9.0', lines: ['Task: 8.5', 'Lexical: 8.5'] },
  format: [
    { label: 'Delivery', value: 'On paper or on a computer, at a test centre' },
    { label: 'Listening', value: '30 minutes, four recorded parts' },
    { label: 'Reading', value: '60 minutes, three long passages' },
    { label: 'Writing', value: '60 minutes — Task 1 and Task 2' },
    { label: 'Speaking', value: '11–14 minutes with an examiner' },
    { label: 'Score range', value: 'Bands 0–9, in half bands' },
  ],
  scoring: [
    'Writing is marked on four equally weighted criteria: Task Achievement or Task Response, Coherence and Cohesion, Lexical Resource, and Grammatical Range and Accuracy. Speaking uses four of its own: Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy, and Pronunciation.',
    'Because the four are averaged, one weak criterion caps the whole skill. A candidate with strong vocabulary and disorganised paragraphs can land on the same band as one with plain vocabulary and a clear structure — and only one of those two problems takes a weekend to fix.',
    'Task 2 carries twice the weight of Task 1 in the Writing band, which is the single most useful thing to know before deciding where to spend your practice time.',
  ],
  scene: 'uk',
  phone: 'ielts',
  goal: { value: '2×', label: 'Writing Task 2 counts twice as much as Task 1.' },
  testDay: [
    {
      total: 'About 2 hours 45 minutes',
      unit: 'min',
      parts: [
        { name: 'Listening', size: 30, detail: 'Four recorded parts' },
        { name: 'Reading', size: 60, detail: 'Three long passages' },
        { name: 'Writing', size: 60, detail: 'Task 1 and Task 2' },
        { name: 'Speaking', size: 14, shown: '11–14', detail: 'Face to face with an examiner, sometimes on another day' },
      ],
    },
  ],
  sample: {
    task: 'Reading: True / False / Not Given',
    lang: 'en',
    instruction: 'Does the statement agree with the passage?',
    passage:
      'The town’s first cable car opened in 1998 to carry fruit and milk down from the hill villages. Passengers were allowed only four years later, once larger cabins had been fitted.',
    question: 'The cable car made the hill villages richer.',
    options: ['True', 'False', 'Not Given'],
    answer: 2,
    why: 'The passage says what the cable car carried and when. It never says whether the villages earned more, so you cannot call it true or false.',
  },
  taskTypes: [
    { skill: 'speaking', name: 'Speaking Part 1', look: 'talk', timing: '4–5 mins', blurb: 'The examiner asks about you, your home, work or studies. Short, natural answers with a reason or example.' },
    { skill: 'speaking', name: 'Speaking Part 2 (Cue Card)', look: 'speak', timing: '3–4 mins', blurb: 'One minute to prepare, then up to two minutes on a topic card. Keeping going is half the score.' },
    { skill: 'speaking', name: 'Speaking Part 3 (Discussion)', look: 'talk', timing: '4–5 mins', blurb: 'Abstract questions linked to your Part 2 topic. Explain, compare and justify, not just describe.' },
    { skill: 'writing', name: 'Writing Task 1', look: 'chart', timing: '20 mins', blurb: 'Describe a chart, map or process in at least 150 words. Selecting and grouping the data is what is being marked.' },
    { skill: 'writing', name: 'Writing Task 2', look: 'write', timing: '40 mins', blurb: 'A 250-word essay carrying twice the marks of Task 1. Position, development and structure decide the band.' },
    { skill: 'reading', name: 'Multiple choice', look: 'choice', blurb: 'Choose one answer, or several, from the options. Rewards ruling out distractors over hunting for keywords.' },
    { skill: 'reading', name: 'True / False / Not Given', look: 'verdict', blurb: 'The reading question type that costs the most marks, almost always for confusing False with Not Given.' },
    { skill: 'reading', name: 'Yes / No / Not Given', look: 'verdict', blurb: 'The same idea applied to the writer’s views and claims rather than to facts.' },
    { skill: 'reading', name: 'Matching information', look: 'match', blurb: 'Find which lettered paragraph contains a given detail. Not the same as matching headings.' },
    { skill: 'reading', name: 'Matching headings', look: 'match', blurb: 'Tests whether you can find a paragraph’s main idea rather than a matching word.' },
    { skill: 'reading', name: 'Matching features', look: 'match', blurb: 'Match statements to people, dates or places in the passage. A letter can be used more than once.' },
    { skill: 'reading', name: 'Matching sentence endings', look: 'match', blurb: 'Complete each sentence with the ending that agrees with the passage.' },
    { skill: 'reading', name: 'Sentence completion', look: 'gaps', blurb: 'Fill each gap with words from the passage. Word limits are strict and spelling counts.' },
    { skill: 'reading', name: 'Summary, note, table and flow-chart completion', look: 'gaps', blurb: 'Complete a summary or diagram of the text with words from it, or from a box of options.' },
    { skill: 'reading', name: 'Diagram label completion', look: 'labels', blurb: 'Label a diagram of a process or object using words from the passage.' },
    { skill: 'reading', name: 'Short-answer questions', look: 'write', blurb: 'Answer factual questions in a few words taken from the text.' },
    { skill: 'listening', name: 'Form and note completion', look: 'gaps', blurb: 'Fill in a form or notes as you hear names, numbers and details, usually in Part 1.' },
    { skill: 'listening', name: 'Multiple choice', look: 'choice', blurb: 'Choose the right option while the speaker talks round the wrong ones.' },
    { skill: 'listening', name: 'Map and plan labelling', look: 'labels', blurb: 'Follow directions around a map or plan. Losing your place costs several marks at once.' },
    { skill: 'listening', name: 'Table, flow-chart and summary completion', look: 'gaps', blurb: 'Type the missing words into a table, flow-chart or summary as you listen.' },
    { skill: 'listening', name: 'Diagram labelling', look: 'labels', blurb: 'Label the parts of a machine, device or process from what you hear.' },
    { skill: 'listening', name: 'Short-answer questions', look: 'write', blurb: 'Answer each question in a few words from the recording.' },
    { skill: 'listening', name: 'Matching', look: 'match', blurb: 'Match each item you hear about to an option from a list.' },
  ],
  prepBlocks: [
    {
      title: 'Feedback against the band descriptors',
      body: 'Your essay comes back marked on all four Writing criteria, with the sentences responsible for each one highlighted, so you can see which criterion is capping your band.',
      icon: 'lucide:clipboard-check',
    },
    {
      title: 'Speaking practice you can hear back',
      body: 'Answer Part 2 cue cards under the real timing, then review your own recording with pace, pauses and per-word pronunciation marked.',
      icon: 'lucide:mic',
    },
    {
      title: 'Full-length mock tests',
      body: 'All four skills in one sitting, under exam timing, with a band estimate per skill and every question you lost marks on kept for review.',
      icon: 'lucide:play-circle',
    },
    {
      title: 'Sentence-level rewrites',
      body: 'See a stronger version of your own sentence alongside what you wrote, with the grammar or cohesion reason for the change spelled out.',
      icon: 'lucide:pen-tool',
    },
  ],
  faqs: [
    {
      question: 'What is a good IELTS band for universities abroad?',
      answer:
        'Most undergraduate and postgraduate courses ask for an overall 6.0 to 7.0 with a minimum in each skill, and competitive programmes ask for more. Check the requirement for your specific course and country — the per-skill minimum is what usually catches applicants out.',
    },
    {
      question: 'Should I take IELTS on paper or on a computer?',
      answer:
        'The test content and the band scale are identical. Computer-delivered sittings are offered more often and results come back sooner; paper suits candidates who prefer to annotate the reading passages by hand.',
    },
    {
      question: 'How is IELTS Writing actually marked?',
      answer:
        'On four equally weighted criteria — Task Achievement, Coherence and Cohesion, Lexical Resource, and Grammatical Range and Accuracy — which are averaged into the Writing band. Task 2 carries twice the weight of Task 1.',
    },
    {
      question: 'How much does the IELTS exam cost in Nepal?',
      answer:
        'As of October 2026, IELTS Academic and General Training cost NPR 36,000 at both the British Council and IDP in Nepal, and IELTS for UKVI costs NPR 36,400. Fees change, so confirm on the British Council or IDP site when you book.',
    },
    {
      question: 'Where can I take IELTS in Nepal?',
      answer:
        'The British Council and IDP both run IELTS in Kathmandu, with test locations in other cities including Pokhara, Chitwan, Butwal and Biratnagar.',
    },
    {
      question: 'Does Prepyo cover IELTS General Training?',
      answer:
        'Prepyo’s IELTS track covers IELTS Academic. Listening and Speaking are shared with General Training, so that practice transfers, but the Reading and Writing Task 1 material is Academic.',
    },
  ],
};

/**
 * EPS-TOPIK. The question types mirror the app's own syllabus
 * (syllabus-topics.json in the app repo), so the page never lists a task the
 * practice bank does not have.
 *
 * Test composition and the selection rule are from HRD Korea's own EPS-TOPIK
 * page (epstopik.hrdkorea.or.kr), checked October 2026.
 *
 * Deliberately not stated until confirmed against the current notice for
 * Nepal — sources disagree, and answer engines would quote it back:
 * TODO(confirm): exam fee in NPR, test venue, and the skills test.
 */
export const EPS_PAGE: ExamPage = {
  slug: '/eps-topik-preparation/',
  exam: 'EPS_TOPIK',
  name: 'EPS-TOPIK',
  courseName: 'EPS-TOPIK Korean Preparation',
  title: 'EPS-TOPIK Preparation in Nepal — Korean Practice | Prepyo',
  metaDescription:
    'Prepare for EPS-TOPIK from Nepal: every reading and listening question type with Korean audio, Korean lessons from Hangul up, and help in English.',
  ogImage: '/images/og-eps-topik.jpg',
  updated: '2026-10-04',
  eyebrow: 'Korean for work in South Korea',
  h1: 'EPS-TOPIK preparation, built for workers in Nepal',
  standfirst:
    'Every reading and listening question type in the test, Korean audio on listening practice, and a course that starts from the alphabet.',
  primaryCta: { label: 'Start practising free', href: appUrl('/') },
  testOwner: 'HRD Korea',
  mockup: { tag: 'EPS-TOPIK', label: 'Practice score', value: '18 / 20', lines: ['Reading: 9 / 10', 'Listening: 9 / 10'] },
  format: [
    { label: 'Full name', value: 'Employment Permit System Test of Proficiency in Korean' },
    { label: 'Run by', value: 'HRD Korea (Human Resources Development Service of Korea)' },
    { label: 'Used for', value: 'Work in South Korea under the Employment Permit System' },
    { label: 'Questions', value: '40 — 20 reading, 20 listening, multiple choice' },
    { label: 'Length', value: '50 minutes — 25 reading, 25 listening' },
    { label: 'Score', value: 'Out of 100 — 50 reading, 50 listening' },
    { label: 'Selection', value: 'Ranked by score within each industry’s quota' },
  ],
  scoring: [
    'EPS-TOPIK has 40 multiple-choice questions — 20 reading and 20 listening — worth 50 points each section, 100 in total. Every answer is marked against a key, so there is no examiner judgement involved.',
    'There is no single pass mark. HRD Korea uses relative evaluation: candidates must score above the lowest score set for their industry, and are then selected in order of merit until that industry’s quota for the round is filled. Every extra point moves you up the list.',
    'That makes the score unusually honest to practise for. A wrong answer is not a matter of style; it is a word you did not know, a grammar ending you misread, or a number you missed in a recording — and each of those can be drilled.',
    'Listening is the half that self-study most often neglects, because reading Korean can be learned from a book and hearing it at speed cannot. That is why every listening question on Prepyo comes with Korean audio rather than a script to read.',
  ],
  scene: 'kr',
  phone: 'eps',
  goal: { value: '100', label: 'Points in all: 50 for reading, 50 for listening. There is no fixed pass mark.' },
  testDay: [
    {
      total: '50 minutes',
      unit: 'min',
      parts: [
        { name: 'Reading', size: 25, detail: '20 questions, four choices each' },
        { name: 'Listening', size: 25, detail: '20 questions, four choices each' },
      ],
    },
  ],
  sample: {
    task: 'Reading: Signs, notices and charts',
    lang: 'ko',
    instruction: 'The sign at the gate says this. What must you do?',
    passage: '안전모 착용',
    question: '다음 안내문은 무엇을 하라는 뜻입니까?',
    options: ['장갑을 끼십시오.', '문을 닫으십시오.', '안전모를 쓰십시오.', '불을 끄십시오.'],
    answer: 2,
    why: '안전모 is a safety helmet and 착용 means wearing it, so the sign tells you to put on your helmet. The others say: wear gloves, close the door, turn off the light.',
  },
  taskTypes: [
    { skill: 'reading', name: 'Picture to word or sentence', look: 'picture', blurb: 'Look at a picture and choose the word or sentence that matches it.' },
    { skill: 'reading', name: 'Correct underlined grammar', look: 'mark', blurb: 'Choose the sentence whose underlined part is correct — particles and verb endings decide it.' },
    { skill: 'reading', name: 'Signs, notices and charts', look: 'chart', blurb: 'Read a workplace sign, notice or chart and answer a question about it.' },
    { skill: 'reading', name: 'Related word', look: 'match', blurb: 'Choose the word or meaning that goes with the one given.' },
    { skill: 'reading', name: 'Fill in the blank', look: 'gaps', blurb: 'Choose the word or phrase that best completes the sentence.' },
    { skill: 'reading', name: 'Word from description', look: 'match', blurb: 'Read a short description and choose the word it describes.' },
    { skill: 'reading', name: 'Passage topic', look: 'choice', blurb: 'Read a short passage and choose what it is about.' },
    { skill: 'reading', name: 'Matching statement', look: 'choice', blurb: 'Read a text and choose the statement that agrees with it.' },
    { skill: 'reading', name: 'Description to picture', look: 'picture', blurb: 'Read a description and choose the picture that matches.' },
    { skill: 'listening', name: 'Choose what you heard', look: 'choice', blurb: 'Listen and choose the word or sentence you heard.' },
    { skill: 'listening', name: 'Listen and choose the picture', look: 'picture', blurb: 'Listen and choose the picture that matches what was said.' },
    { skill: 'listening', name: 'Choose the right reply', look: 'talk', blurb: 'Hear a question and choose the reply that answers it.' },
    { skill: 'listening', name: 'What comes next', look: 'talk', blurb: 'Listen and choose what the speaker says next.' },
    { skill: 'listening', name: 'Numbers, dates and prices', look: 'picture', blurb: 'Catch a number, date or price and match it to a picture.' },
    { skill: 'listening', name: 'Picture question', look: 'picture', blurb: 'Look at a picture, hear a question about it and choose the answer.' },
    { skill: 'listening', name: 'Dialogue comprehension', look: 'talk', blurb: 'Follow a short conversation and answer a question about it.' },
  ],
  prepBlocks: [
    {
      title: 'Learn Korean from the alphabet',
      body: 'Short lessons of a few minutes each: Hangul, basic Korean, grammar essentials, EPS vocabulary, daily life, and the words used in construction, agriculture and fishery.',
      icon: 'lucide:languages',
    },
    {
      title: 'Every question type in the test',
      body: 'Reading and listening practice for each task type in EPS-TOPIK, written to the test’s format, so nothing on the day is a surprise.',
      icon: 'lucide:list-checks',
    },
    {
      title: 'Korean audio on listening practice',
      body: 'Listening questions play Korean audio, so you train your ear on the sound of the language instead of reading a transcript.',
      icon: 'lucide:headphones',
    },
    {
      title: 'Help in English when you are stuck',
      body: 'On paid plans, any practice question can be shown in English — what was said or written, the question and all four choices — so a wrong answer becomes a lesson.',
      icon: 'lucide:book-a',
    },
  ],
  faqs: [
    {
      question: 'What is EPS-TOPIK?',
      answer:
        'The Employment Permit System Test of Proficiency in Korean. It is the Korean language test that workers from Nepal and other partner countries take to apply for jobs in South Korea under the Employment Permit System. It is run by HRD Korea.',
    },
    {
      question: 'Does EPS-TOPIK have speaking or writing?',
      answer:
        'No. It tests reading and listening only, and every question is multiple choice. That is why Prepyo’s EPS-TOPIK practice has no speaking or writing — your time goes on the two skills that are actually scored.',
    },
    {
      question: 'How is EPS-TOPIK scored, and what is the pass mark?',
      answer:
        'The test has 40 questions — 20 reading, 20 listening — scored out of 100. There is no fixed pass mark: HRD Korea ranks candidates by score within each industry, and those above the industry’s lowest score are selected in order of merit until the quota is filled.',
    },
    {
      question: 'I don’t know any Korean. Where do I start?',
      answer:
        'With Hangul, the Korean alphabet. The Learn Korean course starts there — vowels, consonants and syllables — before moving on to basic words, grammar and the workplace vocabulary the test uses.',
    },
    {
      question: 'Can I prepare for EPS-TOPIK without joining an academy?',
      answer:
        'Yes. Learn to read Hangul first, then practise each question type and go back over the questions you got wrong. Whether you study alone or alongside an academy, the test only measures what you can read and hear.',
    },
    {
      question: 'Is EPS-TOPIK practice free on Prepyo?',
      answer:
        'You can start free with practice questions and the Learn Korean course. Paid plans add Help in English, which shows any practice question in English.',
    },
    {
      question: 'Is there a full EPS-TOPIK mock test?',
      answer:
        'Not yet. Full-length EPS-TOPIK mock tests are in development. For now Prepyo covers every question type through practice, alongside the Learn Korean course.',
    },
  ],
};

/**
 * JLPT N5. The app covers N4 too (scripts/generate_jlpt_bank.py
 * in the backend repo, one practice set for each of the 14 N5 item types).
 *
 * Test sections, times, scoring and pass marks are from the Japan Foundation
 * and JEES (jlpt.jp/e/guideline/testsections.html and results.html), checked
 * November 2026. N4's are the ones the app's mocks and score report use; jlpt.jp was
 * down for maintenance on 2026-12-31, so check them there when it is back. Test centres in Nepal are not stated: confirm them first.
 */
export const JLPT_PAGE: ExamPage = {
  slug: '/jlpt-preparation/',
  exam: 'JAPANESE',
  name: 'JLPT N5',
  courseName: 'JLPT N5 Japanese Preparation',
  title: 'JLPT N5 & N4 Preparation in Nepal — Practice | Prepyo',
  metaDescription:
    'Prepare for JLPT N5 or N4 from Nepal: vocabulary, grammar, reading and listening practice by question type, full mocks, Japanese audio and help in English.',
  ogImage: '/images/og-jlpt.jpg',
  updated: '2026-12-31',
  eyebrow: 'Japanese for study and work in Japan',
  h1: 'JLPT N5 and N4 preparation, built for learners in Nepal',
  standfirst:
    'All 14 question types in the N5 test, Japanese audio on every listening question, and help in English when a question stops you.',
  primaryCta: { label: 'Start practising free', href: appUrl('/') },
  testOwner: 'the Japan Foundation and JEES',
  mockup: { tag: 'JLPT N5', label: 'Practice score', value: '120 / 180', lines: ['Language knowledge: 80 / 120', 'Listening: 40 / 60'] },
  format: [
    { label: 'Full name', value: 'Japanese-Language Proficiency Test' },
    { label: 'Run by', value: 'The Japan Foundation and Japan Educational Exchanges and Services (JEES)' },
    { label: 'Levels', value: 'Five, N1 (hardest) to N5 (easiest)' },
    { label: 'N5 sections', value: 'Vocabulary · Grammar and reading · Listening' },
    { label: 'N5 length', value: '90 minutes — 20 vocabulary, 40 grammar and reading, 30 listening' },
    { label: 'N5 score', value: 'Out of 180 — 120 language knowledge and reading, 60 listening' },
    { label: 'N5 pass', value: '80 overall, with at least 38 and 19 in the two parts' },
    { label: 'N4 score', value: 'Out of 180 — the same two parts as N5' },
    { label: 'N4 pass', value: '90 overall, with at least 38 and 19 in the two parts' },
  ],
  scoring: [
    'N5 is reported in two parts: language knowledge (vocabulary and grammar) with reading, scored 0–120, and listening, scored 0–60, for 180 in all. Every question is multiple choice and marked against a key.',
    'To pass you need two things: 80 points overall, and at least the sectional pass mark in each part — 38 in language knowledge and reading, 19 in listening. A strong reading score cannot carry a listening score below 19, and missing any section fails the test.',
    'That is why the two halves need practising separately. Vocabulary and grammar build quickly with drills; listening only improves by hearing Japanese at speed, so every listening question on Prepyo plays Japanese audio rather than showing a script.',
    'N4 is the next level up. It is scored in the same two parts with the same sectional pass marks, but you need 90 overall instead of 80. The test is 25 minutes longer, and it adds one vocabulary task: choosing the sentence that uses a word correctly.',
  ],
  scene: 'jp',
  phone: 'jlpt',
  goal: { value: '80', label: 'Points out of 180 to pass N5, with at least 38 in language and reading and 19 in listening.' },
  testDay: [
    {
      name: 'N5',
      total: '90 minutes',
      unit: 'min',
      parts: [
        { name: 'Vocabulary', size: 20, detail: 'Kanji, word meaning and use' },
        { name: 'Grammar & reading', size: 40, detail: 'Particles, sentence order, short texts' },
        { name: 'Listening', size: 30, detail: 'Conversations and quick replies' },
      ],
    },
    {
      name: 'N4',
      total: '115 minutes',
      unit: 'min',
      parts: [
        { name: 'Vocabulary', size: 25, detail: 'More kanji, and using a word correctly' },
        { name: 'Grammar & reading', size: 55, detail: 'More verb forms, longer texts' },
        { name: 'Listening', size: 35, detail: 'The same four tasks, longer conversations' },
      ],
    },
  ],
  sample: {
    task: 'N5 vocabulary: Kanji reading',
    lang: 'ja',
    instruction: 'How do you read the underlined word?',
    question: 'あしたは [学校] へ いきません。',
    options: ['がくこう', 'がっこう', 'がこう', 'がっこ'],
    answer: 1,
    why: '学 is read がく and 校 is read こう. Together the く becomes a small っ: がっこう, “school”. The sentence means “I am not going to school tomorrow.”',
  },
  moreSamples: [
    {
      task: 'N5 grammar: Grammar form',
      lang: 'ja',
      instruction: 'Which particle fits the gap?',
      question: 'としょかん ___ 本を 読みます。',
      options: ['を', 'で', 'に', 'へ'],
      answer: 1,
      why: 'で marks where an action happens. The sentence means “I read books at the library.”',
    },
    {
      task: 'N5 listening: Quick response',
      lang: 'ja',
      instruction: 'In the test you hear this line. Which reply fits?',
      question: '「きょうは あついですね。」',
      options: ['ええ、ほんとうに。', 'いいえ、けっこうです。', 'はい、どうぞ。'],
      answer: 0,
      why: 'Someone says “It’s hot today, isn’t it?”, so you agree: “Yes, it really is.”',
    },
    {
      task: 'N4 grammar: Grammar form',
      lang: 'ja',
      instruction: 'Which form fits the gap?',
      question: 'あしたは テストですから、今日は 勉強 ___ なりません。',
      options: ['すれば', 'しても', 'しなければ', 'したら'],
      answer: 2,
      why: '〜なければ なりません means “must”: “I have a test tomorrow, so I must study today.”',
    },
  ],
  taskTypes: [
    { skill: 'reading', name: 'Kanji reading', look: 'mark', blurb: 'Choose how the underlined kanji is read in hiragana.' },
    { skill: 'reading', name: 'Word writing', look: 'mark', blurb: 'Choose how the underlined word, given in hiragana, is written.' },
    { skill: 'reading', name: 'Word in context', look: 'gaps', blurb: 'Choose the word that fits the gap in the sentence.' },
    { skill: 'reading', name: 'Same meaning', look: 'choice', blurb: 'Choose the sentence that means the same as the one given.' },
    { skill: 'reading', name: 'Grammar form', look: 'gaps', blurb: 'Choose the particle or grammar form that completes the sentence.' },
    { skill: 'reading', name: 'Sentence order', look: 'order', blurb: 'Put four pieces of a sentence in order and choose the one that goes in the starred gap.' },
    { skill: 'reading', name: 'Text grammar', look: 'gaps', blurb: 'Fill the gaps in a short text so it reads correctly from start to finish.' },
    { skill: 'reading', name: 'Short passage', look: 'choice', blurb: 'Read a short text, such as a note or message, and answer a question about it.' },
    { skill: 'reading', name: 'Longer passage', look: 'choice', blurb: 'Read a longer text about daily life and answer questions on it.' },
    { skill: 'reading', name: 'Information search', look: 'mark', blurb: 'Find the one piece of information you need in a notice, timetable or leaflet.' },
    { skill: 'listening', name: 'Task listening', look: 'talk', blurb: 'Listen to a conversation and choose what the speaker will do next.' },
    { skill: 'listening', name: 'Key point listening', look: 'choice', blurb: 'Listen for one key point, such as a reason or a time, and choose it.' },
    { skill: 'listening', name: 'What do you say', look: 'talk', blurb: 'Look at a picture of a situation and choose what you would say in it.' },
    { skill: 'listening', name: 'Quick response', look: 'talk', blurb: 'Hear a short line and choose the right reply straight away.' },
  ],
  prepBlocks: [
    {
      title: 'Every N5 question type',
      body: 'Vocabulary, grammar, reading and listening practice for each of the 14 item types the Japan Foundation lists for N5, written to the test’s format.',
      icon: 'lucide:list-checks',
    },
    {
      title: 'Japanese audio on listening',
      body: 'Listening questions play recorded Japanese, so you train your ear on the sound of the language instead of reading a transcript.',
      icon: 'lucide:headphones',
    },
    {
      title: 'Help in English when you are stuck',
      body: 'On Premium, any practice question can be shown in English — what was said or written, the question and all four choices — so a wrong answer becomes a lesson.',
      icon: 'lucide:book-a',
    },
    {
      title: 'Practise to both pass marks',
      body: 'Your dashboard tracks reading and listening separately, so you can see which half needs more work before it costs you a sectional pass mark.',
      icon: 'lucide:target',
    },
  ],
  faqs: [
    {
      question: 'What is the JLPT?',
      answer:
        'The Japanese-Language Proficiency Test. It certifies the Japanese of people whose first language is not Japanese, at five levels from N1 (hardest) to N5 (easiest). It is run by the Japan Foundation and Japan Educational Exchanges and Services.',
    },
    {
      question: 'Which JLPT levels does Prepyo cover?',
      answer:
        'N5 and N4. Both have practice by question type and full mock tests with Japanese audio. N3, N2 and N1 are not covered yet.',
    },
    {
      question: 'How is JLPT N5 scored, and what is the pass mark?',
      answer:
        'N5 is scored out of 180: 120 for language knowledge (vocabulary and grammar) with reading, and 60 for listening. To pass you need 80 overall and at least 38 and 19 in those two parts.',
    },
    {
      question: 'What is the difference between JLPT N5 and N4?',
      answer:
        'N4 is one level harder. It lasts about 115 minutes instead of 90, uses more kanji, grammar and longer texts, and needs 90 out of 180 to pass instead of 80. The sectional pass marks are the same: 38 in language knowledge and reading, and 19 in listening.',
    },
    {
      question: 'Does JLPT have speaking or writing?',
      answer:
        'No. Every level tests language knowledge, reading and listening only, with multiple-choice questions. That is why Prepyo’s JLPT practice has no speaking or writing.',
    },
    {
      question: 'How long is the JLPT N5 test?',
      answer:
        'About 90 minutes: 20 minutes of vocabulary, 40 minutes of grammar and reading, and 30 minutes of listening. The Japan Foundation notes that listening can run slightly longer or shorter with the recordings.',
    },
    {
      question: 'Is JLPT practice free on Prepyo?',
      answer:
        'You can start free with a few practice questions a day. EPS-TOPIK & JLPT Premium adds unlimited JLPT practice, unlimited mock tests and Help in English on every question.',
    },
  ],
};

/**
 * TCF Canada and TEF Canada, one page for both: the learner picks their test at sign-up.
 *
 * Formats and validity are from the exam bodies' own pages
 * (france-education-international.fr/test/tcf-canada and
 * lefrancaisdesaffaires.fr, TEF Canada), the NCLC 7 scores and the Express Entry
 * rules from IRCC's language requirements page, all checked December 2026.
 * Test centres and fees in Nepal are not stated: confirm them first.
 */
export const FRENCH_PAGE: ExamPage = {
  slug: '/tcf-tef-canada-preparation/',
  exam: 'FRENCH',
  name: 'TCF & TEF Canada',
  courseName: 'TCF Canada and TEF Canada French Preparation',
  title: 'TCF & TEF Canada Preparation — Free NCLC Level Check | Prepyo',
  metaDescription:
    'Prepare online for TCF Canada or TEF Canada: a free French level check with your NCLC estimate, practice in all four skills, AI marking and full mocks.',
  ogImage: '/images/og-tcf-tef.jpg',
  updated: '2026-12-31',
  eyebrow: 'Free level check',
  h1: 'TCF & TEF Canada preparation, with a free level check',
  standfirst:
    'Need French for Express Entry or citizenship? Find your NCLC level in all four skills first, then practise for the test you are taking, from beginner to advanced.',
  primaryCta: { label: 'Take the free level check', href: appUrl('/signup?exam=french') },
  testOwner: 'France Éducation international (TCF) and CCI Paris Île-de-France (TEF)',
  mockup: { tag: 'NCLC 7', label: 'Level estimate', value: 'B2', lines: ['Writing: B2', 'Speaking: B2'] },
  format: [
    { label: 'Used for', value: 'Economic immigration to Canada and Canadian citizenship' },
    { label: 'Run by', value: 'TCF: France Éducation international. TEF: CCI Paris Île-de-France' },
    { label: 'Common target', value: 'NCLC 7 in all four skills' },
    { label: 'Listening', value: 'TCF: 39 questions, 35 minutes. TEF: 40 questions, 40 minutes' },
    { label: 'Reading', value: 'TCF: 39 questions, 60 minutes. TEF: 40 questions, 60 minutes' },
    { label: 'Writing', value: 'TCF: 3 tasks, 60 minutes. TEF: 2 sections, 60 minutes' },
    { label: 'Speaking', value: 'TCF: 3 tasks, 12 minutes. TEF: 2 sections, 15 minutes' },
    { label: 'Results', value: 'Valid for 2 years' },
  ],
  scoring: [
    'Canada reads both tests through one scale, the NCLC (Niveaux de compétence linguistique canadiens). Each skill gets its own NCLC level, and the levels are not averaged.',
    'For the Federal Skilled Worker Program, IRCC asks for at least NCLC 7 in all four skills in your first official language. On TCF Canada that is 458 in listening, 453 in reading, and 10 in both writing and speaking.',
  ],
  scene: 'ca',
  phone: 'tcf',
  goal: { value: 'NCLC 7', label: 'What the Federal Skilled Worker Program asks for, in each of the four skills.' },
  testDay: [
    {
      name: 'TCF Canada',
      total: '2 hours 47 minutes',
      unit: 'min',
      parts: [
        { name: 'Listening', size: 35, detail: '39 questions' },
        { name: 'Reading', size: 60, detail: '39 questions' },
        { name: 'Writing', size: 60, detail: '3 tasks' },
        { name: 'Speaking', size: 12, detail: '3 tasks' },
      ],
    },
    {
      name: 'TEF Canada',
      total: '2 hours 55 minutes',
      unit: 'min',
      parts: [
        { name: 'Listening', size: 40, detail: '40 questions' },
        { name: 'Reading', size: 60, detail: '40 questions' },
        { name: 'Writing', size: 60, detail: '2 sections' },
        { name: 'Speaking', size: 15, detail: '2 sections' },
      ],
    },
  ],
  sample: {
    task: 'Reading: a short notice',
    lang: 'fr',
    instruction: 'Read the notice and answer the question.',
    passage: 'La bibliothèque sera fermée lundi. Vous pouvez déposer vos livres dans la boîte près de l’entrée.',
    question: 'Que peut-on faire lundi ?',
    options: ['Emprunter un livre', 'Lire sur place', 'S’inscrire', 'Rendre un livre'],
    answer: 3,
    why: 'The library is closed, but books can go in the box by the entrance. “Déposer vos livres” means handing them back: “rendre un livre”.',
  },
  taskTypes: [
    { skill: 'listening', name: 'TCF Listening', look: 'choice', timing: '35 mins', blurb: 'Thirty-nine multiple-choice questions, each with four choices.' },
    { skill: 'reading', name: 'TCF Reading', look: 'choice', timing: '60 mins', blurb: 'Thirty-nine multiple-choice questions, each with four choices.' },
    { skill: 'writing', name: 'TCF Writing Task 1', look: 'write', timing: '60 mins for all three tasks', blurb: 'Write a short message of 60 to 120 words.' },
    { skill: 'writing', name: 'TCF Writing Task 2', look: 'write', timing: '60 mins for all three tasks', blurb: 'Tell an experience and give your opinion in 120 to 150 words.' },
    { skill: 'writing', name: 'TCF Writing Task 3', look: 'write', timing: '60 mins for all three tasks', blurb: 'Sum up two opposite views, then give your own, in 120 to 180 words.' },
    { skill: 'speaking', name: 'TCF Speaking Task 1', look: 'talk', timing: '2 mins', blurb: 'An interview about you, with no time to prepare.' },
    { skill: 'speaking', name: 'TCF Speaking Task 2', look: 'talk', timing: '5½ mins', blurb: 'A role-play: prepare for two minutes, then ask questions to get information.' },
    { skill: 'speaking', name: 'TCF Speaking Task 3', look: 'speak', timing: '4½ mins', blurb: 'Give and defend your opinion on a question, with no time to prepare.' },
    { skill: 'listening', name: 'TEF Listening', look: 'choice', timing: '40 mins', blurb: 'Forty multiple-choice questions. A wrong answer costs nothing.' },
    { skill: 'reading', name: 'TEF Reading', look: 'choice', timing: '60 mins', blurb: 'Forty multiple-choice questions. A wrong answer costs nothing.' },
    { skill: 'writing', name: 'TEF Writing Section A', look: 'write', timing: '25 mins', blurb: 'Continue a news article in at least 80 words.' },
    { skill: 'writing', name: 'TEF Writing Section B', look: 'write', timing: '35 mins', blurb: 'Give and justify your point of view in at least 200 words.' },
    { skill: 'speaking', name: 'TEF Speaking Section A', look: 'talk', timing: '5 mins', blurb: 'Ask questions to get the information you need.' },
    { skill: 'speaking', name: 'TEF Speaking Section B', look: 'talk', timing: '10 mins', blurb: 'Present an advert and convince a friend who has objections.' },
  ],
  prepBlocks: [
    {
      title: 'Start with a free level check',
      body: 'Reading, listening, one writing and one speaking task in about 45 minutes. You get a level from A1 to C2 in each skill, with an NCLC estimate.',
      icon: 'lucide:gauge',
    },
    {
      title: 'Three levels, beginner to advanced',
      body: 'Lessons, grammar and practice set for A1–A2, B1–B2 and C1–C2, so you work at your level and move up.',
      icon: 'lucide:layers',
    },
    {
      title: 'Writing and speaking marked by AI',
      body: 'Every answer comes back with marks and the reasons for them. TCF answers are marked out of 20, the scale the test uses.',
      icon: 'lucide:clipboard-check',
    },
    {
      title: 'Full TCF and TEF mocks',
      body: 'The order, the number of questions and the timing of the test you chose, then your level in each skill.',
      icon: 'lucide:play-circle',
    },
  ],
  faqs: [
    {
      question: 'Is the French level check really free?',
      answer:
        'Yes. Create a free account, choose TCF Canada or TEF Canada, and the check is on your home page. It takes about 45 minutes and can be taken once: 10 reading and 6 listening questions, one writing task and one speaking task.',
    },
    {
      question: 'What is the difference between TCF Canada and TEF Canada?',
      answer:
        'Both test listening, reading, writing and speaking, and Canada accepts both for Express Entry. TCF Canada is run by France Éducation international and has three writing and three speaking tasks. TEF Canada is run by CCI Paris Île-de-France and has two of each.',
    },
    {
      question: 'What score do I need for NCLC 7?',
      answer:
        'On TCF Canada, at least 458 in listening, 453 in reading, and 10 in both writing and speaking. On TEF Canada, at least 249 in listening, 207 in reading, and 310 in both writing and speaking. For TEF, IRCC reads the “Équivalence ancien score” column of your certificate. Check IRCC’s page before you apply.',
    },
    {
      question: 'How long are TCF Canada and TEF Canada results valid?',
      answer:
        'Two years. For Express Entry your results must be less than two years old both when you complete your profile and when you apply for permanent residence.',
    },
    {
      question: 'I don’t know any French. Can I start here?',
      answer:
        'Yes. The beginner level starts at A1, with lessons and grammar practice before the exam tasks, and Help in English on paid plans.',
    },
    {
      question: 'Do I have to be in Canada to use Prepyo?',
      answer:
        'No. Prepyo works online in the same way from Canada, Nepal or anywhere else. Prepyo is for practice only: you book the real TCF Canada or TEF Canada with an approved test centre.',
    },
    {
      question: 'How do I pay for the French plans?',
      answer:
        'By card, PayPal, Apple Pay or Google Pay, in Canadian dollars. Plans renew automatically every month or year, and you can cancel anytime.',
    },
    {
      question: 'Is Prepyo’s result an official score?',
      answer:
        'No. Prepyo is independent of France Éducation international, CCI Paris Île-de-France and IRCC. Its levels are estimates to practise with, not official results.',
    },
  ],
};

export const EXAM_PAGES: ExamPage[] = [PTE_PAGE, IELTS_PAGE, FRENCH_PAGE, EPS_PAGE, JLPT_PAGE];
