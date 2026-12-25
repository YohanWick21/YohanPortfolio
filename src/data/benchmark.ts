/*
  Benchmark 3.0 case study content.

  HOW TO ADD PHOTOS
  Drop an image into public/assets/benchmark/ named exactly after the identifier below,
  for example public/assets/benchmark/benchmark-hero.jpg. Supported: .webp .jpg .jpeg .png.
  No code change is needed: the placeholder is replaced on the next build.
  Optional: benchmark-card (Work page thumbnail), benchmark-video.mp4 (event section video).
  Keep photos under about 300 KB each (resize to 1600px wide, export as webp or jpg).

  HOW TO EDIT TEXT
  Everything shown on the page is in this file: captions, alt text, stats, testimonials.
*/
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.resolve('public/assets/benchmark');
const EXT = ['webp', 'jpg', 'jpeg', 'png'];
export const bmSrc = (id: string): string | null => {
  for (const e of EXT) if (fs.existsSync(path.join(DIR, `${id}.${e}`))) return `/assets/benchmark/${id}.${e}`;
  return null;
};
export const bmVideo = (id: string): string | null => (fs.existsSync(path.join(DIR, `${id}.mp4`)) ? `/assets/benchmark/${id}.mp4` : null);

export const BM = {
  title: 'Benchmark 3.0',
  org: 'AIESEC in SLIIT',
  role: 'Organising Committee President',
  dates: 'Oct 2024 - Dec 2024',
  venue: 'SLIIT Malabe',
  eventDays: '30 Nov and 7 Dec 2024',
  award: 'Most Outstanding Event Award, AIESEC in SLIIT',
  awardTitle: 'Most Outstanding Event Award',
  awardOrg: 'AIESEC in SLIIT',
  eyebrow: 'Event marketing & leadership',
  headline: 'Leading *people*. Building *experiences*. Delivering *impact*.',
  intro: 'A two-day UI/UX event and a 100-team hackathon. I led the 18-person committee that planned it, promoted it and ran it.',
  hero: { id: 'benchmark-hero', alt: 'The Benchmark 3.0 organising committee on stage behind the Benchmark letter blocks', ratio: '16 / 9', pos: '50% 78%' },

  /* Figures are from the existing portfolio. Edit here once final numbers are verified. */
  stats: [
    { value: 18, suffix: '', label: 'Organising committee members led' },
    { value: 600, suffix: '+', label: 'Registrations generated' },
    { value: 400, suffix: '+', label: 'Delegates across two days' },
    { value: 100, suffix: '', label: 'Competing hackathon teams' },
    { value: 15, suffix: '', label: 'Partners: 4 monetary and 11 in kind' },
  ],

  plan: {
    title: 'Against the plan',
    rows: [
      { l: 'Registrations', t: 'Target 300', tw: 50, g: '600+', gw: 100 },
      { l: 'Delegates across two days', t: 'Target 150', tw: 25, g: '400+', gw: 66.7 },
    ],
  },

  campaign: {
    title: 'How we *filled the room*.',
    lead: '"Students interested in tech" is too broad to write one good sentence for. So we split them into three, and made each a different promise.',
    audiences: [
      ['The curious beginner', 'A room where nobody is expected to already know.'],
      ['The portfolio builder', 'A hackathon project they could put in a case study.'],
      ['The team captain', 'A competition worth entering with friends.'],
    ],
    phasesTitle: 'Then we ran it in three phases',
    phases: [
      { n: 'Phase 1', t: 'Intrigue', x: 'Teasers that held back the details. The job was to get people asking what it was.' },
      { n: 'Phase 2', t: 'Proof', x: 'Speakers, the hackathon and what you leave with. This is where we pushed registrations.' },
      { n: 'Phase 3', t: 'Urgency', x: 'Real deadlines and real numbers, for the people still deciding.' },
    ],
    engine: { t: 'The hackathon did some of the marketing for us.', x: 'Teams needed 3 to 5 people, so every captain who registered had to go and recruit more. With 100 teams, that is 100 people with a personal reason to spread the word.' },
    link: ['Read the full event marketing breakdown', '/blog/event-marketing-strategy-400-delegates/'],
  },

  partners: {
    title: '15 partners said *yes*.',
    split: [['4', 'gave money'], ['11', 'gave in kind']],
    body: 'Four backed the event with money and eleven with other support. In return they got media exposure, and the chance to lead sessions during the event, in front of a room of delegates.',
  },

  change: {
    title: 'What I would do *differently*.',
    items: [
      { t: 'Ask where people came from', x: 'We beat the target without knowing which channel did it. One question on the form would have told us.' },
      { t: 'Promote the final', x: 'Only the 25 shortlisted teams had a reason to come back on Day 2. The final deserved its own campaign.' },
      { t: 'Follow up within a week', x: 'We had 400+ delegates paying attention. A proper follow-up would have kept them.' },
    ],
  },

  challenge: {
    title: 'Bringing an *ambitious vision* to life.',
    body: [
      'Benchmark 3.0 was AIESEC in SLIIT\'s signature event and a pioneering UI/UX event, which came with real weight. Delivering something at that scale takes more than a good idea. It takes people moving towards the same objectives, teams that stay aligned and a lot of moving parts held together.',
      'As Organising Committee President, I led an 18-person team from diverse backgrounds, many working in functions they had little or no prior experience in. Over three months, my job was to set direction and help them turn it into a brand and an event worth showing up for.',
    ],
    pull: 'The challenge was not simply organising an event. It was getting an entire team to move towards *one shared goal*.',
    image: { id: 'benchmark-speaker-01', alt: 'A speaker addressing delegates at Benchmark 3.0', ratio: '4 / 5', pos: '50% 30%' },
  },

  roles: {
    title: 'Leading *beyond* the title.',
    items: [
      { icon: 'users', t: 'People leadership', x: 'Led an 18-person team from diverse backgrounds, many in functions that were new to them, and helped everyone find their footing.' },
      { icon: 'compass', t: 'Strategic planning', x: 'Turned the event objectives into plans, priorities and deliverables, keeping the committee pointed the same way through three months of preparation.' },
      { icon: 'network', t: 'Cross-functional coordination', x: 'Kept seven functions aligned, so that dependencies and responsibilities were managed across the whole committee.' },
      { icon: 'rocket', t: 'Event execution', x: 'Oversaw two event days and the hackathon stages in between, from 100 competing teams down to the 25 that presented on the final day.' },
    ],
    functionsLabel: 'Functions I guided',
    functions: ['Marketing', 'Logistics', 'Partnership development', 'Public relations', 'Delegate experience', 'Finance', 'Web development'],
    build: 'The team also built Benchmark 3.0\'s own WordPress website, optimised so people searching for the event could find it.',
  },

  moment: {
    title: 'Stepping in, *not stepping back*.',
    lead: 'As the event came together, workloads across the committee started getting too high. The easy move would have been to tell people to push harder. I went the other way.',
    steps: [
      { t: 'The pressure', x: 'Workloads were climbing, and a team that was already learning new functions on the job was feeling it.' },
      { t: 'What I did', x: 'I stepped in and took on part of the load. When partnerships needed raising, I did not just ask the team to make the calls. I made them with the team.' },
      { t: 'What it meant', x: 'The work was shared, and nobody on the committee had to feel they were carrying it alone.' },
    ],
  },

  gallery: {
    title: 'The *people* behind the experience.',
    items: [
      { id: 'benchmark-team-01', alt: 'The organising committee in black, standing together', caption: 'The organising committee, one team.', ratio: '3 / 2', span: 7 },
      { id: 'benchmark-team-02', alt: 'Committee members and partners posing in front of the Benchmark 3.0 backdrop', caption: 'In front of the Benchmark 3.0 backdrop.', ratio: '5 / 4', span: 5, pos: '50% 40%' },
      { id: 'benchmark-committee-01', alt: 'Committee members in a circle holding event cards', caption: 'The committee, in a circle.', ratio: '1 / 1', span: 4 },
      { id: 'benchmark-detail-01', alt: 'Benchmark 3.0 wristbands', caption: 'The little details.', ratio: '1 / 1', span: 4 },
      { id: 'benchmark-stage-01', alt: 'A committee member in a jacket looking out at the stage', caption: 'Looking out at the stage.', ratio: '1 / 1', span: 4, pos: '50% 40%' },
      { id: 'benchmark-team-03', alt: 'Committee members and delegates celebrating on stage', caption: 'And a moment to celebrate.', ratio: '2 / 1', span: 12, pos: '50% 62%' },
    ],
  },

  event: {
    title: 'And then, it all *came together*.',
    note: 'At SLIIT Malabe, under the tagline "Designing the Next Revolution", Benchmark 3.0 brought together 400+ delegates across two days and 100 hackathon teams.',
    timeline: [
      { when: '30 Nov 2024', t: 'Day 1', x: 'The bootcamp for delegates.' },
      { when: 'In between', t: 'Hackathon stages', x: '100 teams competed across the stages, and 25 were shortlisted.' },
      { when: '7 Dec 2024', t: 'Day 2', x: 'The 25 shortlisted teams presented their solutions on the final day.' },
    ],
    main: { id: 'benchmark-event-01', alt: 'Delegates listening to speakers in the Benchmark 3.0 session hall', ratio: '16 / 9' },
    more: [
      { id: 'benchmark-arrival-01', alt: 'Delegates arriving at the Benchmark 3.0 venue', caption: 'Delegates arrive.', ratio: '4 / 3' },
      { id: 'benchmark-event-02', alt: 'Delegates attentively following a session', caption: 'Full rooms, full attention.', ratio: '4 / 3' },
      { id: 'benchmark-event-03', alt: 'A presenter receiving a token of appreciation after a session', caption: 'Closing a session with thanks.', ratio: '4 / 3' },
    ],
    video: { id: 'benchmark-video', poster: 'benchmark-event-01' },
    credit: 'Event photography: Vivid Snaps by Rajana',
  },

  reflection: {
    title: 'More than *managing* a team.',
    body: [
      'Benchmark 3.0 was a turning point for me. It taught me that leadership is not simply about delegating work and watching deadlines.',
      'It is about *creating clarity* when things get complicated, *bringing people together* when priorities differ and *taking ownership* of the outcome when things do not go to plan, including the last-minute, high-stress moments I would never face in my day-to-day life.',
      'It also meant giving newcomers to AIESEC in SLIIT a great first experience, and learning what it takes to turn collective effort into something tangible.',
    ],
  },

  testimonials: {
    show: true,
    title: 'A few *words* from the people who were there.',
    /* Add more by copying an entry. */
    items: [
      {
        id: 'benchmark-testimonial-01',
        name: 'Warsha Herath',
        role: 'OC Vice President, Marketing, Benchmark 3.0',
        preview: 'I was just a newbie when Yohan interviewed me for the OC. Despite being new and having little experience, he believed in me and gave me the chance to be part of his team. Little did I know that this opportunity would become the beginning of an entirely new journey in my life.',
        paragraphs: [
          'My journey with AIESEC took a completely different turn when I got the opportunity to be part of the Organizing Committee of Benchmark 3.0 as a Marketing Vice President. And Yohan was the person who made that opportunity possible.',
          'I was just a newbie when Yohan interviewed me for the OC. Despite being new and having little experience, he believed in me and gave me the chance to be part of his team. Little did I know that this opportunity would become the beginning of an entirely new journey in my life.',
          'Back then, I was quite an introverted person, and stepping out of my comfort zone wasn\u2019t something I was used to. But Yohan constantly encouraged and guided me to push my boundaries, believe in myself, and explore more opportunities. That experience gave me the confidence to apply for more leadership roles and take on challenges I probably wouldn\u2019t have considered before.',
          'As an OC President, Yohan was someone who led with so much passion, patience, and dedication. Managing an OC while balancing everything that comes with it is never easy, but he handled it incredibly well. One thing I genuinely appreciated was how he always made sure that his OC members didn\u2019t feel overwhelmed by the workload. He understood his team, supported everyone, and made sure we enjoyed the journey while getting things done.',
          'Beyond being a great leader, he was also a genuinely great friend. He created an environment where everyone felt comfortable, supported, and valued. His leadership wasn\u2019t just about getting the job done; it was also about helping people grow along the way.',
          'Looking back, Benchmark 3.0 will always hold a special place in my AIESEC journey because it was where everything started for me. I\u2019m genuinely grateful that Yohan was the person leading that chapter of my life. Thank you for believing in a newbie, giving me that first opportunity, and helping me discover a side of myself I didn\u2019t know existed.',
          'I\u2019m really glad I got to be part of your OC, and even more grateful to have had you as a leader and a friend.',
        ],
      },
      {
        id: 'benchmark-testimonial-02',
        name: 'Harrish Andrew',
        role: 'OC Vice President, Logistics and Events, Benchmark 3.0',
        preview: 'Despite my lack of experience and the doubts I had about my own abilities, Yohan believed in me and trusted me with the responsibility of being the Organizing Committee Vice President for Logistics. He saw potential in me that I couldn’t see in myself at the time.',
        paragraphs: [
          'Before joining the Organizing Committee of Benchmark 3.0, I had very little experience working in an OC. In fact, Benchmark 3.0 was where I learned what being part of an Organizing Committee truly meant, how an OC functions, how to collaborate with people, handle responsibilities, solve problems, and work together towards delivering a successful event.',
          'Despite my lack of experience and the doubts I had about my own abilities, Yohan believed in me and trusted me with the responsibility of being the Organizing Committee Vice President for Logistics. He saw potential in me that I couldn’t see in myself at the time.',
          'Throughout the journey, Yohan patiently guided me and taught me how to manage tasks, handle challenges, approach problems, and fulfil my responsibilities as an OC member. Even when I lacked confidence or wasn’t sure how to handle certain situations, he was always willing to guide me and help me learn.',
          'Of course, the journey wasn’t easy. We faced numerous challenges and obstacles throughout the preparation of the event. However, Yohan handled every situation with patience, dedication, and great coordination. His ability to bring the committee together, guide the members, and keep everyone moving towards the same goal played a huge role in making Benchmark 3.0 a success. A huge hats off to Yohan and every member of the OC who put in their hard work and dedication to make this event one of the most memorable experiences in AIESEC in SLIIT.',
          'Beyond Benchmark 3.0, Yohan has also been a personal mentor to me. He encouraged me to step out of my comfort zone, apply for more Organizing Committees at the Local Committee level, and pursue opportunities at the national level. He helped me build confidence in myself and recognise the opportunities and possibilities ahead of me.',
          'There were times when I doubted my abilities and questioned whether I was capable of taking on greater responsibilities. But Yohan constantly encouraged me, motivated me, and showed me that I was capable of achieving much more than I thought.',
          'Sometimes, all it takes is one person believing in you before you learn to believe in yourself. For me, Yohan was that person.',
          'I’m genuinely grateful for the trust, guidance, patience, and opportunities he gave me. Thank you, Yohan, for not only helping me become a better OC member but also for helping me grow as an individual and a leader.',
        ],
      },
    ],
  },

  closing: {
    title: 'Great things happen when people *move together*.',
    body: 'Benchmark 3.0 was a reminder of what a committed team can accomplish when people share a vision and work towards something bigger than themselves.',
  },

  seo: {
    title: 'Benchmark 3.0: Leading an 18-Member Organising Committee | Yohan Wickramasinghe',
    desc: 'How Yohan Wickramasinghe led an 18-member organising committee at AIESEC in SLIIT to deliver Benchmark 3.0, with 600+ registrations, 400+ delegates across two days and 100 competing hackathon teams.',
  },
};
