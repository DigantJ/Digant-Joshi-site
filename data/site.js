// All the text on the site lives here. Edit this file to change content.

export const profile = {
  name: 'Digant Joshi',
  role: 'Automation and AI builder',
  email: 'digantjoshi27@gmail.com',
  linkedin: 'https://www.linkedin.com/in/digant-joshi-737784250',
  github: 'https://github.com/DigantJ',
  resume: '/resume.pdf',
  url: 'https://digantjoshi.in',
}

export const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Case studies', href: '#case-studies' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const intro =
  'I turn repetitive work into automations that run themselves. Automation, AI and product thinking, as a technical partner for small businesses and teams.'

export const statement =
  'I don’t just run reports. I find the repetitive work inside a business and turn it into automations, dashboards and numbers people can act on.'

export const outro = [
  'And still working on plenty more.',
  'Always learning new technologies, building new things, and freelancing along the way.',
]

export const stats = [
  { value: '9.30', label: 'CGPA, B.Tech CSE, SRM' },
  { value: '3', label: 'dashboards used by 20 to 25 people' },
  { value: '4', label: 'reports and presentations delivered' },
  { value: '1', label: 'Indian patent application, filed and published' },
]

// Cards in the "Selected work" rail. `href` points at a case study id below.
export const workCards = [
  {
    href: '#cs-1',
    color: '#ffb86b',
    wide: true,
    title: 'Pharmacy refill reminders',
    tag: 'Automation',
    visual: { type: 'workflow', diagram: 'pharmacy', label: 'n8n workflow canvas for the pharmacy refill reminder automation' },
  },
  {
    href: '#cs-2',
    color: '#6fe0c8',
    wide: true,
    title: 'Cement pipe quotes',
    tag: 'Automation',
    visual: { type: 'workflow', diagram: 'cement', label: 'n8n workflow canvas for the cement pipe quote automation' },
  },
  {
    href: '#cs-6',
    color: '#c6e86f',
    wide: true,
    title: 'Promise-to-pay assistant',
    tag: 'AI automation',
    visual: { type: 'workflow', diagram: 'promise', label: 'n8n workflow canvas for the promise-to-pay assistant' },
  },
  {
    href: '#cs-3',
    color: '#b9a4ff',
    title: 'Hyperspectral analysis device',
    tag: 'Patent application',
    visual: { type: 'text', heading: 'Dual-branch hyperspectral device', sub: 'Indian patent application, published 2026' },
  },
  {
    href: '#cs-4',
    color: '#ff8f7a',
    title: 'TradingBot Pro',
    tag: 'Product',
    visual: { type: 'image', src: '/images/tradingbot-closeup.webp', width: 410, height: 848, alt: 'TradingBot Pro panel on TradingView' },
  },
  {
    href: '#cs-5',
    color: '#7cc4ff',
    title: 'Book Scraper and Viewer',
    tag: 'Data',
    visual: { type: 'image', src: '/images/book-search.webp', width: 1400, height: 476, alt: 'Book Scraper app showing a search result' },
  },
]

// Case studies. `media` decides what shows on the right-hand side.
export const caseStudies = [
  {
    id: 'cs-1',
    num: '01',
    kind: 'Automation',
    title: 'Pharmacy refill reminders',
    question: 'How do you remind patients to refill without ever giving medical advice?',
    details: [
      ['Problem', 'Patients forget refills and low stock gets noticed too late.'],
      ['Built', 'A daily workflow checks each refill date, queues a WhatsApp reminder, and sends the owner one low stock summary with supplier names. Messages never include dosage advice and point to the doctor.'],
      ['Stack', 'n8n, WhatsApp Cloud API, JavaScript'],
    ],
    links: [{ label: 'Workflow JSON', href: 'https://github.com/DigantJ/n8n-automations', external: true }],
    media: {
      type: 'workflow',
      diagram: 'pharmacy',
      screenshot: '/n8n-pharmacy.png',
      screenshotAlt: 'Screenshot of the pharmacy workflow in n8n',
      label: 'n8n workflow canvas for the pharmacy refill reminder automation',
      caption: 'Workflow canvas in n8n. Dashed nodes are inactive.',
    },
  },
  {
    id: 'cs-2',
    num: '02',
    kind: 'Automation',
    title: 'Cement pipe quotes',
    question: 'How do you quote in seconds without letting a wrong price reach a customer?',
    details: [
      ['Problem', 'Quotes were made by hand from rate lists, which is slow and easy to get wrong.'],
      ['Built', 'An enquiry webhook calculates price, volume discount, transport per truck and GST, builds the quote, then pauses until the owner approves it by email. Only then does it go to the customer on WhatsApp.'],
      ['Stack', 'n8n, Webhook, Email (SMTP), WhatsApp Cloud API'],
    ],
    links: [{ label: 'Workflow JSON', href: 'https://github.com/DigantJ/n8n-automations', external: true }],
    media: {
      type: 'workflow',
      diagram: 'cement',
      screenshot: '/n8n-cement.png',
      screenshotAlt: 'Screenshot of the cement quote workflow in n8n',
      label: 'n8n workflow canvas for the cement pipe quote automation',
      caption: 'Workflow canvas in n8n. Dashed nodes are inactive.',
    },
  },
  {
    id: 'cs-6',
    num: '03',
    kind: 'AI automation',
    title: 'Promise-to-pay assistant',
    question: 'How do you let AI read a customer’s reply without letting it decide anything about money?',
    details: [
      ['Problem', 'Chasing unpaid invoices means reading every reply, which can come in English, Hindi or Hinglish, noting what was promised and remembering to follow up.'],
      ['Built', 'A webhook receives each reply. Claude only sorts it into promise, already paid, dispute, stop or unclear, and returns a date. Plain code makes the call: it acts only when confidence is high and the promised date is within 30 days. Partial payments and vague dates go to the owner, “already paid” is checked rather than trusted, and a request to stop ends the reminders. Every morning at 9 it builds a digest of the cases that need the owner.'],
      ['Stack', 'n8n, Claude API (Haiku), Webhook, JavaScript'],
    ],
    links: [{ label: 'Workflow JSON', href: '/workflows/promise-to-pay.json', external: true }],
    media: {
      type: 'workflow',
      diagram: 'promise',
      label: 'n8n workflow canvas for the promise-to-pay assistant',
      caption: 'Workflow canvas in n8n. Top: handling replies. Bottom: the morning digest.',
    },
  },
  {
    id: 'cs-3',
    num: '04',
    kind: 'Research and patent application',
    title: 'Dual-branch hyperspectral device',
    question: 'How do you analyse hyperspectral images at the edge, in near real time, without losing spatial detail?',
    details: [
      ['Problem', 'Portable hyperspectral tools often trade spectral accuracy against spatial detail, or depend on external processing.'],
      ['Built', "An optoelectronic device with two parallel branches. One applies spectral transformer encoding to each pixel's spectrum. The other treats the image as a graph and uses graph attention to sharpen edges and reduce noise. Their outputs are combined to classify materials."],
      ['Context', 'My B.Tech major project at SRM Institute of Science and Technology.'],
    ],
    links: [{ label: 'View the publication', href: '/patent-publication.pdf', external: true }],
    media: {
      type: 'facts',
      // Text inside **double asterisks** is shown in bold.
      facts: [
        'Indian patent application **No. 202641049638**, published (A1)',
        'Filed 18 April 2026, published 1 May 2026 (Journal 18/2026)',
        '**First named inventor**, with Yash Kumar Singh, Piyush Pal and Dr. D. Deva Hema',
        'Applicant: SRM Institute of Science and Technology and the inventors',
      ],
    },
  },
  {
    id: 'cs-4',
    num: '05',
    kind: 'Product',
    title: 'TradingBot Pro',
    question: 'How do you show options chain data without making a trader leave the chart?',
    details: [
      ['Problem', 'Traders keep switching between the chart and a separate options chain to judge what the market is doing.'],
      ['Built', 'A Chrome extension that adds a panel on top of TradingView. It shows the spot price, max pain and days to expiry, a 5-minute candle signal with buy and sell scores, and a volume check. It lists call and put strikes (in, at and out of the money) with volume and price, and a volume bias bar compares call and put activity.'],
      ['Stack', 'JavaScript, Chrome extension'],
      ['Note', 'It displays data for analysis. It is not financial advice.'],
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/DigantJ/Tradingbot', external: true }],
    media: {
      type: 'shots',
      shots: [
        { src: '/images/tradingbot-panel.webp', width: 1400, height: 844, alt: 'TradingBot Pro panel over a Nifty 50 chart on TradingView during live market hours', caption: 'The panel on top of a live TradingView chart' },
        { src: '/images/tradingbot-closeup.webp', width: 410, height: 848, narrow: true, alt: 'Close-up of TradingBot Pro showing call and put sides, mean volume and the volume bias bar', caption: 'Call and put sides by strike, with the volume bias bar' },
      ],
    },
  },
  {
    id: 'cs-5',
    num: '06',
    kind: 'Data',
    title: 'Book Scraper and Viewer',
    question: 'How do you turn raw web pages into something people can search and use?',
    details: [
      ['Problem', 'Book details are spread across many store pages, and the prices are in pounds.'],
      ['Built', "A scraper collects each book's title, price, rating and availability, converts the price to rupees using a live exchange rate, and shows 100 books in a searchable table with a CSV download."],
      ['Stack', 'Python, MySQL, Streamlit'],
    ],
    links: [
      { label: 'Open the live app', href: 'https://bookscraper-smsop7gopkpvhu8nm5wusl.streamlit.app/', external: true },
      { label: 'GitHub', href: 'https://github.com/DigantJ/BookScraper', external: true },
    ],
    media: {
      type: 'shots',
      shots: [
        { src: '/images/book-list.webp', width: 1400, height: 619, alt: 'Book Scraper app showing 100 books with prices in pounds and rupees, availability and rating', caption: 'All 100 books, with prices in pounds and rupees' },
        { src: '/images/book-search.webp', width: 1400, height: 476, alt: 'Book Scraper app after searching for one title, with a Download CSV button', caption: 'Search by title, and download the results as CSV' },
      ],
    },
  },
]

export const experience = [
  {
    dates: 'Aug 2026 to present',
    title: 'Freelance Automation Developer',
    summary: 'Building n8n automations for paying clients, including WhatsApp reminders, automatic quotes and owner approval flows.',
  },
  {
    dates: 'Mar to Aug 2026',
    title: 'Business and Growth Analyst Intern, Talentronaut',
    bullets: [
      'Tracked metrics across 3 concurrent client projects and researched 3 client industries.',
      'Built 3 Power BI and Excel dashboards, refreshed weekly and used by 20 to 25 people.',
      'Delivered 4 reports and presentations to leadership, project teams and clients.',
    ],
  },
  {
    dates: 'Dec 2025 to Jan 2026',
    title: 'Marketing Intern, Tanayanand Private Limited',
    bullets: [
      'Supported marketing initiatives and documentation for the ASHVA20, an electric baggage and cargo puller with 35 tons of pulling capacity.',
      'Took part in WINGS INDIA 2026 and explained the product to airport and ground-handling professionals.',
      'Received a letter of appreciation from the Managing Director.',
    ],
  },
  {
    dates: '2022 to 2026',
    title: 'B.Tech CSE, SRM Institute of Science and Technology',
    summary: 'CGPA 9.30 (SGPA 10.0 in the final semester).',
  },
]

export const certGroups = [
  {
    heading: 'AI and automation',
    items: [
      { name: 'Oracle Generative AI Professional', type: 'Certification', issuer: 'Oracle | 2025' },
      { name: 'Building with the Claude API', type: 'Course, 67 lessons and 8 quizzes', issuer: 'Anthropic | Dec 2026' },
      { name: 'Claude Code 101', type: 'Course, 12 lessons and 1 quiz', issuer: 'Anthropic | Dec 2026' },
      { name: 'AI Fluency: Framework and foundations', type: 'Course, 14 lessons and 1 quiz', issuer: 'Anthropic | Dec 2026' },
      { name: 'Claude 101', type: 'Course', issuer: 'Anthropic | Dec 2026' },
      { name: 'Artificial Intelligence and Business Strategy', type: 'Course', issuer: 'LinkedIn Learning | 2025' },
    ],
  },
  {
    heading: 'Data and analytics',
    items: [
      { name: 'Data Science and Analytics', type: 'Course', issuer: 'HP LIFE | 2026' },
      { name: 'Data Analytics and Visualization', type: 'Job simulation', issuer: 'Deloitte | 2024' },
    ],
  },
]
