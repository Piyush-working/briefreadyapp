export const VAGUE_WORDS = [
  'modern',
  'nice',
  'good',
  'great',
  'simple',
  'easy',
  'user-friendly',
  'professional',
  'clean',
  'engaging',
  'intuitive',
  'fast',
  'quick',
  'soon',
  'asap',
  'eye-catching',
  'attractive',
  'robust',
  'scalable',
  'seamless',
  'premium',
  'better',
  'beautiful',
  'cool',
  'minimal',
  'sleek',
  'flexible',
  'smart',
  'etc',
  'similar to',
  'something like',
  'a few',
  'lots of',
  'some',
  'the data',
  'all data',
  'everything',
  'elegant',
  'classy',
  'stylish',
  'pretty',
  'fancy',
  'luxurious',
  'aesthetic',
  'unique',
  'creative',
  'trendy',
] as const;

export const HEDGE_WORDS = [
  'maybe',
  'might',
  'possibly',
  'not sure',
  'or something',
  'whatever',
  'probably',
  'i think',
  'perhaps',
  'if possible',
  'we’ll see',
  "we'll see",
  'tbd',
] as const;

export interface NeedRule {
  name: string;
  pattern: string;
  question: string;
}

const NEED: NeedRule[] = [
  [
    'Budget',
    '(budget|cost|price|₹|\\$|\\brs\\.?\\b|\\binr\\b|\\busd\\b|\\bfee\\b|\\bfees\\b)',
    'What is the budget or budget range for this project?',
  ],
  [
    'Deadline',
    '(deadline|\\bby\\b|due|\\d+\\s*(day|week|month)|launch date|\\b(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\b)',
    'What is the deadline, and is there a fixed launch or event date?',
  ],
  [
    'Platform',
    '(\\bweb\\b|website|mobile|android|ios|desktop|\\bapp\\b)',
    'Which platform(s) must it work on (web, mobile, desktop)?',
  ],
  [
    'Target audience',
    '(audience|customers?|users?|visitors|students|clients|members|parents|patients|guests|investors)',
    'Who is the target audience or primary user?',
  ],
  [
    'Success criteria',
    '(goal|objective|kpi|increase|reduce|grow|convert|target|metric)',
    'How will you measure success? What does a good result look like?',
  ],
  [
    'Content and assets',
    '(content|copy|text|images?|photos?|logo|brand|videos?)',
    'Who provides the content, logo, images and brand assets, and by when?',
  ],
  [
    'Existing work',
    '(existing|current|redesign|revamp|already|from scratch|\\bnew\\b)',
    'Is this new work or an update of something existing? Can we see it?',
  ],
  [
    'Approvals',
    '(approve|approval|sign.?off|stakeholder|review|feedback|revisions?)',
    'Who gives final approval, and how many revision rounds are included?',
  ],
  [
    'Hosting and tools',
    '(host|hosting|domain|cms|wordpress|shopify|stack|platform|integration)',
    'Are there required tools, hosting, domain or system integrations?',
  ],
].map(([name, pattern, question]) => ({ name, pattern, question }));

const DATAN: NeedRule[] = [
  [
    'Scope',
    '(\\b(19|20)\\d\\d\\b|\\b(men|women|season|since|between|latest|every|all editions|all years)\\b)',
    'Which competition, editions or years do you need, and which teams or categories (for example men’s, women’s, a specific league)?',
  ],
  [
    'Fields needed',
    '(goals|assists|standings|scorers|runs|wickets|scorecards?|winners?|players?|matches|venues?|fields|columns)',
    'Which fields do you need (for example match results, player stats, venues, winners)?',
  ],
  [
    'Output format',
    '(csv|excel|xlsx|json|sheet|pdf|table|chart|api)',
    'What format do you want (CSV, Excel, JSON, charts)?',
  ],
  [
    'Source and licence',
    '(source|official|licen[cs]e|scrape|api)',
    'Is there a required or preferred source, and may it be used for your purpose?',
  ],
  [
    'Purpose',
    '(analysis|project|report|research|study|dashboard|model|predict|visuali[sz]e|used)',
    'What will the data be used for? This decides how detailed it must be.',
  ],
].map(([name, pattern, question]) => ({ name, pattern, question }));

const GENN: NeedRule[] = [
  [
    'Goal',
    '(goal|purpose|so that|in order to|because|help)',
    'What is the goal? What do you want to be able to do once this is delivered?',
  ],
  [
    'Deliverable format',
    '(csv|excel|pdf|doc|document|report|slides?|ppt|list|table|summary|file|chart)',
    'In what form do you want the result (document, spreadsheet, slides, list)?',
  ],
  [
    'Audience',
    '(audience|students|clients|team|manager|customers?)',
    'Who will use or read the result?',
  ],
].map(([name, pattern, question]) => ({ name, pattern, question }));

const EVN: NeedRule[] = [
  [
    'Event date and time',
    '(\\b(?:jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|jun(?:e)?|jul(?:y)?|aug(?:ust)?|sep(?:t(?:ember)?)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)\\b|\\d{1,2}[/.-]\\d{1,2}|\\bdate\\b|\\b(mon|tues|wednes|thurs|fri|satur|sun)day\\b)',
    'What are the date and time of each event (for example ceremony and reception)?',
  ],
  [
    'Venue and location',
    '(venue|location|hall|hotel|resort|garden|temple|church|address|\\bmap\\b|\\bcity\\b)',
    'Where is it happening? Should the invitation include a map or directions?',
  ],
  [
    'Guests and RSVP',
    '(rsvp|guests?|confirm|attend|head ?count|reply|coming)',
    'Do guests need to RSVP online, and roughly how many are invited?',
  ],
  [
    'Language',
    '(english|hindi|tamil|telugu|bengali|marathi|gujarati|urdu|punjabi|language|bilingual)',
    'Which language(s) should the invitation be in?',
  ],
  [
    'Style and theme',
    '(theme|traditional|royal|floral|minimal|colou?rs?|style|pastel|rustic)',
    'What style or colours do you imagine? One example you like helps.',
  ],
].map(([name, pattern, question]) => ({ name, pattern, question }));

const DELIV: string[][] = [
  ['web ?site|landing|web ?page', 'Sitemap and page list', 'Designed pages (desktop and mobile)', 'Live site on agreed hosting/domain'],
  ['\\bapp\\b|mobile', 'Screen flow or prototype', 'Working app build', 'Release/store setup'],
  ['logo|brand', 'Logo files (SVG/PNG)', 'Brand guidelines'],
  ['video', 'Script and storyboard', 'Final video edit'],
  ['report|document|pdf|proposal', 'Written document draft', 'Final document in agreed format'],
  ['seo', 'SEO checklist and fixes'],
  ['payment|checkout|shop|store|e-?commerce', 'Payment integration', 'Product/catalogue setup'],
  ['login|sign ?up|account', 'User account and login flow'],
  ['dashboard|analytics', 'Dashboard views and data sources'],
  ['content|blog|copy', 'Content or copy drafts'],
  ['poster|flyer|banner', 'Poster or flyer design (print and social sizes)'],
  ['social media|instagram|\\bposts?\\b', 'Set of social media posts'],
  ['registration|register', 'Registration page or form with a confirmation message'],
  ['\\bbook(ing|ings)?\\b|appointment|\\bclasses\\b', 'Booking flow (choose a slot, confirm, reminder)'],
  ['workout|training plan', 'Member view of workout plans'],
  ['portfolio|gallery|photos?', 'Gallery or portfolio pages with optimised images'],
  ['shipping|delivery', 'Shipping and delivery setup'],
  ['newsletter|mailing list', 'Email newsletter template'],
  ['chart|graph|visuali[sz]', 'Charts or visualisations of the data'],
  ['\\bmenu\\b', 'Menu page the owner can update'],
  ['contact|enquir', 'Contact or enquiry form'],
  ['fees|membership|subscription', 'Membership or subscription handling'],
  ['translat', 'Translated text in each target language', 'Proofread final version', 'Glossary of key terms'],
  ['\\bux\\b|\\bui\\b|wireframe|prototype|figma', 'Wireframes of the key screens', 'Clickable prototype', 'Design handoff (Figma file and assets)'],
  ['voice ?over|podcast|audio', 'Recorded and edited audio files', 'Script or episode outline'],
  ['animat', 'Storyboard and style frames', 'Final animation export (MP4/GIF)'],
  ['\\bgame\\b', 'Playable build for the target platform', 'Level and feature list'],
  ['chatbot|automation|integration', 'Working bot or workflow', 'Test cases and setup guide'],
  ['\\bcourse\\b|webinar|lessons?', 'Lesson outline', 'Lesson videos or slides', 'Quizzes or worksheets'],
  ['presentation|pitch deck|slides', 'Slide deck (agreed number of slides)', 'Speaker notes'],
  ['packaging|brochure|label', 'Print-ready artwork (PDF with bleed and colour mode)'],
  ['analy[sz]e|analysis|machine learning|\\bmodel\\b|prediction', 'Cleaned dataset', 'Analysis report or notebook', 'Summary of findings and method'],
  ['subtitles?|captions?', 'Subtitle files (SRT)'],
  ['thumbnails?', 'Thumbnail designs'],
  ['invitation|invite|e-?card|save the date', 'Invitation design (one finished layout)', 'Mobile-first shareable link or file (WhatsApp-friendly)', 'Final proof sent for approval before sharing'],
  ['rsvp|coming|attend', 'RSVP form with replies collected in one place'],
  ['invitation|invite|rsvp|save the date', 'Event details section (dates, times, venue)'],
  ['music|song', 'Background music (licensed or provided)'],
  ['\\bmap\\b|directions|venue', 'Venue map and directions link'],
  ['hindi|tamil|telugu|bengali|marathi|gujarati|urdu|punjabi|bilingual', 'Text in each language, checked by a native speaker'],
  ['online order|ordering|order and track', 'Ordering flow (menu, cart, confirmation)'],
  ['track their delivery|order tracking', 'Order tracking view'],
  ['google ads|\\bads\\b', 'Ad campaign setup and tracking'],
  ['donat', 'Donation page with online payment and receipts'],
  ['admission|fee structure', 'Admissions and fee information pages'],
  ['timetable|weekly tests?', 'Student area (timetable, notes, tests)'],
  ['stock|inventory|billing|\\bbills\\b', 'Stock and billing screens', 'Low-stock alerts'],
  ['\\bcover\\b|novel', 'Front cover design (ebook and print sizes)'],
  ['explainer', 'Script and storyboard', 'Voiceover recording'],
  ['survey', 'Cleaned survey data', 'Charts of the key findings'],
  ['market research|competitor', 'Competitor comparison', 'Research report with sources'],
  ['scrap|collected every', 'Automatic collection routine with a schedule'],
  ['google sheet', 'Google Sheet with agreed columns'],
  ['\\bcsv\\b|\\bexcel\\b', 'Excel or CSV file in the agreed format'],
  ['calendar|whatsapp', 'Calendar and WhatsApp connection, tested end to end'],
  ['\\bdata(set)?\\b|\\bstat(s|istics)\\b|\\bscores?\\b|\\brecords\\b', 'Dataset file (CSV or Excel)', 'Data dictionary (what each column means)', 'List of sources used'],
];

const BUILD =
  'web ?site|landing|\\bapp\\b|mobile|software|logo|brand|design|video|seo|marketing|e-?commerce|shop|store|dashboard|portal|platform|animation|poster|translat|copywrit|voice ?over|\\beditor\\b|\\bediting\\b|animat|\\bux\\b|\\bui\\b|illustrat|podcast|\\bgame\\b|chatbot|automation|\\bcourse\\b|webinar|presentation|pitch deck|brochure|packaging|donation|\\bpage\\b|\\bsystem\\b|\\btool\\b|\\bcover\\b|\\bexplainer\\b|social media|newsletter';
const DATAQ = '\\b(data|dataset|stats|statistics|scores?|records?|figures|rankings?)\\b';

const WHY: Record<string, string> = {
  Budget: 'Without a number, the scope can’t be matched to what the client can pay.',
  Deadline: 'A date decides how much can be built and in what order.',
  Platform: 'Web, mobile or both changes the work a lot.',
  'Target audience': 'Who it’s for decides the look, the words and the features.',
  'Success criteria': 'Tells you what ‘done well’ means, for example more orders or sign-ups.',
  'Content and assets': 'Photos, text and logos are often what delays a project.',
  'Existing work': 'Rebuilding something is different from starting fresh.',
  Approvals: 'One decision-maker and a set number of revisions prevents endless changes.',
  'Hosting and tools': 'Existing domains, tools or hosting can limit or shape the build.',
  Scope: 'Which competition, years or teams decides how much data is needed.',
  'Fields needed': 'Naming the columns (goals, winners, players) avoids a pile of unusable data.',
  'Output format': 'CSV, Excel or charts need different work.',
  'Source and licence': 'Some data can’t be reused freely, so the source matters.',
  Purpose: 'What it’s for decides how detailed and accurate it must be.',
  Goal: 'Knowing the goal keeps the work focused on what matters.',
  'Deliverable format': 'A document, spreadsheet or slides are different jobs.',
  Audience: 'Who reads or uses the result shapes how it’s written and presented.',
  'Usage rights': 'Ownership and reuse of the finished work should be agreed in writing.',
  'Event date and time': 'Guests need exact dates and times, and the design depends on how many events there are.',
  'Venue and location': 'The venue decides the map, directions and any local details to include.',
  'Guests and RSVP': 'Knowing how replies are collected and how many guests come shapes the whole page.',
  Language: 'Each extra language needs its own text, layout check and proofreading.',
  'Style and theme': 'A shared picture of the look avoids endless redesigns.',
};

const REFS: Array<[string, string[]]> = [
  ['invitation|invite|e-?card|save the date', ['Greenvelope (animated envelope invitation)', 'Paperless Post', 'Joy (free invitations and wedding site)', 'Minted']],
  ['bakery|bakeries|cafe|café|coffee|cake|bread|pastry|patisserie|cookie|dessert', ['Sweet Mae’s Cookie Company (playful, big type)', 'King Arthur Baking Company', 'Levain Bakery', 'Flour Bakery + Cafe']],
  ['gym|fitness|workout|yoga|pilates|crossfit|trainer', ['Prime Boxing USA (bold, energetic)', 'The School of Pilates (calm, elegant)', 'Fitlab (friendly)', 'Fenriz Gym (clean, simple)']],
  ['photograph|portfolio', ['Jessica Chou', 'Liller Photo (wedding)', 'Levon Biss', 'Claire Byrne Photography (wedding)']],
  ['cloth|fashion|apparel|boutique|garment|handmade', ['Festela (handmade, clean)', 'La Petite Alice (earthy, minimal)', 'Conscious Clothing']],
];

const VIS = [
  'modern',
  'nice',
  'clean',
  'professional',
  'premium',
  'beautiful',
  'attractive',
  'eye-catching',
  'sleek',
  'minimal',
  'cool',
  'engaging',
  'good',
  'great',
  'elegant',
  'classy',
  'stylish',
  'pretty',
  'fancy',
  'luxurious',
  'aesthetic',
  'unique',
  'creative',
  'trendy',
];

const DROPV = ['similar to', 'something like', 'a few', 'lots of', 'some', 'etc', 'soon', 'asap', 'better'];
const SCOPEV = ['the data', 'all data', 'everything'];
const STRIP = VAGUE_WORDS.filter((w) => !DROPV.includes(w) && !SCOPEV.includes(w));

const KEY =
  'web ?site|\\bsites?\\b|landing|\\bapps?\\b|online order|order online|\\bordering\\b|\\borders\\b|payments?|checkout|blog|logo|videos?|dashboard|login|sign ?up|reports?|\\bdata(set)?\\b|csv|excel|pdf|\\bpages?\\b|\\bseo\\b|shop|store|catalogue|newsletter|booking|e-?commerce|\\bapi\\b|database|menu|gallery|contact|\\bform\\b|brand|poster|design|business|company|startup|restaurant|bakery|cafe|school';

const NONE_LINES = [
  'Nothing specific enough to lock in yet — the questions below will fix that.',
  'Hmm, nothing concrete here yet. Send the questions below to the client first.',
  'No firm requirements found — this one needs a conversation before it’s a brief.',
  'Still too fuzzy to confirm anything. The questions below are your next step.',
  'I couldn’t find a single requirement I’d trust yet. Start with the questions below.',
  'Nothing nailed down yet. Get answers to the questions below and come back.',
];

export const CLIENT_SPEAK: Record<string, string> = {
  soon: 'please tell me a date',
  asap: 'is that a real deadline or just urgent vibes?',
  modern: 'send 2 links you actually like (not a 2012 blog)',
  nice: 'pick a real mood: bold, calm, playful, or minimal?',
  good: 'what specifically would make you say it’s good?',
  great: 'what real result counts as a win here?',
  simple: 'tell me the 1–2 steps that must stay effortless',
  easy: 'which action matters most — and in how many taps?',
  'user-friendly': 'who is using it, and where do they get stuck?',
  professional: 'send one competitor site you trust',
  clean: 'less clutter, more air, or just fewer features?',
  engaging: 'do you mean more clicks, longer visits, or sign-ups?',
  intuitive: 'what should a first-timer figure out in 5 seconds?',
  fast: 'fast to load (under 3s), or fast for me to finish?',
  quick: 'exact delivery date or page speed target?',
  'eye-catching': 'bright colours, giant type, or killer photos?',
  attractive: 'point to one visual reference you actually love',
  robust: 'how many users or hiccups must this survive?',
  scalable: 'are we planning for 100 users or 100,000?',
  seamless: 'which exact tools need to talk to each other?',
  premium: 'luxury, editorial, or just crisp and reliable?',
  better: 'better than what — and how do we measure it?',
  beautiful: 'one example you love beats ten adjectives',
  cool: 'drop two brands whose vibe fits yours',
  minimal: 'how few pages or buttons are you picturing?',
  sleek: 'sharp dark mode or light and airy?',
  flexible: 'what exact things should you be able to edit?',
  smart: 'which rule or automation do you actually expect?',
  etc: 'list every item — “etc.” hides unpaid scope',
  'similar to': 'paste 2–3 exact URLs and say what to borrow',
  'something like': 'tell me what to keep and what to change',
  'a few': 'give me a real number (3? 5? 12?)',
  'lots of': 'rough count please, so I can quote it fairly',
  some: 'how many, and which ones are must-haves?',
  'the data': 'which columns, years, and file format?',
  'all data': 'every row ever, or a specific date range?',
  everything: 'let’s list the exact phase-one features',
  elegant: 'calm serif type, muted palette, or lots of space?',
  classy: 'send one example that hits the right note',
  stylish: 'which aesthetic — vintage, editorial, or bold?',
  pretty: 'share a palette or two inspiration links',
  fancy: 'which details actually matter to you?',
  luxurious: 'show a brand whose tone feels close',
  aesthetic: 'what vibe specifically? one screenshot helps',
  unique: 'what sets it apart from your closest rival?',
  creative: 'how far outside the template should we go?',
  trendy: 'which current look are you picturing?',
  maybe: 'in scope, optional add-on, or phase two?',
  might: 'decide yes or no before I send the quote',
  possibly: 'treat as out of scope unless you confirm',
  'not sure': 'let’s lock this down on a quick call',
  'or something': 'pick the exact option you want built',
  whatever: 'you still have to approve the final choice',
  probably: 'quote it in, or park it for later?',
  'i think': 'can you double-check with the final approver?',
  perhaps: 'nice-to-have or launch blocker?',
  'if possible': 'bonus perk or must-have?',
  'we’ll see': 'needs a real yes/no before work starts',
  "we'll see": 'needs a real yes/no before work starts',
  tbd: 'when will this decision be locked in?',
};

export interface BriefSectionMeta {
  id: 'orig' | 'conf' | 'unc' | 'mis' | 'del' | 'qs' | 'sum';
  title: string;
  description: string;
  index: string;
  accentHex: string;
}

export const BRIEF_SECTIONS: BriefSectionMeta[] = [
  { id: 'orig', title: 'Original request', description: 'The client’s words, kept exactly as received.', index: '01', accentHex: '#7c6bf0' },
  { id: 'conf', title: 'Confirmed requirements', description: 'Statements specific enough to act on. Edit or delete anything wrong.', index: '02', accentHex: '#0fa39a' },
  { id: 'unc', title: 'Unclear wording', description: 'Vague or hedged phrases that need a clear definition from the client.', index: '03', accentHex: '#e04a35' },
  { id: 'mis', title: 'Decisions still missing', description: 'Things the client hasn’t said yet, and why each one matters.', index: '04', accentHex: '#c98600' },
  { id: 'del', title: 'Deliverables checklist', description: 'What will be handed over. One item per line.', index: '05', accentHex: '#2563eb' },
  { id: 'qs', title: 'Questions for the client', description: 'Only the few that matter most. Example sites come from a built-in 2026 reference list, not a live search.', index: '06', accentHex: '#c2358c' },
  { id: 'sum', title: 'Summary to send the client', description: 'One short message with everything to ask, ready to paste into an email or chat.', index: '07', accentHex: '#5b4bdb' },
];

export type BriefFields = Record<BriefSectionMeta['id'], string>;

export interface HighlightSegment {
  text: string;
  isFuzzy: boolean;
  kind?: 'vague' | 'hedge';
  canonical?: string;
}

export interface TranslationItem {
  term: string;
  kind: 'vague' | 'hedge';
  count: number;
  translation: string;
}

export interface ClarityLevel {
  label: string;
  color: string;
  shortLabel: string;
}

export interface AnalysisResult {
  fields: BriefFields;
  score: number;
  level: ClarityLevel;
  confirmedCount: number;
  unclearCount: number;
  missingCount: number;
  segments: HighlightSegment[];
  fuzzyTotal: number;
  translations: TranslationItem[];
  rawText: string;
}

function esc(w: string): string {
  return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function hasWord(text: string, word: string): boolean {
  return new RegExp(`(^|[^a-zA-Z])${esc(word)}(?![a-zA-Z])`, 'i').test(text);
}

function normalizeTerm(word: string): string {
  return word.toLowerCase().replace(/’/g, "'");
}

function needsFor(text: string): NeedRule[] {
  const isB = new RegExp(BUILD, 'i').test(text);
  const isD = new RegExp(DATAQ, 'i').test(text);
  let out: NeedRule[] = [];
  if (isD) out = out.concat(DATAN);
  if (isB) out = out.concat(NEED);
  const isE =
    /\b(wedding|invitation|invite|rsvp|e-?card|engagement|birthday|anniversary|baby shower|save the date)\b/i.test(text) &&
    !/photograph|videograph/i.test(text);
  if (isE) out = out.concat(EVN);
  if (!isD && !isB && !isE) out = [...GENN];
  if (isE && !isB) out = out.concat([NEED[0], NEED[5]]);
  if (/video|translat|copywrit|voice|illustrat|animat|photograph|logo|design|podcast|course|article|blog/i.test(text)) {
    out.push({
      name: 'Usage rights',
      pattern: '(rights|licen[cs]e|copyright|ownership|own the|credit)',
      question: 'Who owns the final work, and where can it be used?',
    });
  }
  if (!isB) out = out.concat([NEED[1]]);
  return out;
}

function refsFor(text: string, word: string): [string, string] | null {
  for (const [pattern, names] of REFS) {
    if (new RegExp(pattern, 'i').test(text)) {
      const k = word.length % names.length;
      return [names[k], names[(k + 1) % names.length]];
    }
  }
  return null;
}

function styleQuestion(word: string, text: string): string {
  const q = `“${word}”`;
  if (VIS.includes(word)) {
    const r = refsFor(text, word);
    return r
      ? `By ${q}, do you mean something like ${r[0]} or ${r[1]}? Tell me which is closest.`
      : `What does ${q} look like to you? One example site you like is enough.`;
  }
  if (word === 'fast' || word === 'quick') {
    return `By ${q}, do you mean fast to load or fast to deliver? A number helps (for example, under 3 seconds).`;
  }
  if (word === 'soon' || word === 'asap') {
    return 'What date do you need this by?';
  }
  if (['easy', 'simple', 'user-friendly', 'intuitive', 'seamless'].includes(word)) {
    return 'What is the one thing your customers must be able to do easily (for example, place an order)?';
  }
  if (word === 'similar to' || word === 'something like') {
    const r2 = refsFor(text, word);
    return `Which examples do you like${r2 ? ` (for instance ${r2[0]})` : ''}? Send 2–3 links.`;
  }
  return `Can you be specific about ${q}? A number or example is perfect.`;
}

function sumText(top: string[], rest: string[]): string {
  if (!top.length && !rest.length) {
    return 'Hi! Thanks for the details — I have what I need to get started.';
  }
  let t = 'Hi! Thanks for sending this over. To start on the right foot, could you help with a few quick things?\n';
  top.forEach((q, i) => {
    t += `${i + 1}. ${q}\n`;
  });
  if (rest.length) {
    t += `\nAlso, please confirm: ${rest.join(', ')}.\n`;
  }
  return `${t}\nThanks!`;
}

function extractSpecifics(sentence: string, vague: string[], hedges: string[]): string[] {
  if (!vague.length && !hedges.length) return [sentence];
  const out: string[] = [];
  sentence.split(/[,;]|\band\b|\bbut\b/i).forEach((chunk) => {
    const c = chunk.trim();
    if (!c) return;
    if (HEDGE_WORDS.some((w) => hasWord(c, w))) return;
    if (DROPV.some((w) => hasWord(c, w))) return;
    let t = c;
    STRIP.forEach((w) => {
      t = t.replace(new RegExp(`\\b${esc(w)}\\b`, 'ig'), '');
    });
    t = t
      .replace(/\s+/g, ' ')
      .replace(/^(hi|hello|hey|please|also|and)\b[ ,]*/i, '')
      .trim();
    t = t
      .replace(/[\s,.!?]+$/, '')
      .replace(/\s+(a|an|the|be|to|very|really|quite)$/i, '')
      .trim();
    if (t.split(' ').length < 3) return;
    if (!(new RegExp(KEY, 'i').test(t) || /\d/.test(t) || /.\s.*\b[A-Z][a-z]+/.test(t))) return;
    out.push(t.charAt(0).toUpperCase() + t.slice(1));
  });
  return out;
}

function noneLine(text: string): string {
  const k = text.replace(/\s+/g, ' ').trim().toLowerCase();
  let h = 0;
  for (let i = 0; i < k.length; i++) {
    h = (h * 31 + k.charCodeAt(i)) >>> 0;
  }
  return `(${NONE_LINES[h % NONE_LINES.length]})`;
}

export function getClarityLevel(score: number): ClarityLevel {
  if (score < 25) return { label: 'Pure fog 🌫️', shortLabel: 'Pure fog', color: '#b42318' };
  if (score < 50) return { label: 'Getting clearer ⛅', shortLabel: 'Getting clearer', color: '#b45309' };
  if (score < 75) return { label: 'Mostly clear 🌤️', shortLabel: 'Mostly clear', color: '#1d4ed8' };
  return { label: 'Crystal clear ☀️', shortLabel: 'Crystal clear', color: '#15803d' };
}

const ALL_TERMS = Array.from(new Set([...VAGUE_WORDS, ...HEDGE_WORDS])).sort((a, b) => b.length - a.length);
const HEDGE_SET = new Set(HEDGE_WORDS.map(normalizeTerm));
const HIGHLIGHT_RE = new RegExp(`(^|[^A-Za-z])(${ALL_TERMS.map(esc).join('|')})(?![A-Za-z])`, 'ig');

export function buildHighlightSegments(text: string): {
  segments: HighlightSegment[];
  fuzzyTotal: number;
  translations: TranslationItem[];
} {
  const segments: HighlightSegment[] = [];
  const counts = new Map<string, TranslationItem>();
  let cursor = 0;
  let fuzzyTotal = 0;

  HIGHLIGHT_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = HIGHLIGHT_RE.exec(text)) !== null) {
    const prefix = match[1];
    const term = match[2];
    const startOfMatch = match.index + prefix.length;

    if (startOfMatch > cursor) {
      segments.push({ text: text.slice(cursor, startOfMatch), isFuzzy: false });
    }

    const norm = normalizeTerm(term);
    const kind: 'vague' | 'hedge' = HEDGE_SET.has(norm) ? 'hedge' : 'vague';
    segments.push({ text: term, isFuzzy: true, kind, canonical: norm });
    fuzzyTotal += 1;

    const existing = counts.get(norm);
    if (existing) {
      existing.count += 1;
    } else {
      counts.set(norm, {
        term: norm,
        kind,
        count: 1,
        translation: CLIENT_SPEAK[norm] || 'ask for a number, example, or yes/no decision',
      });
    }

    cursor = startOfMatch + term.length;
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), isFuzzy: false });
  }

  return {
    segments,
    fuzzyTotal,
    translations: Array.from(counts.values()),
  };
}

export function analyzeRequest(rawText: string): AnalysisResult {
  const text = rawText.trim();
  const sents = text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 3);

  let conf: string[] = [];
  const unc: string[] = [];
  const qs: string[] = [];
  const mq: string[] = [];
  const mn: string[] = [];
  const seenDeliv = new Set<string>();

  sents.forEach((s) => {
    const v = VAGUE_WORDS.filter((w) => hasWord(s, w));
    const hSeen = new Set<string>();
    const h = HEDGE_WORDS.filter((w) => {
      const norm = normalizeTerm(w);
      if (hSeen.has(norm)) return false;
      if (hasWord(s, w)) {
        hSeen.add(norm);
        return true;
      }
      return false;
    });

    v.forEach((w) => {
      unc.push(`“${w}” — in “${s}”`);
      qs.push(styleQuestion(w, text));
    });
    h.forEach((w) => {
      unc.push(`“${w}” — uncertain wording in “${s}”`);
      qs.push(`You wrote “${w}” — is this required, optional, or out of scope?`);
    });

    conf = conf.concat(extractSpecifics(s, v, h));
  });

  const mis: string[] = [];
  needsFor(text).forEach((n) => {
    if (!new RegExp(n.pattern, 'i').test(text)) {
      mis.push(`${n.name} — not mentioned. ${WHY[n.name] || ''}`);
      mq.push(n.question);
      mn.push(n.name);
    }
  });

  const del: string[] = [];
  DELIV.forEach((d) => {
    if (new RegExp(d[0], 'i').test(text)) {
      d.slice(1).forEach((item) => {
        if (!seenDeliv.has(item)) {
          seenDeliv.add(item);
          del.push(`☐ ${item}`);
        }
      });
    }
  });

  if (new RegExp(BUILD, 'i').test(text)) {
    del.push('☐ Written scope sign-off from the client');
    del.push('☐ Source files and handover notes');
  }
  if (!del.length) {
    del.push('☐ Deliverables not clear yet — ask the client exactly what they expect to receive');
  }

  conf = conf.filter((item, idx) => conf.indexOf(item) === idx);
  const confirmedCount = conf.length;
  if (!conf.length) conf.push(noneLine(text));

  const uq = qs.filter((q, idx) => qs.indexOf(q) === idx);
  const a = uq.slice(0, 3);
  const top = a.concat(mq.slice(0, 5 - a.length));
  const rest = mn.slice(5 - a.length);

  const unclearCount = unc.length;
  if (!unc.length) {
    unc.push('(No vague wording detected. Read the request again to be sure.)');
  }

  const missingCount = mis.length;
  if (!mis.length) {
    mis.push('(All basic decisions are mentioned. Check the details.)');
  }

  const score = Math.round((100 * confirmedCount) / Math.max(1, confirmedCount + unclearCount + missingCount));
  const level = getClarityLevel(score);
  const { segments, fuzzyTotal, translations } = buildHighlightSegments(text);

  return {
    fields: {
      orig: `“${text.replace(/\s+/g, ' ').trim()}”`,
      conf: conf.join('\n'),
      unc: unc.join('\n'),
      mis: mis.join('\n'),
      del: del.join('\n'),
      qs: top.map((q, i) => `${i + 1}. ${q}`).join('\n'),
      sum: sumText(top, rest),
    },
    score,
    level,
    confirmedCount,
    unclearCount,
    missingCount,
    segments,
    fuzzyTotal,
    translations,
    rawText: text,
  };
}

export function buildMarkdownBrief(fields: BriefFields): string {
  const toBullets = (text: string) =>
    text
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => `- ${l}`)
      .join('\n');

  const toChecklist = (text: string) =>
    text
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => (l.startsWith('☐') ? l : `☐ ${l}`))
      .join('\n');

  const toLines = (text: string) =>
    text
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .join('\n');

  return [
    '# Draft Project Brief',
    '',
    '## Original request',
    `> ${fields.orig.trim()}`,
    '',
    '## Confirmed requirements',
    toBullets(fields.conf),
    '',
    '## Unclear wording',
    toBullets(fields.unc),
    '',
    '## Decisions still missing',
    toBullets(fields.mis),
    '',
    '## Deliverables checklist',
    toChecklist(fields.del),
    '',
    '## Questions for the client',
    toLines(fields.qs),
    '',
    '## Summary to send the client',
    fields.sum.trim(),
    '',
  ].join('\n');
}
