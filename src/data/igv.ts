/* AIESEC iGV case study copy. Reasons to say yes are read off the posters themselves. */
export const IGV = {
  title: 'Recruiting Volunteers for AIESEC iGV: Campaign Case Study | Yohan Wickramasinghe',
  h1: 'Come and volunteer in a country you’ve never seen.',
  desc: 'That was the ask. As Campaign Coordinator for iGV at AIESEC in SLIIT, I planned and designed the campaigns that brought volunteers to Sri Lanka from abroad.',
  facts: [['Role', 'Campaign Coordinator, IR & M'], ['Period', 'Jul 2025 to Feb 2026'], ['Channel', 'AIESEC’s global WhatsApp groups'], ['Audience', 'Volunteers outside Sri Lanka']],
  hero: ['Choose your impact v5.png', '4 weeks GV v2.png', 'Aquatica 4 week.png'],
  funnel: {
    title: 'From signup to approval',
    lead: 'What the campaigns brought in.',
    rows: [['1,000+', 'signups', 100], ['500+', 'applications', 50], ['100+', 'approvals', 10]] as [string, string, number][],
    note: 'Roughly half of the people who signed up went on to apply.',
  },
  doubts: {
    title: 'Four reasons to say no',
    lead: 'Nobody flies to another country because a poster looks nice. Each one had to answer something that could stop a person from applying.',
    items: [
      ['Can I afford it?', 'The price goes on the poster, with the old one crossed out. During offers, $30 came off.'],
      ['Where do I sleep, and what do I eat?', 'Accommodation, food and transport each get an icon, so they’re read before the small print.'],
      ['Will I be on my own?', 'Every volunteer gets a buddy, and the posters say so.'],
      ['How long until I hear back?', 'We printed the processing time: 20 minutes, 30 minutes, an hour. Applying felt quick because it was.']],
  },
  region: {
    title: 'Same offer, different hello',
    body: ['The posters went out in AIESEC’s global WhatsApp groups, where everyone else was posting too. A generic “apply now” disappears in minutes.',
      'AIESEC also ran global hackathons in certain regions. When one came up, we reworked the copy for the people in it. India came up a lot, and so did Hong Kong. This one said hello to Egypt by name.'],
    posters: [['Good Luck Crazy OPS v3.png', 'Written to AIESEC in Egypt'], ['Workspace happening today v3.png', 'Opening hours in IST']] as [string, string][],
  },
  jobs: {
    title: 'Every poster had one job',
    items: [
      { job: 'Stop them scrolling', posters: [
        ['4 weeks GV v2.png', 'A ringing phone is hard to ignore, so the opportunity arrives as a call.'],
        ['Aquatica 4 week.png', 'A turtle with a rocket on its back. You look first and read the price second.'],
        ['Formal Apology Short form v6.png', 'An official apology, for giving everyone $30 off. It looks like bad news until you read it.']] },
      { job: 'Help them choose', posters: [
        ['Choose your impact v5.png', 'Six projects in a list is a post nobody reads. As tear-off tabs, it’s a choice.']] },
      { job: 'Give them a deadline', posters: [
        ['Hackathon Final Day V2.png', 'The last day should sound like a loudspeaker. The facts sit in a calm card below.']] },
      { job: 'Show it’s working', posters: [
        ['100 APD V5.png', 'One hundred approvals. The number is the poster.']] },
    ] as { job: string; posters: [string, string][] }[],
  },
  rest: { title: 'The full set', lead: 'Select any piece to see it full size.',
    items: [['Heartbeat 4 week.png', 'Heartbeat project'], ['OTM 4 week.png', 'On the Map project'], ['Rooted v2.png', 'Rooted project'], ['Skillup 4 week gv.png', 'Skill Up project'], ['$30 + 4 week v3.png', 'Discount offer'], ['Flash hour sale NLDS hackathon.png', 'Flash approvals'], ['Hackathon Post 1.png', 'Hackathon workspace'], ['Awards from NLDS Poster v2.png', 'Award announcement'], ['LCM Post 1.png', 'Christmas event teaser'], ['LCM Happening Tomorrow v6.png', 'Christmas event reminder']] as [string, string][] },
  next: { title: 'What I can’t tell you', body: 'Which poster did the most. I have the totals, but no data for each poster. Next time, every poster gets its own link, so the next round starts from what worked.' },
};
