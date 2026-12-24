/* Hype Invention experience page. No client names, results or assets are claimed anywhere on it.
   Samples are written about this portfolio so the formats can be shown without using client work.
   max is the platform's own limit, or the length before it gets cut off. */
export interface Field { l: string; v: string; max?: number; soft?: boolean }
export interface Channel { id: string; name: string; did: string; ask: string; fields: Field[]; look: 'search' | 'feed' | 'assets' | 'email' | 'page' }

export const HYPE = {
  h1: 'Six channels, six ways to write.',
  desc: 'From December 2024 to June 2026 I was a Content Writer at Hype Invention, writing SEO, paid and email copy for clients in Australia, the UK and the US.',
  facts: [['Role', 'Content Writer, full-time'], ['Period', 'Dec 2024 to Jun 2026'], ['Markets', 'Australia, UK and US'], ['My part', 'The words. Other people ran the ad accounts.']],
  board: {
    title: 'Pick a channel',
    lead: 'The same idea has to be written differently every time. Each one shows what I wrote at Hype, and how tight the format is.',
    label: 'Sample copy about this portfolio, not client work',
  },
  channels: [
    { id: 'seo', name: 'SEO landing pages', look: 'page',
      did: 'Landing pages, blogs and on-page SEO, including titles, meta descriptions and headings. When a live page needed an urgent fix, I could step in and make it.',
      ask: 'Someone searched for an answer. Does the page give it to them, in their words?',
      fields: [
        { l: 'Title tag', v: 'Event Marketing Strategy: How We Got 400+ Delegates', max: 60, soft: true },
        { l: 'Meta description', v: 'The plan behind Benchmark 3.0: who it was for, how we promoted it in three phases, and what I would change next time.', max: 155, soft: true },
        { l: 'H1', v: 'The event marketing strategy behind 400+ delegates' }] },
    { id: 'search', name: 'Google Search ads', look: 'search',
      did: 'Headlines and descriptions for search ads.',
      ask: 'They already know what they want. Can you say you have it in 30 characters?',
      fields: [
        { l: 'Headline 1', v: 'The Work and the Thinking', max: 30 },
        { l: 'Headline 2', v: 'Brand, Content, Campaigns', max: 30 },
        { l: 'Description', v: 'See the decisions behind the posts, the events, the campaigns and the ads.', max: 90 }] },
    { id: 'pmax', name: 'Performance Max', look: 'assets',
      did: 'Sets of text assets for campaigns that run across Google.',
      ask: 'Google mixes the lines for you. Does each one still make sense on its own?',
      fields: [
        { l: 'Short headline', v: 'Idea to Published', max: 30 },
        { l: 'Headline', v: 'Marketing That Shows Its Work', max: 30 },
        { l: 'Long headline', v: 'One layout, five interns and nearly 90,000 impressions. Here is how it came together.', max: 90 },
        { l: 'Description', v: 'Case studies in brand, content and events, with the reasoning left in.', max: 90 }] },
    { id: 'meta', name: 'Meta ads', look: 'feed',
      did: 'Ad copy for Facebook and Instagram.',
      ask: 'Nobody opened the app for you. What earns the next second?',
      fields: [
        { l: 'Primary text', v: 'Most portfolios show you the finished poster. This one shows you the bad idea it started as.', max: 125, soft: true },
        { l: 'Headline', v: 'From rough idea to published', max: 40, soft: true }] },
    { id: 'linkedin', name: 'LinkedIn ads', look: 'feed',
      did: 'Ad copy for professional audiences.',
      ask: 'They are at work. Is this worth stopping for?',
      fields: [
        { l: 'Intro text', v: 'Your company page says it is a great place to work. So does everyone’s. We let five interns answer instead.', max: 150, soft: true },
        { l: 'Headline', v: 'What happens when the company stops talking', max: 70, soft: true }] },
    { id: 'email', name: 'Email', look: 'email',
      did: 'Written content for client email flows.',
      ask: 'It is sitting between two meeting invites. Why open this one?',
      fields: [
        { l: 'Subject line', v: 'The poster we didn’t post' },
        { l: 'Preview text', v: 'Every campaign has a version that didn’t make it. Here is ours.' },
        { l: 'Button', v: 'See what changed' }] },
  ] as Channel[],
  range: {
    title: 'From wedding dresses to call centres',
    lead: 'I wrote across industries with almost nothing in common. Each one meant learning what the customer cares about before writing a line.',
    items: [
      ['Construction project management', 'Software for people running sites, crews and deadlines.'],
      ['CCaaS', 'Cloud contact centre software, sold to other businesses.'],
      ['Wedding dresses', 'A personal, once-in-a-lifetime purchase.'],
      ['Air conditioning', 'A practical buy, often made in a hurry.']],
  },
  now: {
    title: 'What I still use',
    items: [
      ['Say it shorter', 'Thirty characters is a good editor. I still cut every headline as if it had to fit in one.'],
      ['Write for the moment', 'Someone searching and someone scrolling need different first lines, even for the same thing.'],
      ['Fix it myself', 'I came from software engineering, so a heading or meta description never had to wait for a developer.']],
    link: ['Why I think marketers should learn a little code', '/blog/marketers-should-learn-a-little-code/'],
  },
};
