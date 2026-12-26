/* IntelliCon '24 case study. Facts are from Yohan and the event website (intellicon24.netlify.app), which gives the dates,
   the committee, the partners and the ideathon brief. No photos yet: the page is designed to stand without them. */
export const IC = {
  title: 'IntelliCon ’24: AI Event Planning and PR Case Study | Yohan Wickramasinghe',
  desc: 'How I helped plan IntelliCon ’24, AIESEC in SLIIT’s AI event: four changes of plan, five venues, 600+ participants, 20 ideathon teams and 11 partners.',
  h1: ['The plan changed four times.', '600+ people still came.'],
  lede: 'IntelliCon ’24 was AIESEC in SLIIT’s signature AI event. I was one of two vice presidents for research, development and PR, which meant working out what the event would be, then finding the people to make it happen.',
  facts: [['Role', 'Organising Committee Vice President, R&D and PR'], ['Organisation', 'AIESEC in SLIIT'], ['Event days', '24 and 30 June 2024'], ['Where', 'Five venues in Kandy and Colombo']],
  route: {
    start: 'First plan: a tech exhibition, then the ideathon',
    changes: 'Four changes',
    day1: '24 June: AI sessions in five venues',
    venues: ['Kandy Girls’ High School', 'Kandy', 'Kandy', 'Ananda College, Colombo', 'Curtin University Colombo'],
    end: ['30 June', 'The ideathon'],
    alt: 'The route the plan took. It started as a tech exhibition followed by an ideathon, changed four times, split into AI sessions at five venues in Kandy and Colombo on 24 June, and came back together for the ideathon at Curtin University Colombo on 30 June.',
  },
  change: {
    title: 'Every change moved everything.',
    body: [
      'Developing the event plan was our side of the work, and the executive board changed the direction four times. Each time I had to rework the plan to fit, and nothing in it stayed the same.',
      'The version we settled on was the hardest one to run. Instead of one exhibition, we took AI sessions out to schools and a university in two cities, then brought everyone together for an ideathon and a panel discussion.',
    ],
  },
  flyer: 'I was still changing the ideathon’s requirements on the day the flyer went out.',
  stats: [['600+', 'participants across both days and every venue'], ['5', 'venues, three in Kandy and two in Colombo'], ['20', 'teams in the ideathon'], ['11', 'partners: 5 financial and 6 in kind']],
  people: {
    title: 'Who I asked, and what for.',
    lead: 'PR on this event was mostly asking people for something. I led several of the prospect meetings and pitched to a lot of companies.',
    rows: [
      ['Someone to speak', 'I brought in keynote speakers from Zone24x7, IFS and Sampath Bank.'],
      ['Someone to teach', 'I reached out to people who could run the sessions and mentor the ideathon teams.'],
      ['Someone to back it', 'I helped raise both the financial and the in-kind partnerships, including Sampath Bank as our knowledge partner.'],
      ['Someone to connect us', 'I was part of bringing N-able on board for the event’s Wi-Fi.'],
      ['Someone to capture it', 'I brought in SLIIT’s Faculty of Computing Media Unit as our photography partner.'],
      ['Someone to spread it', 'I contacted influencers, brands and student societies to promote the event.'],
    ],
  },
  talk: {
    title: '300 students, one session on AI.',
    body: ['On day one I was a speaker too. I took a session at Kandy Girls’ High School on the basics: what AI is, and how to start using it.', 'There were 300 students in the room.'],
    alt: '300 dots, one for each student, with one red dot in front for me',
    me: 'Me',
  },
  idea: {
    title: 'Then 20 teams had to solve something.',
    lead: 'We chose an ideathon over a hackathon, so teams were judged on the idea and the pitch.',
    brief: ['The brief', 'Use AI to manage resources after a natural disaster.'],
    cats: [['School category', 'For students aged 16 to 19.'], ['Open category', 'For undergraduates and anyone interested in AI.']],
    mentor: ['I mentored two teams.', 'One of them won the school category.'],
  },
  /* Small crops from the Media Unit's album. Swap for the original files when Yohan sends them. */
  photos: {
    title: 'What it looked like in the end.',
    credit: 'Photos by Sulana Peiris, SLIIT Faculty of Computing Media Unit',
    items: [['panel', 'The panel discussion', 'Five panellists on stools in front of the audience'], ['hall', 'A full hall at Curtin Colombo', 'Rows of students filling a lecture hall'], ['team', 'Teams working on their ideas', 'Three participants talking over an idea at a table'],
      ['pitch', 'Pitching to the judges', 'A team at the front of the hall, one of them speaking into a microphone'], ['certificates', 'Handing out certificates', 'Students in white shirts receiving certificates'], ['committee', 'The organising committee', 'The organising committee together in event shirts']],
  },
  more: {
    title: 'The title said R&D and PR. I did a bit of everything.',
    items: [
      ['Website', 'I worked on the event website, from the agenda and event details to the committee page.'],
      ['Slides and video', 'I built the final day’s slide deck with the marketing team, and worked on videos while they made the posters.'],
      ['Proposals', 'I helped write proposals for partnerships, logistics and PR.'],
      ['On the ground', 'I also helped with logistics and delegate experience.'],
    ],
    site: 'https://intellicon24.netlify.app/',
    siteText: 'See the event website',
    img: { src: '/assets/intellicon/intellicon-website.webp', w: 1010, h: 750, alt: 'The IntelliCon ’24 website homepage, with the event name over a dark blue and purple grid' },
  },
  award: { t: 'Most Financially Sustainable Event', x: 'Awarded to IntelliCon ’24 at Legacy 2025.' },
};
