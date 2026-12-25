/* Independent strategy project for PayHere. Hypothetical: nothing here has run and PayHere did not commission it.
   Seller counts: 14 small sellers' public websites, December 2026. PayHere facts come from its own fees and support pages. */
export const PH = {
  title: 'PayHere Marketing Strategy: An Independent Project | Yohan Wickramasinghe',
  h1: 'Stop checking slips.',
  desc: 'A marketing strategy for PayHere, aimed at the home bakers and craft sellers who take orders on WhatsApp and get paid by bank transfer.',
  flag: 'This is an independent project. PayHere didn’t ask for it, I don’t work with them, and none of it has run.',
  facts: [['Objective', 'Get sellers to their first online payment'], ['Audience', 'Home bakers and craft sellers'], ['Length', '12 weeks'], ['Budget', 'LKR 1 million, assumed']],
  ways: {
    title: 'One cake, two ways to pay', lead: 'An example order for a Rs. 4,500 cake.',
    slip: { t: 'With a slip', steps: ['The baker sends her account number', 'The buyer opens a banking app and types it in', 'He screenshots the slip', 'He goes back to WhatsApp and sends it', 'She opens her own bank app to check', 'She replies to confirm the order'] },
    link: { t: 'With a payment link', steps: ['The baker sends a link', 'The buyer opens it and pays', 'She gets told it’s paid'] },
  },
  look: {
    title: 'What 14 small sellers showed me',
    lead: 'I wanted to know how small sellers ask to be paid, so I looked at 14 of their websites in December 2026.',
    rows: [[10, 'say how you can pay'], [7, 'take cards or another online payment'], [4, 'take bank transfers'], [3, 'ask you to send the slip'], [3, 'name PayHere']] as [number, string][],
    points: [
      ['It’s a home seller’s problem', 'All four that take bank transfers are home bakers or craft sellers, and three of them want the slip. The fashion and accessories shops had already moved to online payment.'],
      ['It can be done from a home kitchen', 'Two of the three sellers naming PayHere make cakes. That’s the proof other bakers need to see.'],
      ['Buyers feel it too', 'I’ve given up on an order because paying took too many windows. Mine was an instalment checkout, but the lesson holds: every extra screen is a chance to leave.']],
    note: 'It’s a quick look, not a survey. I found the sellers through searches that didn’t mention payment, and left out marketplaces and large retailers. Sellers who only use Instagram aren’t in it.',
  },
  doubts: {
    title: 'Why they haven’t switched', lead: 'These are my best guesses at what stops a seller. The first two weeks would test them.',
    items: [
      ['“I’m not a registered business”', 'PayHere doesn’t ask home sellers for registration. An active social media page works as proof of business, and payouts can go to a personal bank account.'],
      ['“They’ll take a cut”', 'They will: 3.30% on the free plan, with no monthly fee. That’s about Rs. 149 on a Rs. 4,500 cake. The campaign should say so, then show what it saves.'],
      ['“Will I actually get my money?”', 'The hardest one. Some public reviews complain about late payouts, and PayHere says money arrives two days after a payment. Only real sellers can settle this.']],
  },
  pos: {
    title: 'The idea', line: 'You make the thing. You shouldn’t have to chase the payment.',
    body: 'Transfers are free and familiar, so PayHere can’t win on price. It can win on the part nobody enjoys: opening the bank app between cakes to see if a slip is real. “Stop checking slips” names that chore, and the link takes it away.',
  },
  posts: {
    title: 'How it could sound', lead: 'Sample copy for three posts. PayHere would need to approve every claim before it ran.',
    items: [
      { k: 'The chore', h: 'Hands in batter. Phone says “slip sent”.', p: 'Send a payment link instead, and stop checking your bank between cakes.' },
      { k: 'The paperwork', h: 'Your page is your paperwork.', p: 'Selling from home without a registered business? Your active social page can be your proof.' },
      { k: 'The money', h: 'She paid Monday. It landed Wednesday.', p: 'A real baker shows a real payout, from the link to her bank account.' }],
  },
  plan: {
    title: 'The plan, and what it costs', lead: 'The LKR 1 million is a figure I picked to make the choices real. The split matters more than the total.',
    stages: [
      { n: 'Notice', w: 40, c: 'LKR 400,000', wk: 'Weeks 3 to 8', x: 'Short videos on Instagram, Facebook and TikTok, in Sinhala, Tamil and English. Each one shows the slip chore.' },
      { n: 'Consider', w: 25, c: 'LKR 250,000', wk: 'Weeks 3 to 12', x: 'Sellers who already use PayHere, showing their fees and payouts. A plain page answering the registration question, backed by search ads.' },
      { n: 'Start', w: 20, c: 'LKR 200,000', wk: 'Weeks 5 to 12', x: 'Live sign-up sessions with home baking and craft groups. People leave with their application sent.' },
      { n: 'Use', w: 15, c: 'LKR 150,000', wk: 'Weeks 6 to 12', x: 'After approval, a ready-made WhatsApp message with a link in it, and a nudge if no payment has come in after a week.' }],
    first: 'Weeks 1 and 2 cost time, not media. Talk to sellers, check the three doubts, and rewrite the messages if I’m wrong.',
  },
  kpi: {
    title: 'How I’d know it worked', big: 'First payment within 14 days of approval',
    body: 'An account nobody uses isn’t a win, so this is the number I’d run the campaign on. I’d set the target from PayHere’s current figure, which I don’t have.',
    rows: [['Applications sent', 'Is the message landing?', 'If views are high and this is low, change the message.'], ['Applications approved', 'Are the right sellers applying?', 'If many get rejected, fix the registration page first.'], ['Cost per active seller', 'Is it worth scaling?', 'Compare channels here, and move money to the cheapest.'], ['Sellers with a second payment', 'Did it stick?', 'If they stop at one, ask them why before spending more.']],
    how: 'Every channel gets its own tagged link, and the sign-up form asks “How did you hear about us?”, because plenty of sellers will hear it from another seller.',
  },
  weak: {
    title: 'Where this could be wrong',
    items: ['Fourteen websites is a small sample, and many home sellers don’t have a website at all.', 'Buyers may like transfers because they’re free and familiar. A link has to feel easier, not just newer.', 'Rivals offer payment links too, some with lower fees. If sellers choose on price alone, this idea loses.', 'If payouts do arrive late, advertising won’t fix it. That has to be solved first.'],
  },
  sources: [['PayHere: fees', 'https://www.payhere.lk/fees'], ['PayHere: application process', 'https://support.payhere.lk/application-process'], ['PayHere: payouts', 'https://support.payhere.lk/general-questions']],
};
