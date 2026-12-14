// Static site generator for divyan's portfolio. Edit CONFIG or the page content below, then: node build.js
const fs = require('fs');
const path = require('path');

const CONFIG = {
  // The one address search engines should index (canonical links, sitemap, structured data).
  // Every copy of the site (Cloudflare, Vercel) points here. A SITE_URL build variable overrides it.
  siteUrl: process.env.SITE_URL || 'https://buildwithdivyan.com',
  email: 'contact@buildwithdivyan.com',
  whatsapp: '',   // e.g. '919876543210' (country code, no +) adds WhatsApp buttons
  googleVerification: '', // Search Console HTML-tag token
  linkedin: 'https://www.linkedin.com/in/h-divyan/',
  instagram: 'https://www.instagram.com/aiwithdivyan',
  updated: '2026-12-14',
};

const OUT = path.join(__dirname, 'site');
const url = p => CONFIG.siteUrl + p;
const CSS = fs.readFileSync(path.join(OUT, 'style.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').replace(/\n+/g, '\n');
const PERSON = { '@id': url('/#divyan') };
const AREA = ['United States', 'United Kingdom', 'Worldwide'];

const ext = (href, text, cls = '') => `<a${cls ? ` class="${cls}"` : ''} href="${href}" target="_blank" rel="noopener">${text}</a>`;

// A ready-to-send draft: the visitor only adds their details and presses send.
const MAIL_SUBJECT = encodeURIComponent('Project enquiry');
const MAIL_BODY = encodeURIComponent('Hi Divyan,\r\n\r\nMy business:\r\nWhat I need help with:\r\nTimeline:\r\n\r\nThanks,\r\n');
const MAILTO = `mailto:${CONFIG.email}?subject=${MAIL_SUBJECT}&amp;body=${MAIL_BODY}`;

// The address in plain text, plus webmail links for visitors with no mail app set up.
function emailLine() {
  if (!CONFIG.email) return '';
  const to = encodeURIComponent(CONFIG.email);
  const gmail = `https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${to}&amp;su=${MAIL_SUBJECT}&amp;body=${MAIL_BODY}`;
  const outlook = `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&amp;subject=${MAIL_SUBJECT}&amp;body=${MAIL_BODY}`;
  return `<p class="mail-line">Or email <a href="${MAILTO}" data-copy="${CONFIG.email}">${CONFIG.email}</a><br>Write it in ${ext(gmail, 'Gmail')} or ${ext(outlook, 'Outlook')}</p>`;
}

function contactButtons() {
  const list = [];
  if (CONFIG.email) list.push(`<a class="btn" href="${MAILTO}" data-copy="${CONFIG.email}">Email me</a>`);
  if (CONFIG.whatsapp) list.push(ext(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent('Hi Divyan, I have a project.')}`, 'WhatsApp me', 'btn ghost'));
  list.push(ext(CONFIG.linkedin, 'Message on LinkedIn', 'btn ghost'));
  list.push(ext(CONFIG.instagram, 'DM on Instagram', 'btn ghost'));
  return `<div class="actions">${list.join('')}</div>${emailLine()}<p class="copied" role="status"></p>`;
}

// ---------- proof behind the sales claims (published research, not promises) ----------
const SRC = {
  speed: ['Deloitte and Google, Milliseconds Make Millions', 'https://web.dev/case-studies/milliseconds-make-millions'],
  bounce: ['Google, The need for mobile speed, 2016', 'https://blog.google/products/admanager/the-need-for-mobile-speed/'],
  leads: ['Harvard Business Review, The Short Life of Online Sales Leads, 2011', 'https://hbr.org/2011/03/the-short-life-of-online-sales-leads'],
};
const cite = k => `<cite>Source: ${ext(SRC[k][1], SRC[k][0])}</cite>`;

const OFFERS = [
  { do: 'I can build websites that take bookings online', stat: 'Online', means: 'booking on a fast, mobile-friendly website.', easier: 'Customers can pick a time without calling or waiting for a reply.', link: ['/freelance-web-developer/', 'Website development'] },
  { do: 'I can automate lead follow-up for every form enquiry', stat: 'Instant', means: 'automatic replies, with your booking link and every lead saved in one place.', easier: 'People hear back right away, even while you’re busy or asleep.', link: ['/lead-follow-up-automation/', 'Lead follow-up automation'] },
  { do: 'I can put an AI chatbot on your website or chat', stat: '24/7', means: 'answers to common questions about price, hours and services, with a hand-off to you when needed.', easier: 'You spend less time typing the same replies.', link: ['/ai-chatbot-for-small-business/', 'AI chatbots'] },
  { do: 'I can set up AI automation for your routine work', stat: 'Auto', means: 'quotes, reminders, reports and data entry between the tools you use.', easier: 'You get more time for your customers and your business.', link: ['/ai-automation-services/', 'AI automation services'] },
];

const offerList = () => `<div class="offers">${OFFERS.map(o => `
<article class="offer" data-reveal>
  <h3>${o.do}</h3>
  <p class="impact"><b>${o.stat}</b> <span>${o.means}</span></p>
  <p class="easier"><strong>For you:</strong> ${o.easier} <a href="${o.link[0]}">${o.link[1]}</a></p>
</article>`).join('')}</div>`;

const calculator = `
<form class="calc" data-reveal onsubmit="return false">
  <h3>What is manual work costing you?</h3>
  <label>Hours a week on repetitive tasks <input id="h" type="number" min="0" max="168" value="10" inputmode="numeric"></label>
  <label>What an hour of that time is worth (USD) <input id="r" type="number" min="0" value="25" inputmode="numeric"></label>
  <p class="total">About <output id="t">$12,000</output> a year</p>
  <p class="note">Your own numbers, over 48 working weeks. Automation rarely removes all of it, so treat this as the size of the problem.</p>
</form>
<script>
(()=>{const h=document.getElementById('h'),r=document.getElementById('r'),t=document.getElementById('t');
const f=()=>{t.textContent='$'+Math.round(Math.max(0,h.value||0)*Math.max(0,r.value||0)*48).toLocaleString('en-US')};
h.addEventListener('input',f);r.addEventListener('input',f);f()})();
</script>`;

const WORK = [
  {
    slug: 'albert-digital-alchemy', name: 'Albert Digital Alchemy', live: 'https://albertdigitalalchemy.in/',
    kind: 'Business website', tag: 'A digital marketing agency',
    alt: 'Albert Digital Alchemy website home page, a dark purple digital marketing agency site',
    title: 'Digital Marketing Agency Website Case Study | Divyan H',
    desc: 'Case study: a business website for Albert Digital Alchemy, a digital marketing agency, with service sections, blog, clear enquiry paths and on-page SEO.',
    brief: 'A marketing brand has to look like it can market itself. The site needs to explain several services clearly and turn a visitor into an enquiry.',
    built: [
      'A single clear path from hero to services to contact, with a “Get Started” button that stays in reach.',
      'Sections for SEO and AI SEO, social media, Google and Meta ads, branding, web development and website optimisation.',
      'Tap-to-call numbers, email links and an on-site assistant for quick questions.',
      'Page title, meta description, headings and social sharing tags written around the searches the agency targets.',
    ],
  },
  {
    slug: 'messed-up-game', name: 'MESSED UP', live: 'https://messed-up-game.vercel.app/',
    kind: 'Web app and game', tag: 'A retro pixel maze game with real game AI',
    alt: 'MESSED UP retro pixel art web game title screen with daily run, leaderboard and hostel mess menu',
    title: 'Browser Game with AI Enemies, TypeScript Project | Divyan H',
    desc: 'Case study: MESSED UP, a retro pixel-art web game built with TypeScript and HTML Canvas, with A* enemy AI, Google sign-in, daily runs, streaks and a leaderboard.',
    brief: 'Show how classic game AI works, in a game people would actually replay. The setting: surviving a week in a hostel mess.',
    built: [
      'Procedurally generated mazes drawn on HTML Canvas, written in TypeScript.',
      'Enemies that chase, ambush and wander, using A* pathfinding and finite state machines.',
      'Google sign-in, a ranked daily run, streaks and a leaderboard, plus an open practice mode.',
      'An “AI Lab” screen that visualises how the enemies decide, and an installable app option.',
    ],
  },
  {
    slug: 'mohamad-suhail-portfolio', name: 'Mohamad Suhail, BIM Modeler', live: 'https://mohamad-suhail-portfolio.vercel.app/',
    kind: 'Portfolio website', tag: 'A mechanical BIM modeler with UAE and Saudi project work',
    alt: 'Mohamad Suhail portfolio website designed as an architect’s drafting desk with drawing sheets',
    title: 'Portfolio Website for a BIM Engineer | Divyan H',
    desc: 'Case study: a personal portfolio website for a mechanical BIM modeler, designed as a drafting desk of drawing sheets with projects, tools, CV download and contact.',
    brief: 'Recruiters skim. An engineer’s portfolio has to show projects, tools and level of detail quickly, and feel like it belongs to that trade.',
    built: [
      'A drafting-desk concept: every section is a numbered drawing sheet, with a title block, ruler and stamp.',
      'A project register covering Dubai and Saudi Arabia work, with a gallery of model captures.',
      'A spec card that puts LOD levels, regions and software on the first screen.',
      'CV download, email and call buttons so a recruiter can act from any point.',
    ],
  },
];

const img = (slug, alt, eager) => `<img src="/assets/${slug}-720.webp" srcset="/assets/${slug}-720.webp 720w, /assets/${slug}-1280.webp 1280w" sizes="(max-width: 800px) calc(100vw - 40px), 640px" width="1280" height="800" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;

const workList = () => `<div class="works">${WORK.map(w => `
<article class="work" data-reveal>
  <a class="shot" href="/work/${w.slug}/">${img(w.slug, w.alt)}</a>
  <div class="work-text">
    <p class="meta">${w.kind}</p>
    <h3><a href="/work/${w.slug}/">${w.name}</a></h3>
    <p>${w.tag}.</p>
    <p class="links"><a href="/work/${w.slug}/">Read the case study<span class="sr"> of ${w.name}</span></a>${ext(w.live, 'Visit live site<span class="sr"> of ' + w.name + '</span> ↗')}</p>
  </div>
</article>`).join('')}</div>`;

const faqBlock = faqs => `<div class="faq" data-reveal>${faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const faqSchema = faqs => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
const serviceSchema = (name, p) => ({ '@type': 'Service', name, serviceType: name, url: url(p), provider: PERSON, areaServed: AREA });
const list = items => `<ul>${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

const ctaSection = (h = 'Where is your business losing time or leads?') => `
<section class="cta" id="contact"><div class="wrap">
  <h2>${h}</h2>
  <p>Tell me what your business does and what eats your week. I’ll reply with what I would build or automate, then a written scope and price.</p>
  ${contactButtons()}
</div></section>`;

// ---------- pages ----------
const pages = [];
const add = p => pages.push(p);

const homeFaqs = [
  ['Do you work with clients in the US, UK, Europe and elsewhere?', 'Yes. I work remotely with clients worldwide, over email and video calls at times we agree in advance.'],
  ['How much does a project cost?', 'It depends on the pages, features and tools to connect. You get a written scope and price before any work starts.'],
  ['What can you automate?', 'Lead replies, booking, CRM updates, reminders, reports, data entry and answers to repeat questions, using AI where it helps and plain rules where that is safer.'],
  ['Who owns what you build?', 'You do. Domains, code, workflows and accounts are set up in your name or handed over to you.'],
  ['Do I need technical knowledge?', 'No. You explain the problem in your own words. I handle the build and show you how to use it.'],
];

add({
  path: '/', priority: '1.0',
  title: 'Freelance Web & AI Developer | Divyan H',
  desc: 'Freelance web and AI developer: booking websites, lead follow-up automation, AI chatbots and AI automation for small businesses. Working worldwide.',
  schema: [faqSchema(homeFaqs), serviceSchema('Web development and AI automation', '/')],
  body: `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <h1 class="rise"><span class="w" style="--i:0"><span>Freelance</span></span> <span class="w" style="--i:1"><span>Web</span></span> <span class="w" style="--i:2"><span>&amp;</span></span> <span class="w" style="--i:3"><span>AI</span></span> <span class="w" style="--i:4"><span>Developer</span></span></h1>
      <p class="lead">I’m Divyan H. I build websites and AI automations that bring you more enquiries, answer them faster and take busywork off your plate.</p>
      <div class="actions"><a class="btn" href="#contact">Start a project</a><a class="btn ghost" href="#value">How I help your business</a></div>
    </div>
    <div class="me">
      <span class="giant" aria-hidden="true">DIVYAN</span>
      <img src="/assets/divyan-h-900.webp" srcset="/assets/divyan-h-560.webp 560w, /assets/divyan-h-660.webp 660w, /assets/divyan-h-900.webp 900w" sizes="(max-width: 800px) calc(100vw - 40px), 580px" width="900" height="900" alt="Divyan H, freelance web and AI developer, in glasses and a black blazer" fetchpriority="high">
    </div>
  </div>
</section>

<div class="marquee" aria-hidden="true"><div>${Array(4).fill('<span>Booking websites</span><span>Lead follow-up automation</span><span>AI chatbots</span><span>AI agents</span><span>Workflow automation</span>').join('')}</div></div>

<section id="value"><div class="wrap">
  <h2 data-reveal>What I can do for your business</h2>
  <p class="intro">Slow replies, missed bookings and manual work cost you time and customers. Here is what I can build to help.</p>
  ${offerList()}
</div></section>

<section class="band"><div class="wrap split">
  <div><h2>And for your week</h2><p>Put in your own numbers and see what repetitive work is costing before we even talk.</p></div>
  ${calculator}
</div></section>

<section id="work"><div class="wrap">
  <h2 data-reveal>My work you can open right now</h2>
  <p class="intro">Three live projects: a business site, a web app and a portfolio.</p>
  ${workList()}
</div></section>

<section class="band"><div class="wrap">
  <h2>Services</h2>
  <div class="services" data-stagger>
    <div><h3>AI automation</h3><p>Connect your forms, inbox, calendar, CRM and sheets so routine work runs itself. <a href="/ai-automation-services/">AI automation services</a></p></div>
    <div><h3>AI agents and chatbots</h3><p>Assistants that answer customers or carry out multi-step tasks, with a person in charge. <a href="/ai-agent-development/">AI agent development</a></p></div>
    <div><h3>Websites and web apps</h3><p>Business sites, landing pages, sign-in, dashboards and more. <a href="/freelance-web-developer/">Freelance web developer</a></p></div>
  </div>
</div></section>

<section><div class="wrap split">
  <div><h2>How a project runs</h2></div>
  <ol class="steps" data-stagger>
    <li><h3>Find the leak</h3><p>You show me how a customer reaches you today and where time goes.</p></li>
    <li><h3>Scope</h3><p>You get the plan, timeline and price in writing.</p></li>
    <li><h3>Build</h3><p>You test a working preview early and comment on the real thing.</p></li>
    <li><h3>Launch and hand over</h3><p>It goes live in your accounts, with a short guide for you and your team.</p></li>
  </ol>
</div></section>

<section class="band"><div class="wrap split">
  <div data-reveal><h2>Why trust me with it</h2><p><a href="/about/">More about me</a> · ${ext(CONFIG.linkedin, 'Check my LinkedIn ↗')}</p></div>
  <div class="trust" data-reveal>
    <p class="big">I’m good at turning slow, manual work into systems that run themselves.</p>
    <p>I build the website that brings people in and the AI automation that looks after them once they arrive. One person, both halves, so nothing gets lost between your web designer and your tech guy.</p>
    <p>My aim is simple: save you hours every week and help your business make more money. If a tool or an idea won’t do that, I’ll tell you before you pay for it.</p>
    <p>You talk directly to me, you see working previews early, and everything I build is yours.</p>
  </div>
</div></section>

<section><div class="wrap split">
  <div><h2>Questions clients ask</h2></div>
  ${faqBlock(homeFaqs)}
</div></section>
${ctaSection()}`,
});

function textPage({ path: p, title, desc, h1, lead, crumb, body, schema = [], cta, priority = '0.8' }) {
  add({
    path: p, title, desc, priority,
    schema: [...schema, { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: url('/') },
      { '@type': 'ListItem', position: 2, name: crumb, item: url(p) }] }],
    body: `
<section class="pagehead"><div class="wrap narrow">
  <p class="crumbs"><a href="/">Home</a> / ${crumb}</p>
  <h1>${h1}</h1>
  <p class="lead">${lead}</p>
</div></section>
<section class="prose"><div class="wrap narrow">${body}</div></section>
${ctaSection(cta)}`,
  });
}

function servicePage({ path: p, crumb, title, desc, h1, lead, serviceName, faqs, body, cta }) {
  textPage({ path: p, crumb, title, desc, h1, lead, cta, priority: '0.9',
    schema: [serviceSchema(serviceName, p), faqSchema(faqs)],
    body: `${body}<h2>Questions</h2>${faqBlock(faqs)}` });
}

servicePage({
  path: '/ai-automation-services/', crumb: 'AI automation', serviceName: 'AI automation services',
  title: 'AI Automation Services for Small Business | Divyan H',
  desc: 'AI automation services from a freelance AI automation consultant: lead replies, CRM updates, booking, reports and data entry, built around the tools you use.',
  h1: 'AI automation services for small businesses',
  lead: 'Work with one AI automation consultant who maps your process, builds the automation and hands it over to you.',
  cta: 'Which task do you want off your plate?',
  body: `
<h2>What I automate</h2>
${list(['<b>Leads:</b> capture, instant reply, qualification and follow-up.', '<b>Bookings:</b> scheduling, confirmations and reminders.', '<b>Admin:</b> moving data between forms, email, spreadsheets and your CRM.', '<b>Reporting:</b> weekly numbers collected and summarised for you.', '<b>Documents:</b> drafting quotes and replies for you to approve.'])}
<h2>How I keep it safe</h2>
${list(['Anything sensitive, such as money or a message to an important client, waits for your approval.', 'Plain rules are used where they are more reliable than AI.', 'You get a log of what ran, and a way to switch it off.'])}
<h2>Is it worth it?</h2>
<p>Count the hours your team spends on the task each week and multiply by what an hour is worth. Use the <a href="/#value">calculator and examples on the home page</a>. If the sum is small, I will tell you not to automate it.</p>`,
  faqs: [
    ['Which tools can you connect?', 'Most tools with an API or a webhook, including common CRMs, calendars, spreadsheets, email and messaging apps. We confirm yours during scoping.'],
    ['Do I need to change my software?', 'Usually not. The aim is to connect what you already use.'],
    ['What are the running costs?', 'AI model usage and any automation platform are billed by those providers. I estimate them in the scope so there are no surprises.'],
  ],
});

servicePage({
  path: '/lead-follow-up-automation/', crumb: 'Lead follow-up', serviceName: 'Lead follow-up automation',
  title: 'Lead Follow-Up Automation for Small Business | Divyan H',
  desc: 'Lead follow-up automation that replies to new enquiries in minutes, books calls and updates your CRM, so fewer leads go cold while you are busy.',
  h1: 'Lead follow-up automation',
  lead: 'Reply to every enquiry while it is still warm, without watching your inbox all day.',
  cta: 'How fast do your leads get a reply today?',
  body: `
<h2>Why speed matters</h2>
<p>In a Harvard Business Review study, firms that tried to contact a web lead within an hour were nearly seven times as likely to qualify it as those that tried even an hour later.</p>
<p>${cite('leads')}</p>
<h2>A typical flow</h2>
<ol>
  <li>Someone fills in your form, emails or messages you.</li>
  <li>They get an immediate, personal reply with the next step.</li>
  <li>The enquiry is scored and saved to your CRM or sheet.</li>
  <li>Good leads get a booking link, and you get an alert.</li>
  <li>If they go quiet, polite reminders follow, and stop when they reply.</li>
</ol>`,
  faqs: [
    ['Will it sound like a robot?', 'You approve the wording and tone. AI can adapt each reply to what the person asked, and you can require approval before anything is sent.'],
    ['Does it work without a CRM?', 'Yes. A spreadsheet is enough to start.'],
  ],
});

servicePage({
  path: '/ai-chatbot-for-small-business/', crumb: 'AI chatbots', serviceName: 'AI chatbot development',
  title: 'AI Chatbot for Small Business: Custom Built | Divyan H',
  desc: 'A custom AI chatbot for small business websites that answers common questions, captures leads and hands over to you. AI chatbot development by a freelancer.',
  h1: 'AI chatbot for your small business',
  lead: 'A website assistant that knows your services, answers common questions at any hour and passes real buyers to you.',
  cta: 'What do customers ask you again and again?',
  body: `
<h2>What it does</h2>
${list(['Answers from your own information: services, prices, hours and policies.', 'Collects name, contact and need, and sends them to you.', 'Offers a booking link when the visitor is ready.', 'Says it does not know, and hands over, when the answer is not in your material.'])}
<h2>What I need from you</h2>
<p>Your website or documents, the questions you hear most, and where new leads should go.</p>`,
  faqs: [
    ['Will it make things up?', 'AI can be wrong. I limit it to your material, test it with real questions and give it a clear hand-off for anything else.'],
    ['Can it go on my existing website?', 'Yes, on most sites it can be added with a small script.'],
  ],
});

servicePage({
  path: '/ai-agent-development/', crumb: 'AI agents', serviceName: 'AI agent development services',
  title: 'AI Agent Development Services | Hire an AI Developer',
  desc: 'AI agent development services by a freelance AI developer: agents that research, draft, update your tools and report back, with your approval where it counts.',
  h1: 'AI agent development services',
  lead: 'Hire an AI developer to build an agent for one clear job, test it on real cases and keep a person in control.',
  cta: 'What job would you give an agent first?',
  body: `
<h2>Chatbot, automation or agent?</h2>
${list(['A <a href="/ai-chatbot-for-small-business/">chatbot</a> answers questions.', 'An <a href="/ai-automation-services/">automation</a> follows fixed steps.', 'An agent is given a goal and chooses the steps, using the tools you allow.'])}
<p>Many problems need only the first two, and they are cheaper to run. I will say so if that is your case.</p>
<h2>Good first agents</h2>
${list(['Researching a new lead before your call.', 'Triaging a support inbox and drafting replies.', 'Checking data for gaps and errors and reporting them.'])}
<h2>Relevant experience</h2>
${list(['An LLM-based data-quality pipeline in Python, built as an intern at Hexagon.', 'An AI-assisted CRM that enriches records, summarises interactions and drafts outreach, co-built in 2026.', '<a href="/work/messed-up-game/">MESSED UP</a>, a game with pathfinding and state-machine AI.', 'Salesforce Agentforce Specialist certification.'])}`,
  faqs: [
    ['Which AI models do you use?', 'Whichever suits the job and budget. The build can use your own API key so you control spend and data.'],
    ['How do you test an agent?', 'On a set of real examples agreed with you, before it touches anything live.'],
  ],
});

servicePage({
  path: '/freelance-web-developer/', crumb: 'Web development', serviceName: 'Freelance web development',
  title: 'Freelance Web Developer for Small Business | Divyan H',
  desc: 'Hire a freelance web developer for your small business: fast, mobile-first websites, landing pages and web apps built to turn visitors into enquiries.',
  h1: 'Freelance web developer for small businesses',
  lead: 'You deal directly with the person who writes the code, and you get a site built to bring enquiries.',
  cta: 'Need a website that earns its keep?',
  body: `
<h2>What you get</h2>
${list(['A fast, mobile-first design made for your business.', 'Clear calls to action, forms and booking links.', 'Titles, descriptions, structured data and a sitemap for search.', 'Analytics and Search Console set up so you can see what works.', 'Optional <a href="/ai-chatbot-for-small-business/">AI chatbot</a> and <a href="/lead-follow-up-automation/">lead follow-up</a>.'])}
<h2>Why it matters</h2>
<p>A Deloitte and Google study found that a 0.1 second faster mobile site went with 8.4% more retail conversions.</p>
<p>${cite('speed')}</p>
<h2>My work</h2>
<p><a href="/work/albert-digital-alchemy/">Albert Digital Alchemy</a>, a marketing agency site that lays out its services and gives visitors several ways to enquire.</p>
<a class="shot" href="/work/albert-digital-alchemy/">${img('albert-digital-alchemy', WORK[0].alt)}</a>`,
  faqs: [
    ['Can you redesign my existing website?', 'Yes. Send me the link and I will tell you what to keep, what slows it down and what a rebuild would include.'],
    ['Freelancer or agency?', 'An agency suits large teams and many channels at once. A freelancer suits a focused project where you want to talk to the builder.'],
  ],
});

servicePage({
  path: '/portfolio-website-developer/', crumb: 'Portfolio websites', serviceName: 'Portfolio website design and development',
  title: 'Portfolio Website Developer for Professionals | Divyan H',
  desc: 'Personal portfolio website design and development for engineers, designers, creators and students. Custom design, mobile friendly, ready to be found by your name.',
  h1: 'Portfolio website developer',
  lead: 'A personal portfolio website design built around your field, so the person hiring you understands your work in under a minute.',
  cta: 'Want a portfolio of your own?',
  body: `
<h2>What you get</h2>
${list(['A design concept based on your profession, not a shared template.', 'Project pages that explain what you did, with images and links.', 'A layout that works on phones, where many profile links are opened.', 'Title, description, structured data and sitemap set up for searches of your name.', 'CV download and contact buttons.'])}
<h2>An example</h2>
<p>For <a href="/work/mohamad-suhail-portfolio/">Mohamad Suhail, a mechanical BIM modeler</a>, the whole site became a drafting desk: each section is a numbered drawing sheet. It reads like an engineering submittal because that is his world.</p>
<a class="shot" href="/work/mohamad-suhail-portfolio/">${img('mohamad-suhail-portfolio', WORK[2].alt)}</a>`,
  faqs: [
    ['What goes into a personal portfolio website?', 'Who you are, the work you want to be hired for, proof (projects, results, credentials), and one easy way to contact you.'],
    ['What do you need from me?', 'Your resume or LinkedIn, project photos or links, a headshot and two or three sites you like.'],
  ],
});

for (const w of WORK) {
  const others = WORK.filter(o => o !== w).map(o => `<li><a href="/work/${o.slug}/">${o.name}</a>: ${o.tag.toLowerCase()}</li>`).join('');
  textPage({
    path: `/work/${w.slug}/`, crumb: w.name, title: w.title, desc: w.desc, h1: w.name,
    lead: `${w.kind}. ${w.tag}.`, priority: '0.7',
    schema: [{ '@type': 'CreativeWork', name: w.name, description: w.desc, url: url(`/work/${w.slug}/`), sameAs: w.live, image: url(`/assets/${w.slug}-1280.webp`), creator: PERSON }],
    cta: 'Want something like this?',
    body: `
<div class="shot">${img(w.slug, w.alt, true)}</div>
<p class="visit">${ext(w.live, 'Visit the live site ↗', 'btn dark-solid')}</p>
<h2>The brief</h2><p>${w.brief}</p>
<h2>What I built</h2>${list(w.built)}
<h2>More of my work</h2><ul>${others}</ul>`,
  });
}

textPage({
  path: '/about/', crumb: 'About',
  title: 'About Divyan H: Freelance Web & AI Developer',
  desc: 'Divyan H is a freelance web and AI developer, a B.Tech Artificial Intelligence student at SRM, and the creator behind the AI with Divyan explainers.',
  h1: 'About Divyan H',
  lead: 'An AI engineer who would rather build than just study.',
  body: `
<img class="portrait" src="/assets/divyan-h-560.webp" width="560" height="560" alt="Portrait of Divyan H" loading="lazy">
<p>I’m a final-year B.Tech Artificial Intelligence student at SRM Institute of Science and Technology. Alongside coursework I do freelance web development, AI automation projects and data work, because shipping something is the fastest way to understand it.</p>
<p>I also explain AI in simple terms on Instagram as ${ext(CONFIG.instagram, 'AI with Divyan')}.</p>
<h2>Experience</h2>
${list(['Data Analyst Intern, Cuvity (2026 to present)', 'AI and Data Quality Analyst Intern, Hexagon (2025 to 2026)', 'Developer, MedicFood (2025 to 2026)', 'Computer Vision AI Intern, infiniTraq (2025 to 2026)', 'Data Science Intern, D4X (2025)', 'Web Development and Web Administration Intern, Auroville Web Services (2025)', 'AI Intern, Renault Nissan Automotive India (2024)', 'SAP UI5 / Fiori Intern, TRUSPEQ'])}
<h2>Tools I use</h2>
<h3>AI and generative AI</h3>
<p class="chips">${['Large language models', 'AI agents', 'Agentic AI workflows', 'Prompt engineering', 'RAG chatbots', 'LLM API integration', 'Natural language processing', 'Machine learning', 'Deep learning', 'Computer vision', 'TensorFlow', 'scikit-learn', 'OpenCV', 'pandas', 'NumPy', 'Streamlit'].map(t => `<span>${t}</span>`).join(' ')}</p>
<h3>Web and data</h3>
<p class="chips">${['HTML', 'CSS', 'TypeScript', 'Python', 'MySQL', 'Figma', 'Git and GitHub', 'Docker', 'Vercel'].map(t => `<span>${t}</span>`).join(' ')}</p>`,
});

// ---------- layout ----------
const NAV = [['/#value', 'How I help'], ['/ai-automation-services/', 'AI automation'], ['/freelance-web-developer/', 'Websites'], ['/#work', 'My work'], ['/about/', 'About']];
const FOOT = [['/ai-automation-services/', 'AI automation services'], ['/ai-agent-development/', 'AI agent development'], ['/ai-chatbot-for-small-business/', 'AI chatbot for small business'], ['/lead-follow-up-automation/', 'Lead follow-up automation'], ['/freelance-web-developer/', 'Freelance web developer'], ['/portfolio-website-developer/', 'Portfolio websites'], ['/about/', 'About']];
const links = items => items.map(([h, t]) => `<a href="${h}">${t}</a>`).join('');

function layout(p) {
  const canonical = url(p.path);
  const graph = [
    { '@type': 'Person', '@id': url('/#divyan'), name: 'Divyan H', url: url('/'), image: url('/assets/divyan-h-900.webp'), jobTitle: 'Freelance Web & AI Developer',
      email: CONFIG.email ? 'mailto:' + CONFIG.email : undefined,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'SRM Institute of Science and Technology' },
      knowsAbout: ['Web development', 'AI automation', 'AI agents', 'AI chatbots', 'Lead follow-up automation'],
      sameAs: [CONFIG.linkedin, CONFIG.instagram] },
    { '@type': 'WebSite', '@id': url('/#website'), url: url('/'), name: 'Build with Divyan', publisher: PERSON },
    { '@type': p.path === '/about/' ? 'ProfilePage' : 'WebPage', url: canonical, name: p.title, description: p.desc, isPartOf: { '@id': url('/#website') }, about: PERSON, ...(p.path === '/about/' ? { mainEntity: PERSON } : {}) },
    ...p.schema,
  ];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
${CONFIG.googleVerification ? `<meta name="google-site-verification" content="${CONFIG.googleVerification}">\n` : ''}<meta property="og:type" content="website">
<meta property="og:site_name" content="Build with Divyan">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${url('/assets/og.jpg')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0B1A3A">
<link rel="icon" href="/assets/icon.png">
<link rel="apple-touch-icon" href="/assets/icon.png">
<link rel="preload" href="/assets/anton.woff" as="font" type="font/woff" crossorigin>
<link rel="preload" href="/assets/urbanist.woff" as="font" type="font/woff" crossorigin>
<style>${CSS}</style>
<script src="/main.js" defer></script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap">
  <a class="logo" href="/">Build with Divyan</a>
  <nav aria-label="Main">${links(NAV)}<a class="btn small" href="#contact">Hire me</a></nav>
</div></header>
<main id="main">${p.body}
</main>
<footer><div class="wrap">
  <p><b>Build with Divyan</b>, by Divyan H, freelance web and AI developer. Working with clients worldwide.</p>
  <p>${links(FOOT)}${ext(CONFIG.linkedin, 'LinkedIn')}${ext(CONFIG.instagram, 'Instagram')}${CONFIG.email ? `<a href="mailto:${CONFIG.email}">Email</a>` : ''}</p>
</div></footer>
</body>
</html>
`;
}

const write = (rel, text) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };

for (const p of pages) write(path.join(p.path, 'index.html'), layout(p));
write('404.html', layout({ path: '/404', noindex: true, title: 'Page not found | Divyan H', desc: 'This page does not exist.', schema: [],
  body: `<section class="pagehead" id="contact"><div class="wrap narrow"><h1>Page not found</h1><p class="lead">That link doesn’t lead anywhere.</p><div class="actions"><a class="btn" href="/">Go to the home page</a></div></div></section>` }));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `<url><loc>${url(p.path)}</loc><lastmod>${CONFIG.updated}</lastmod><priority>${p.priority || '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`);
write('llms.txt', `# Divyan H\n\n> Freelance web and AI developer building websites, AI automations, AI agents and chatbots for businesses worldwide.\n\n## Pages\n${pages.map(p => `- [${p.title}](${url(p.path)}): ${p.desc}`).join('\n')}\n\n## Contact\n- Email: ${CONFIG.email}\n- LinkedIn: ${CONFIG.linkedin}\n- Instagram: ${CONFIG.instagram}\n`);
fs.writeFileSync(path.join(__dirname, 'vercel.json'), JSON.stringify({ buildCommand: 'node build.js', outputDirectory: 'site', framework: null, trailingSlash: true, headers: [
  { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
  { source: '/(.*)', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }] }] }, null, 2));

// Cloudflare reads response headers from this file (Vercel uses vercel.json above).
write('_headers', '/assets/*\n  Cache-Control: public, max-age=2592000\n\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n');

// ---------- checks ----------
const problems = [];
for (const p of pages) {
  if (p.title.length > 60) problems.push(`${p.path} title ${p.title.length} chars`);
  if (p.desc.length > 165) problems.push(`${p.path} description ${p.desc.length} chars`);
  const html = layout(p);
  if ((html.match(/<h1[ >]/g) || []).length !== 1) problems.push(`${p.path} needs exactly one h1`);
  if (/chennai|velachery|tambaram/i.test(html)) problems.push(`${p.path} still mentions a local place`);
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const target = m[1].endsWith('/') ? m[1] + 'index.html' : m[1];
    if (!fs.existsSync(path.join(OUT, target))) problems.push(`${p.path} broken link ${m[1]}`);
  }
}
console.log(`${pages.length} pages built.`, problems.length ? '\n' + problems.join('\n') : 'No broken links, long titles, h1 problems or local place names.');
if (problems.length) process.exit(1); // a broken page fails the deploy instead of going live
