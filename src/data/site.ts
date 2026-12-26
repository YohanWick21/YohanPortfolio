import legacy from './legacy.json';
import assetmap from './assetmap.json';

type AM = Record<string, { path: string; w: number; h: number }>;
const MAP = assetmap as unknown as AM;
export const A = (old: string) => '/' + MAP[old].path;
export const dims = (old: string) => ({ w: MAP[old].w, h: MAP[old].h });
export const asset = (old: string) => ({ src: A(old), ...dims(old) });

/* ---------- colour accents used across the site ---------- */
export const ACC = ['#C8FF00', '#FF5CAA', '#3DD9FF', '#FFC83D', '#8B5CFF', '#FF6B2C'];
export const accent = (i: number) => ACC[i % ACC.length];

/* ---------- homepage press jobs (DRAFT copy, Yohan to review) ---------- */
export interface Job { name: string; tag: string; img: string; w: number; h: number; href: string; meta: string; brief: string; idea: string; ideate: string; create: string; exec: string; }
const IGV = 'iGV, AIESEC in SLIIT, 2025 to 2026';
const job = (name: string, tag: string, old: string, href: string, meta: string, brief: string, idea: string, ideate: string, create: string, exec: string): Job => ({ name, tag, img: A(old), ...dims(old), href, meta, brief, idea, ideate, create, exec });
const ALL_JOBS: Job[] = [
  job('4 Week GV', 'Attraction', '4 weeks GV v2.png', '/work/igvirnm/', IGV,
    'Get students to apply for the 4 week volunteer programme.', 'Make it feel like a call you have to pick up.',
    'A volunteering trip is a big ask on a feed. A ringing phone is something nobody ignores, so the opportunity arrives as a call from AIESEC in SLIIT.',
    'The phone frame holds the screen and the headline breaks out of it, so "4 week GV" is read first. One question under it carries the emotion.',
    'One action only, Apply now, in AIESEC red with the brand footer locked in. It has to work in two seconds on a phone.'),
  job('Choose Your Impact', 'Attraction', 'Choose your impact v5.png', '/work/igvirnm/', IGV,
    'Show six iGV projects in one post and let people choose.', 'A tear-off flyer. Take the one that is yours.',
    'Six projects in a list is a post nobody reads. A tear-off board turns the list into a choice, and one tab already pulled makes people want to pull theirs.',
    'Each project gets a vertical tab that reads at a glance. A display serif adds warmth against flat red, and the half-torn tab is the only thing that moves.',
    'Everything sits in one soft panel with the brand footer below, so the post stays calm even with six names on it.'),
  job('100 Approvals', 'Milestone', '100 APD V5.png', '/work/igvirnm/', IGV,
    'Mark 100 approvals in term 25.26.', 'Let the number be the poster.',
    'A milestone needs no explaining. The number does the work, so the job is to make it feel earned.',
    'A huge 100 stretched into red rails on a scratched black ground, with the same number in white on top. The hashtag closes it as the campaign tag.',
    'Dark and heavy on purpose, so it stands apart from the bright attraction posts around it in the feed.'),
  job('Hackathon Workspace', 'Event reminder', 'Workspace happening today v3.png', '/work/igvirnm/', IGV,
    'Tell people the hackathon workspace is open today, 12 PM to 3 PM IST.', 'Make time the hero.',
    'The message is urgency, so the object is an alarm clock. Nobody has to read anything to know the clock is running.',
    'A big red clock in the middle, flames and blurred clocks at the edges for heat, and a discount tag as the reason to act now.',
    'Timing and processing time sit in two pill rows, the only text a reader needs to act on.'),
  job('Hackathon Final Day', 'Event push', 'Hackathon Final Day V2.png', '/work/igvirnm/', IGV,
    'Push applications on the last day of the hackathon.', 'Shout it, then say it again.',
    'It is the final day, so the post should sound like a loudspeaker. The word announcement repeats until it fills the frame.',
    'A megaphone breaking out of a card, graffiti type for energy, and a calm card below holding the facts so the noise has somewhere to land.',
    'Processing time and one Apply now button, with a friendly sign-off so the urgency feels warm, not pushy.'),
  job('Christmas LCM', 'Event reminder', 'LCM Happening Tomorrow v6.png', '/work/igvirnm/', IGV,
    'Remind members the Christmas LCM is tomorrow, with venue and time.', 'An advent calendar where the event is the middle square.',
    'The season was the countdown, so a December calendar carries the mood and the event takes the centre cell.',
    'Eight festive icon cells in felt-like textures around one cream cell. Date, venue and time live only in the centre.',
    'Everything a member needs, Methodist Church, Malabe, 3 PM onwards, is in one cell, so nothing has to be hunted for.'),
  job('Blog Team Is Back', 'Recruitment', 'verdentra-blog-team.jpg', '/work/verdentra/', 'Verdentra, 2026',
    'Find writers and reviewers for the relaunched Verdentra blog.', 'Make the call for writers feel like an invitation.',
    'People answer invitations, not job ads. The poster opens with a promise, great ideas deserve to be shared, then shows exactly what a writer would get to write about.',
    'A heavy navy headline with TEAM! in a brush-script green, four topic icons for what the blog covers, and two role cards, Writers and Reviewers, so people can see where they fit.',
    'One clear ask at the bottom, DM or reach out to join, and a LinkedIn note that tells writers their work gets published and tagged.'),
  job('Interns, Unfiltered', 'Employer brand', 'verdentra-interns-akalanka.jpg', '/work/verdentra/', 'Verdentra, 2026',
    'Introduce the interns in their own words.', 'One layout, five voices.',
    'Interns say more about a workplace than a company page can. The post leads with their own quote, and the same layout runs across five people so it reads as a series.',
    'A torn-paper quote card beside the intern’s photo under the headline Interns, Unfiltered, with the key words of each quote picked out in colour so it scans in a second.',
    'Name and role sit under the photo, and an Applications are open pill carries the call to action. In October the five posts drew nearly 90,000 LinkedIn impressions and drove 2,500 website visits.'),
];
/* Five jobs in the press, alternating iGV and Verdentra. */
const PICK = ['4 Week GV', 'Blog Team Is Back', 'Choose Your Impact', 'Interns, Unfiltered', 'Hackathon Workspace'];
export const JOBS: Job[] = PICK.map(n => ALL_JOBS.find(j => j.name === n)!);

/* ---------- projects ---------- */
/* Work order everywhere: Work page, homepage and previous/next links. The first six are the main projects. */
export const MAIN = ['benchmark-3', 'verdentra', 'intellicon-24', 'igvirnm', 'arkive-labs', 'hype-invention'] as const;
export const MORE = ['catalyst', 'nlds', 'goldcoin', 'merch'] as const;
/* Independent strategy project: its own banner on the Work page, not a client case study */
export const ORDER = [...MAIN, 'payhere-strategy', ...MORE] as const;
export type Slug = typeof ORDER[number];
const L: any = legacy;
export const P: Record<string, any> = { ...L.projects };
export const CARDS: Record<string, any> = Object.fromEntries(L.cards.map((c: any) => [c.slug, c]));
CARDS.verdentra = { slug: 'verdentra', category: 'employer content campaign event', img: 'verdentra-cover.jpg', cat: 'Verdentra / Employer Branding', badge: 'Current', src: { src: '/assets/verdentra-interns-cover.webp', w: 1600, h: 1000 },
  title: 'Six Months Building a Brand From the Inside',
  desc: '',
  tags: ['Employer Branding', 'Social Media', 'Internal Comms', 'CSR'] };
/* The page itself is src/pages/work/verdentra.astro, with copy in verdentra.ts */
P.verdentra = { chip: 'Verdentra', year: '2026' };
CARDS['hype-invention'] = { slug: 'hype-invention', category: 'content', cat: 'Hype Invention / SEO, Paid and Email', title: 'Writing for Six Channels at Hype Invention',
  desc: 'SEO landing pages, Google, Meta and LinkedIn ad copy, and email content, for clients in Australia, the UK and the US.',
  tags: ['SEO Content', 'Paid Ad Copy', 'Email'], src: { src: '/assets/hype/hype-cover.webp', w: 1600, h: 1000 } };
P['hype-invention'] = { chip: 'Hype Invention', year: '2024 to 2026' };
CARDS['benchmark-3'] = { slug: 'benchmark-3', category: 'event campaign', cat: 'AIESEC in SLIIT / Event Marketing', title: 'Benchmark 3.0: 600+ Registrations, Target 300',
  desc: 'I led the 18-person committee behind AIESEC in SLIIT’s UI/UX event. We doubled both our registration target and our day 1 attendance target.',
  tags: ['Event Leadership', 'Partnerships', 'Event Marketing'], src: { src: '/assets/benchmark/benchmark-cover.webp', w: 1400, h: 875 } };
P['benchmark-3'] = { chip: 'Benchmark 3.0', year: '2024' };
CARDS['intellicon-24'] = { slug: 'intellicon-24', category: 'event', cat: 'AIESEC in SLIIT / AI, Events and Partnerships', title: 'IntelliCon ’24: 6 Venues, 600+ People',
  desc: 'I helped plan an AI event across six venues, brought in speakers and partners, compered, and ran an AI session for around 300 students.',
  tags: ['Partnerships', 'Community', 'Public Speaking', 'Event Planning'], src: { src: '/assets/intellicon/intellicon-card.webp', w: 1600, h: 1000 } };
P['intellicon-24'] = { chip: 'IntelliCon ’24', year: '2024' };
CARDS['arkive-labs'] = { slug: 'arkive-labs', category: 'branding', cat: 'Arkive Labs / Brand Strategy', title: 'Building Arkive Labs',
  desc: 'Co-founding a creative and technology studio with Akesh: the positioning, the identity, the website and the systems behind it.',
  tags: ['Positioning', 'Brand Identity', 'Website'], src: { src: '/assets/arkive/arkive-card.webp', w: 1200, h: 900 } };
P['payhere-strategy'] = { chip: 'PayHere strategy', year: '2026' };
P['arkive-labs'] = { chip: 'Arkive Labs', year: '2026' };
CARDS.verdentra.tags = ['Employer Branding', 'Social Media', 'Communications', 'Events'];
CARDS.verdentra.desc = 'I run social media and internal comms and lead the events and CSR committees at a cloud, data and AI consultancy. In six months: 350,000+ LinkedIn impressions and 3,500+ new followers.';

/* ---------- other projects: tighter copy, facts only ---------- */
const patch = (slug: string, o: any) => { Object.assign(P[slug], o); if (o.desc) CARDS[slug].desc = o.desc; };
/* The iGV page is src/pages/work/igvirnm.astro, with copy in igv.ts */
CARDS.igvirnm.desc = 'Campaigns that brought foreign volunteers to Sri Lanka through AIESEC in SLIIT: 1,000+ signups, 500+ applications and 100+ approvals.';
patch('nlds', {
  title: 'NLDS Application Design: Case Study',
  desc: 'A five-piece creative application for the NLDS Organising Committee, built to show how I approach a campaign.',
  stats: [{ n: 'NLDS', l: 'AIESEC seminar' }, { n: '5', l: 'Assets created' }, { n: '3', l: 'Platforms' }],
  paras: [
    'The National Leadership Development Seminar (NLDS) is a flagship AIESEC seminar for developing leaders across the country. For my Organising Committee application I designed five creatives that explained my ideas and showed how I approach a campaign.',
    'Each one had to be clear at a glance and still sit inside AIESEC’s brand guidelines.'],
  rows: [{ l: 'Event', v: 'NLDS, AIESEC' }, { l: 'Context', v: 'Organising Committee application' }, { l: 'Assets', v: '5 creatives' }],
  steps: [],
  outcomes: [{ t: 'One visual language', x: 'Five creatives sharing a single look across 3 platforms.' }, { t: 'Inside the brand rules', x: 'Built to AIESEC’s guidelines while still standing out.' }],
});
patch('catalyst', {
  title: 'Catalyst 5.0 Event Marketing: AIESEC in SLIIT',
  desc: 'Marketing direction for a leadership seminar, built on an Avatar: The Last Airbender theme.',
  stats: [{ n: 'Catalyst 5.0', l: 'Leadership seminar' }, { n: '10+', l: 'Assets created' }, { n: '3', l: 'Platforms' }],
  paras: [
    'Catalyst 5.0 is AIESEC in SLIIT’s flagship leadership seminar. As Organising Committee Vice President for Marketing, I led the marketing direction and execution.',
    'The campaign used an Avatar: The Last Airbender theme to give a leadership event a story people wanted to follow, while staying inside AIESEC’s brand guidelines.'],
  rows: [{ l: 'Event', v: 'Catalyst 5.0' }, { l: 'Role', v: 'OC Vice President, Marketing' }, { l: 'Theme', v: 'Avatar: The Last Airbender' }],
  steps: [],
  outcomes: [{ t: 'One theme, every asset', x: '10+ assets across 3 platforms shared the same world.' }, { t: 'Led end to end', x: 'Marketing direction and execution led as OC Vice President.' }],
});
patch('goldcoin', {
  title: 'Corporate Awards Event Design: Gold Coin',
  desc: 'Flyers and email banners for an apparel-industry awards ceremony, designed so the agenda reads at a glance.',
  stats: [{ n: 'Gold Coin', l: 'Awards ceremony' }, { n: '10+', l: 'Assets created' }, { n: '2', l: 'Platforms' }],
  paras: [
    'Flyers, posters and email banners for a large awards ceremony hosted by a leading apparel-industry organisation. The job was to show the prestige of the event while keeping the agenda and announcements easy to read.',
    'Everything had to meet corporate standards and work in print and digital, so hierarchy and consistency came first.'],
  rows: [{ l: 'Event', v: 'Gold Coin Award Ceremony' }, { l: 'Client', v: 'Apparel-industry organisation' }, { l: 'Formats', v: 'Print and digital' }],
  steps: [],
  outcomes: [{ t: 'Clear hierarchy', x: 'Agenda and announcements readable at a glance.' }, { t: 'Print and digital', x: '10+ assets across 2 platforms in one visual identity.' }],
});
patch('merch', {
  title: 'Merchandise Design: AIESEC in SLIIT',
  desc: 'T-shirt and jacket graphics that turn a brand or an idea into something people wear.',
  stats: [{ n: '10+', l: 'Design variations' }, { n: '2', l: 'Formats' }],
  paras: [
    'Merchandise for AIESEC in SLIIT, plus a set of personal apparel designs: t-shirts and jackets that turn a brand or an idea into something people wear.',
    'Fabric changes the brief. The graphics had to stay strong at garment scale and work across different apparel types.'],
  rows: [{ l: 'Client', v: 'AIESEC in SLIIT, plus personal work' }, { l: 'Products', v: 'T-shirts and jackets' }],
  steps: [],
  outcomes: [{ t: 'Built for fabric', x: '10+ variations across 2 formats, designed for how graphics print on apparel.' }],
});
for (const k of ['nlds', 'catalyst', 'goldcoin', 'merch']) P[k].title ??= CARDS[k].title;

CARDS.catalyst.title = 'Catalyst 5.0 event promotion';
CARDS.nlds.title = 'NLDS application creatives';
CARDS.goldcoin.title = 'Gold Coin awards ceremony';
CARDS.merch.title = 'AIESEC in SLIIT merchandise';
CARDS.igvirnm.title = 'Recruiting Volunteers for AIESEC iGV';
CARDS.igvirnm.category = 'campaign content';
CARDS.igvirnm.cat = 'AIESEC in SLIIT / Volunteer Recruitment';
P.igvirnm.year = '2025 to 2026';
CARDS.igvirnm.tags = ['Campaign Marketing', 'Recruitment', 'Social Media'];
export const FILTERS = [['all', 'All'], ['campaign', 'Campaigns'], ['content', 'Content'], ['event', 'Events'], ['employer', 'Employer brand'], ['branding', 'Branding']];
export const card = (s: string) => { const c = CARDS[s]; return { slug: s, category: c.category as string, cat: c.cat as string, year: P[s].year as string, title: c.title as string, desc: c.desc as string, tags: c.tags as string[], img: (c.src ?? (c.img ? asset(c.img) : null)) as any }; };

/* ---------- blog: Medium articles (full text lives on Medium) ---------- */
const EXCERPTS = [
  'Why imperfect, human-looking design is beating polished AI-era visuals.',
  'How cultural cues and human signals earn attention that generic content can\u2019t.',
  'Why the linear funnel no longer matches how buyers behave, and what to design instead.',
  'How Faber-Castell borrowed the Apple look to make 400 hours of craft the story.',
  'How Ogilvy Canada helped TD Bank borrow Nike and Apple\u2019s brand equity without asking permission.',
];
export const BLOG = (L.blogs as any[]).map((b, i) => ({ ...b, excerpt: EXCERPTS[i] ?? b.excerpt, asset: asset(b.img), slug: i }));

/* ---------- about ---------- */
const a = L.about;
/* Roles that were never on the old site. They sit after Benchmark and iGV. No dates yet for Assistant Secretary. */
const withRoles = (l: any[]) => [...l.slice(0, 2),
  { tag: 'International', title: 'Platform Head - AIESEC in Malaysia', when: 'Oct 2025 - Feb 2026', desc: 'Looked after social media and website content, helped with campaigns and kept everything on brand.' },
  { tag: 'Organising Committee', title: 'Vice President, R&D and PR - IntelliCon ’24', when: '2024', desc: 'Helped plan AIESEC in SLIIT’s AI event across six venues, brought in speakers and partners, and compered. It drew 600+ participants.' },
  { tag: 'Student community', title: 'Assistant Secretary - Software Engineering Student Community', desc: 'Served as Assistant Secretary of SLIIT’s student community for software engineering.' },
  ...l.slice(2)];
export const ABOUT = {
  photo: asset(a.photo),
  /* The old site said "GCSE Advanced Level", which mixes up two qualifications. No source names the exam board, so this stays neutral. */
  details: a.details, edu: a.edu.map((x: any) => (x.icon === 'GCSE' ? { ...x, icon: 'A/L', degree: 'Advanced Level (A Levels)' } : x.icon === 'BSc' ? { ...x, note: 'Completed, graduating in 2027. ' + x.note } : x)),
  lead: withRoles(a.lead.map((x: any, i: number) => ({ ...x, desc: [
    'Led the committee behind Benchmark 3.0: 600+ registrations, 400+ delegates, 100 teams, and the Most Outstanding Event Award at AIESEC in SLIIT.',
    'Led planning and execution of attraction campaigns for iGV IR & M.',
    'Edited the quarterly magazine and managed the club website.',
    'Edited and published digital materials for the faculty community.'][i] ?? x.desc }))),
  exp: [
    { date: 'Jun 2026 - Present', role: 'Exec. Employer Branding & Comms', company: 'Verdentra', bullets: ['Own social media end to end, from first idea to published post: 350,000+ LinkedIn impressions and 3,500+ new followers in six months', 'Publish the company blog and keep website pages optimised for search', 'Run the internal communications that keep the team connected', 'Lead the events and engagement committee of 9+ people, from movie night to the annual office trip', 'Lead the CSR committee of 9+ people, whose latest project was a donation to a children’s home'] },
    { date: 'Sep 2026 - Present', role: 'Co-founder & Creative Director', company: 'Arkive Labs', bullets: ['Lead brand positioning, visual identity, content and the website for a creative and technology studio', 'Built the studio with my co-founder, keeping strategy, design and technology under one roof'] },
    ...a.exp.map((x: any) => ({ ...(x.company.startsWith('Hype') ? { ...x, date: x.date.replace('- Present', '- Jun 2026') } : x), bullets: x.company.startsWith('Hype') ? ['Wrote SEO landing pages, blogs and on-page SEO for clients in Australia, the UK and the US', 'Wrote ad copy for Google Search, Performance Max, Meta and LinkedIn, plus content for email flows', 'Covered industries from construction software and CCaaS to wedding dresses and air conditioning'] : x.bullets.slice(0, 2) })),
  ],
};
