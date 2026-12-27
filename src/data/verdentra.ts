/* Verdentra case study copy. Facts are from Yohan; first-person reflections are drafts for him to edit. */
export const VD = {
  seo: {
    title: 'Employer Branding Case Study: Six Months at Verdentra | Yohan Wickramasinghe',
    desc: 'Six months at Verdentra, a cloud, data and AI consultancy: social media, internal comms, events and CSR, how I think through the work, and 350,000+ LinkedIn impressions.',
  },
  h1: 'My first six months building a brand from the inside.',
  lede: 'I joined Verdentra, a cloud, data and AI consultancy, in June 2026 to run employer branding and comms. Then I was asked to lead its events and its CSR too. It’s my first time doing a role like this in a professional setting, so this page is about how I think as much as what I made.',
  facts: [['Role', 'Exec. Employer Branding & Comms'], ['Company', 'Verdentra'], ['I run', 'Social media, website content and internal comms'], ['I lead', 'Events and CSR committees, 9+ in each'], ['Since', 'June 2026']],
  stats: [{ value: 350, suffix: 'K+', label: 'LinkedIn impressions' }, { value: 3, suffix: ',500+', label: 'New LinkedIn followers' }, { value: 50, suffix: 'K+', label: 'Instagram views' }, { value: 20, suffix: 'K', label: 'Website sessions' }],
  statNote: 'From my first post on 1 July to 23 December 2026.',

  /* Two lanes on one June to December ruler. col is the CSS grid column, 1 is June and 7 is December. */
  timeline: {
    title: 'One role, two sides.',
    out: 'What the world saw',
    in: 'What happened inside',
    outside: [
      { col: '1', m: 'June', d: '22 June', x: 'I take over Verdentra’s social media.' },
      { col: '2 / 5', m: 'July', d: '1 July', x: 'My first post goes out. From here, every post is mine from first idea to published.' },
      { col: '5', m: 'October', d: 'October', x: 'Interns, Unfiltered. Five posts, nearly 90,000 impressions.', img: 'verdentra-interns-senal.jpg', alt: 'Interns, Unfiltered post featuring Senal Perera' },
      { col: '6', m: 'November', d: '14 November', x: 'LinkedIn reaches 259,000 impressions.' },
      { col: '7', m: 'December', d: '23 December', x: 'LinkedIn passes 350,000. Instagram passes 50,000 views.' },
    ],
    inside: [
      { col: '4', m: 'September', d: '11 September', x: 'Movie night.', img: 'verdentra-movie-night.jpg', alt: 'Movie night poster' },
      { col: '5', m: 'October', d: '10 and 11 October', x: 'The annual office trip, two days in Wadduwa.', img: 'verdentra-office-trip.jpg', alt: 'Annual office trip poster' },
      { col: '6', m: 'November', d: '6 November', x: 'Diwali at the office.' },
      { col: '7', m: 'December', d: '4 December', x: 'Games night.', more: [['18 December', 'Secret Santa.'], ['Christmas season', 'School supplies and gifts for a children’s home.']] },
    ],
    note: 'I lead the two committees behind all of these, with at least nine people in each.',
  },

  role: {
    title: 'The title says comms. The job is wider.',
    items: [
      { t: 'Social media', r: 'I own it', x: 'Ideas, writing, design and publishing, all the way through to reading the numbers.' },
      { t: 'Website and SEO', r: 'I run the content', x: 'Publishing the company blog and making sure pages are optimised for search.' },
      { t: 'Internal comms', r: 'I own it', x: 'The monthly newsletter, new joiner welcomes, announcements, greetings and wallpapers that keep the team in the loop.' },
      { t: 'Events and engagement', r: 'I lead a committee of 9+', x: 'I was asked to take this on. It’s the side of the brand that only the team sees.', list: ['Movie night', 'Office trip', 'Diwali', 'Games night', 'Secret Santa'] },
      { t: 'CSR', r: 'I lead a committee of 9+', x: 'Verdentra Waves, our work outside the company. This Christmas we gave a children’s home essential school supplies, stationery and gifts for the children. I handled the coordination and the comms.' },
    ],
  },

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
    { who: 'The team', q: 'Is this a place I’m proud of?', a: 'Movie night, Diwali, games night, Secret Santa. Planned with the same care as anything public.', img: 'verdentra-diwali-office.jpg', alt: 'A colourful rangoli lit with candles on the floor below the Verdentra sign, for Diwali' },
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
    a: 'Interns, Unfiltered', av: 90, b: 'Everything else, to 14 November', bv: 169,
    rest: ['seenujan', 'senal', 'thesara', 'umasha'],
  },

  calls: {
    title: 'Other calls I made.',
    items: [
      { t: 'Ask for writers like you’re inviting them.', x: 'We were relaunching the blog and needed people to write for it. People answer invitations, not job ads. So the poster opens with a promise that great ideas deserve to be shared, shows what they could write about, and ends with one easy ask: send a message.', img: 'verdentra-blog-team.jpg', alt: 'Poster calling for writers and reviewers to join the Verdentra blog team' },
      { t: 'Welcome people the way you recruit them.', x: 'The effort shouldn’t stop once someone signs. New joiners get a proper welcome, built as a template so everyone gets the same one, however busy the week is.', img: 'verdentra-new-joiner.jpg', alt: 'Welcome to Verdentra new joiner template' },
      { t: 'Give the team something to look forward to.', x: 'The office trip poster gives you the dates, tells you to pack your bags and keeps the rest a surprise. Nobody had to be persuaded to come. I wanted them counting down to it.', img: 'verdentra-office-trip.jpg', alt: 'Verdentra annual office trip poster' },
    ],
  },

  events: {
    title: 'What the posters were for.',
    items: [
      { img: 'verdentra-trip-day.jpg', c: 'The office trip, day', alt: 'The team standing in a circle under the trees for an outdoor game' },
      { img: 'verdentra-games-night.jpg', c: 'Carrom at games night', alt: 'Colleagues playing carrom around a board in the office' },
      { img: 'verdentra-diwali-team.jpg', c: 'Diwali at the office', alt: 'A group selfie of the Verdentra team around a table at Diwali' },
      { img: 'verdentra-trip-evening.jpg', c: 'The office trip, evening', alt: 'The team laughing and clapping at tables in the evening' },
    ],
  },

  hard: {
    title: 'The one we nearly ran out of time for.',
    lead: 'Secret Santa, 18 December.',
    img: 'verdentra-secret-santa-tree.jpg', alt: 'The office Christmas tree with wrapped Secret Santa presents underneath',
    team: { img: 'verdentra-secret-santa-team.jpg', alt: 'A group selfie of the Verdentra team at Secret Santa' },
    beats: [
      { t: 'The problem', x: 'By the time we were ready to start, we realised the window was too short. It was also a stretch when not many people were in the office, which is a hard time to get anyone excited about anything.' },
      { t: 'What we did', x: 'We went ahead anyway. There wasn’t time for a slow build, so most of the hype came from word of mouth: people telling people, with fewer of them around to tell.' },
      { t: 'What happened', big: 'Nearly half', of: 'the company joined in', x: 'And that was with plenty of people away from the office. Next time I’d start earlier, but I’d keep the word of mouth.' },
    ],
  },

  lessons: {
    title: 'What I know now that I didn’t in June.',
    items: [
      { t: 'The brand starts inside.', x: 'Culture posts only work if there’s a culture to post about. Leading the events and the CSR work puts me next to the people the brand is meant to describe.' },
      { t: 'Let people speak for the company.', x: 'The best performing work I’ve made here is the work where Verdentra says the least.' },
      { t: 'Solve it once, then run it.', x: 'One strong layout carried five interns. The idea only had to be solved once, and the audience had something to recognise.' },
      { t: 'Word of mouth is a channel.', x: 'Secret Santa worked because people talked about it. A post can tell the team something is happening, but a colleague gets them to come.' },
    ],
  },
  galleryTitle: 'The rest of the wall.',
};
