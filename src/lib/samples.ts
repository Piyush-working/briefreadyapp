export interface SampleItem {
  id: string;
  label: string;
  category: string;
  text: string;
}

export interface SampleGroup {
  name: string;
  items: SampleItem[];
}

export const TAGLINES = [
  'Confused about what your client really wanted? Paste it here, I’ll sort it out.',
  '“Make it pop” is not a requirement. Paste the request and let’s fix that.',
  'Client said “you know what I mean”? Let’s find out what they actually mean.',
  'Turn “just something simple” into an actual plan.',
  'Paste the chaos. Get the questions you should’ve asked yesterday.',
  'Vague request in, clear brief out. No crystal ball needed.',
  'Decoding client-speak, one messy message at a time.',
];

export const VAGUE_VS_CLEAR_DEMO = {
  vagueLabel: 'Bakery request (V1 — vague)',
  vagueText:
    'Hi, we run a small bakery and need a modern website. It should look nice and be easy to use, similar to a few cafe sites we like. We want customers to order online, maybe with payments. Please make it fast and professional. We’d like it done soon, and we’ll probably add a blog later.',
  clearLabel: 'Bakery request (V2 — clarified)',
  clearText:
    'We run a local bakery and need a 5-page mobile-friendly website with online ordering, a menu page, cart, checkout with Razorpay payments, and a contact form. Target audience is local customers aged 20 to 45. Budget is ₹45,000. Launch deadline is 15 March 2027. Our goal is to increase online orders by 30%. We will provide all product photos, logo, and menu copy. This is a new website built from scratch. Owner Priya gives final approval with 2 revision rounds. We already have a domain and hosting on Hostinger.',
};

const RAW_SAMPLES: Array<{ label: string; text: string }> = [
  // Everyday requests (0..5)
  {
    label: 'Bakery website',
    text: 'Hi, we run a small bakery and need a modern website. It should look nice and be easy to use, similar to a few cafe sites we like. We want customers to order online, maybe with payments. Please make it fast and professional. We’d like it done soon, and we’ll probably add a blog later.',
  },
  {
    label: 'Gym app',
    text: 'Hey, our gym needs an app. Members should be able to book classes and see their workout plan. We want it to look energetic and feel premium. Maybe also a way to pay fees online? Need it before the new year.',
  },
  {
    label: 'Wedding photographer',
    text: 'I’m a wedding photographer and I want a portfolio website that feels elegant and simple. I want people to see my best work fast and contact me easily. Something like a few photographers I follow on Instagram.',
  },
  {
    label: 'Football data',
    text: 'I need data for the football world cup. Give me all the data you can find. Maybe also some charts, whatever looks good.',
  },
  {
    label: 'College tech fest',
    text: 'We’re organising a college tech fest on 15 March for about 500 students. Need a poster, a registration page and some social media posts. Budget is around ₹20,000. Make it look cool.',
  },
  {
    label: 'Handmade clothing store',
    text: 'My sister sells handmade clothes and needs an online store. It should be clean and trendy, with payments and shipping. She has around 40 products. Please make it easy for customers.',
  },
  // Freelance projects (6..12)
  {
    label: 'UX redesign for a fintech app',
    text: 'We’re a fintech startup and need a UX designer to redesign our mobile app onboarding. It should feel trustworthy and modern, and reduce drop-offs. We have an existing app and Figma files. Need prototypes in 3 weeks. Budget is around $2,500.',
  },
  {
    label: 'YouTube video editor',
    text: 'I run a YouTube channel about cooking and need an editor for 2 videos a week, about 10 minutes each. The editing should be punchy and fun, with subtitles. Maybe thumbnails too. Starting next month.',
  },
  {
    label: 'Manual translation (Hindi, Tamil)',
    text: 'We need our product manual translated from English to Hindi and Tamil. It’s about 60 pages. It must be accurate and easy to understand for technicians. Deadline is 10 January. Please include a glossary of technical terms.',
  },
  {
    label: 'Sales data analysis',
    text: 'Our online store has two years of sales data in Excel. We need someone to analyse it and tell us what’s working and what isn’t. Maybe a dashboard too. Something simple that our team can understand.',
  },
  {
    label: 'Mobile puzzle game',
    text: 'I’d like a simple mobile game for Android, something like a puzzle game with levels. It should look fun and colourful and run smoothly. Maybe ads or in-app purchases later. Budget not decided.',
  },
  {
    label: 'Clinic chatbot',
    text: 'We want a chatbot for our clinic website that can answer common questions and book appointments. It should be easy for patients to use and work in English and Hindi. It needs to connect to our existing booking system.',
  },
  {
    label: 'Online maths course',
    text: 'I’m a teacher and want to turn my maths lessons into an online course for class 10 students. About 20 video lessons plus quizzes. It should be engaging and not boring. I need the first 5 lessons by the end of February.',
  },
  // Events (13)
  {
    label: 'Online wedding invitation',
    text: 'Hi! We are getting married on 14 February and want an online wedding invitation. It should look elegant and a bit traditional, with our photos and music. Guests should be able to say if they are coming. We need it in English and Hindi.',
  },
  // Business and marketing (14..17)
  {
    label: 'Restaurant menu and ordering',
    text: 'We own a small restaurant and want a website with our menu and online ordering for delivery. It should look warm and welcoming. We deliver within 5 km. Maybe add table booking later. We want it ready before Diwali.',
  },
  {
    label: 'Salon Instagram manager',
    text: 'I need someone to manage Instagram for my hair salon. The posts should look stylish and bring in more bookings. Maybe 3 posts a week plus stories. Budget is ₹15,000 a month.',
  },
  {
    label: 'Startup logo and branding',
    text: 'We’re launching an organic tea startup and need a logo and brand identity. It should feel fresh and premium. We also need packaging for 3 products. Launch is in April.',
  },
  {
    label: 'SEO for a dental clinic',
    text: 'Our dental clinic website doesn’t show up on Google. We want more patients from our city. We need SEO and maybe Google Ads too. Results should be visible soon.',
  },
  // Schools and non-profits (18..21)
  {
    label: 'School website',
    text: 'Our school needs a new website with admissions information, a fee structure page and a photo gallery. It should be easy for parents to use. We have 800 students. Admissions open in March.',
  },
  {
    label: 'NGO donation page',
    text: 'We’re an NGO working with street children and need a donation page. It should be simple and emotional, with online payments and receipts. Maybe a newsletter too. We want it before our fundraiser on 5 March.',
  },
  {
    label: 'Coaching class app',
    text: 'I run a coaching institute for class 12 and want an app where students can see the timetable, download notes and take weekly tests. It should be easy to use. We have around 300 students.',
  },
  {
    label: 'Alumni meet registration',
    text: 'We’re organising an alumni meet for our college batch of 2010 on 8 January. We need a registration page, a few posters and a way to collect payments of ₹1,500 per person. Make it nostalgic and fun.',
  },
  // Software and automation (22..25)
  {
    label: 'Shop inventory software',
    text: 'We have a hardware shop and need software to track stock, bills and suppliers. It should be simple enough for my staff. We use Windows computers. Maybe it should send low-stock alerts.',
  },
  {
    label: 'Grocery delivery app',
    text: 'We want a mobile app for our grocery delivery service where customers can order and track their delivery. It should be fast and reliable. iOS and Android both. Budget is about $8,000.',
  },
  {
    label: 'Booking and WhatsApp reminders',
    text: 'We need our website’s booking form connected to Google Calendar and WhatsApp reminders. It should work smoothly. We have an existing WordPress site.',
  },
  {
    label: 'Daily sales automation',
    text: 'I need an automation for our daily sales CSV that produces a summary report automatically. It should be easy for non-technical staff. Maybe also email it every morning.',
  },
  // Creative and content (26..29)
  {
    label: 'Animated explainer video',
    text: 'We need a 60-second animated explainer video for our app. It should be fun and easy to understand, with a voiceover in English. Our brand colours are blue and white. We need it within 2 weeks.',
  },
  {
    label: 'Book cover design',
    text: 'I’m self-publishing a thriller novel and need a book cover. It should look dark and professional, like the bestsellers in the genre. I need ebook and paperback versions. Deadline is 1 February.',
  },
  {
    label: 'Travel blog writer',
    text: 'We need a writer for our travel blog, 8 articles a month, around 1,000 words each. The writing should be engaging and good for SEO. Maybe some photos too.',
  },
  {
    label: 'Podcast editor',
    text: 'I have a weekly podcast and need an editor to clean the audio, add intro music and publish episodes. Episodes are about 40 minutes. The sound should be clean and professional.',
  },
  // Data and research (30..33)
  {
    label: 'Customer survey analysis',
    text: 'We ran a customer survey with 1,200 responses and need someone to analyse it. We want to know what customers like and dislike. Maybe charts for a presentation too.',
  },
  {
    label: 'IPL match data',
    text: 'I need IPL data for the last 5 seasons: match results and top run scorers, in Excel. It’s for a college project.',
  },
  {
    label: 'Café market research',
    text: 'We’re planning to open a café in Pune and need a market research report. We want to know about competitors, prices and customer habits. It needs to be useful for investors.',
  },
  {
    label: 'Laptop price tracking',
    text: 'I need laptop price data from three e-commerce sites collected every week and saved in a Google Sheet. It has to be accurate and cover around 500 models.',
  },
];

const GROUP_DEFS: Array<[string, number, number]> = [
  ['Everyday requests', 0, 6],
  ['Freelance projects', 6, 13],
  ['Events', 13, 14],
  ['Business and marketing', 14, 18],
  ['Schools and non-profits', 18, 22],
  ['Software and automation', 22, 26],
  ['Creative and content', 26, 30],
  ['Data and research', 30, 34],
];

export const SAMPLE_GROUPS: SampleGroup[] = GROUP_DEFS.map(([name, start, end]) => ({
  name,
  items: RAW_SAMPLES.slice(start, end).map((item, offset) => ({
    id: `sample-${start + offset}`,
    label: item.label,
    category: name,
    text: item.text,
  })),
}));

export const ALL_SAMPLES: SampleItem[] = SAMPLE_GROUPS.flatMap((g) => g.items);
