/* Verdentra case study copy. Facts are from Yohan; first-person reflections are drafts for him to edit. */
export const VD = {
  seo: {
    title: 'Employer Branding Case Study: Six Months at Verdentra | Yohan Wickramasinghe',
    desc: 'My first six months in charge of an employer brand at Verdentra, a cloud, data and AI consultancy: the thinking, the calls I made and 350,000+ LinkedIn impressions.',
  },
  h1: 'My first six months in charge of an employer brand.',
  lede: 'I joined Verdentra, a cloud, data and AI consultancy, in June 2026. It’s my first time doing a role like this in a professional setting, so this page is less about the finished posts and more about how I think.',
  facts: [['Role', 'Exec. Employer Branding & Comms'], ['Company', 'Verdentra'], ['I look after', 'Social media, internal comms, engagement'], ['Since', 'June 2026']],
  stats: [{ value: 350, suffix: 'K+', label: 'LinkedIn impressions' }, { value: 50, suffix: 'K+', label: 'Instagram views' }, { value: 20, suffix: 'K', label: 'Website sessions' }],
  statNote: 'From my first post on 1 July to 23 December 2026.',

  /* at: position on the June to December ruler, in days from 1 June, out of 214 */
  timeline: [
    { at: 21, d: '22 June', x: 'I take over Verdentra’s social media.', up: false },
    { at: 30, d: '1 July', x: 'My first post goes out, from a calendar built on five content pillars.', up: true },
    { at: 102, d: '11 September', x: 'Movie night. Same care, but the audience is the team.', up: false },
    { at: 122, d: 'October', x: 'Interns, Unfiltered runs. Five posts, nearly 90,000 impressions.', up: true },
    { at: 166, d: '14 November', x: 'LinkedIn reaches 259,000 impressions.', up: false },
    { at: 205, d: '23 December', x: '350,000 and counting.', up: true },
  ],

  shift: {
    title: 'A campaign ends. An employer brand doesn’t.',
    body: [
      'At AIESEC in SLIIT, I designed campaigns with one goal and one audience: get foreign volunteers to sign up. Each post carried a single action, and when the campaign closed we could count the result.',
      'Verdentra was different. There was no closing date, and the same page had to work for people who wanted very different things from it. So every piece starts with the same two questions: who is looking, and what are they trying to find out?',
    ],
  },
  audiences: [
    { who: 'Clients', q: 'Do these people know their field?', a: 'Technical posts and articles written by our own engineers, with the thought leadership led by our COO.', img: 'verdentra-blog-post.jpg', alt: 'Verdentra blog post graphic about AI coding assistants losing context' },
    { who: 'Candidates', q: 'What is it really like to work there?', a: 'People who already work here, answering in their own words.', img: 'verdentra-interns-thesara.jpg', alt: 'Interns, Unfiltered post featuring Thesara Subasinghe' },
    { who: 'The team', q: 'Is this a place I’m proud of?', a: 'Movie nights, trips, welcomes and wallpapers, made with the same effort as anything public.', img: 'verdentra-movie-night.jpg', alt: 'Verdentra movie night poster' },
  ],

  read: {
    title: 'How I think through a post.',
    lead: 'This is one of five from Interns, Unfiltered. The brief was to introduce our interns. The orange pen is me.',
    img: 'verdentra-interns-akalanka.jpg',
    alt: 'Interns, Unfiltered post: a quote from Akalanka Gunathilake on torn paper beside his photo, with an Applications are open mark',
    /* mark: centre x, centre y, radius x, radius y on the 1080 by 1350 artwork. lines: underlines as x1, x2, y */
    notes: [
      { t: 'Who should be talking?', x: 'Every company page says it’s a great place to work. Interns say more about a workplace than the company can, so I gave them the space and kept us out of it.', mark: [335, 228, 312, 112] },
      { t: 'What do people see first?', x: 'His quote, before any message from us. The torn paper makes it feel like something he wrote down, which suits a series called Unfiltered.', mark: [318, 742, 262, 318] },
      { t: 'What if they only give it a second?', x: 'Most people will scan, so the words that matter are in colour. Read only those and you still get the point.', lines: [[415, 482, 622], [122, 465, 663], [122, 327, 704], [122, 392, 869], [122, 418, 910], [122, 415, 951]] },
      { t: 'Why should they believe it?', x: 'A real face, a full name and a role. The layout stays the same for all five interns, so by the second post people recognise the series.', mark: [812, 1112, 232, 116] },
      { t: 'What should they do next?', x: 'One thing: apply. If the post makes someone curious about working here, the answer is already on it.', mark: [326, 1112, 236, 98] },
    ],
  },

  result: {
    title: 'Five posts brought in about a third of the reach.',
    body: 'By 14 November we had 259,000 LinkedIn impressions. Nearly 90,000 of them came from this one series in October. It also drew 6,000 views on Instagram and sent 2,500 visits to the website.',
    share: 90 / 259,
    a: 'Interns, Unfiltered', av: 'Nearly 90,000', b: 'Everything else, to 14 November', bv: 'About 169,000',
    rest: ['seenujan', 'senal', 'thesara', 'umasha'],
  },

  calls: {
    title: 'Other calls I made.',
    items: [
      { t: 'Ask for writers like you’re inviting them.', x: 'We were relaunching the blog and needed people to write for it. People answer invitations, not job ads. So the poster opens with a promise that great ideas deserve to be shared, shows what they could write about, and ends with one easy ask: send a message.', img: 'verdentra-blog-team.jpg', alt: 'Poster calling for writers and reviewers to join the Verdentra blog team' },
      { t: 'Welcome people the way you recruit them.', x: 'The effort shouldn’t stop once someone signs. New joiners get a proper welcome, built as a template so everyone gets the same one, however busy the week is.', img: 'verdentra-new-joiner.jpg', alt: 'Welcome to Verdentra new joiner template' },
      { t: 'Give the team something to look forward to.', x: 'Posters for the office trip and movie night never had to win over a stranger. I still treat them like campaigns, because the people inside are who the employer brand is about.', img: 'verdentra-office-trip.jpg', alt: 'Verdentra annual office trip poster' },
    ],
  },

  lessons: {
    title: 'What I know now that I didn’t in June.',
    items: [
      { t: 'Let people speak for the company.', x: 'The best performing work I’ve made here is the work where Verdentra says the least.' },
      { t: 'Build a series before a one-off.', x: 'One strong layout carried five people. The idea only had to be solved once, and the audience had something to recognise.' },
      { t: 'Start inside.', x: 'Culture posts only work if there’s a culture to post about. Internal comms and social media are the same job.' },
    ],
  },
  galleryTitle: 'The rest of the wall.',
};
