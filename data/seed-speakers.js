// Speakers added through GitHub. The site copies each one into the database the first time
// it starts after a deploy. After that the database copy is the real one: edits made on the
// site are kept, and a speaker removed on the site does not come back.
// Each entry needs a unique `id` (letters, digits, - and _ only).

export default [
  {
    id: 'seed-nick-goh',
    name: 'Nick Goh',
    role: '',
    org: '',
    date: '2026-11-13',
    time: '',
    topic: 'Using AI as a competitive advantage in marketing: building a virtual marketing team in Claude Projects.',
    link: '',
    status: 'done',
    research: [],
    questions: [],
    notes: 'The speaker ran a workshop on using AI as a competitive advantage in marketing. Many companies are still waiting to see how AI plays out, so people who can show how to use it stand out. His method is to build a virtual marketing team in Claude Projects, with each conversation acting as one team member. His demo was a fictional LVMH campaign for an eco-friendly backpack.\n\nCRAFT (his prompting framework): Context, Role, Action, Format, Testing.',
    takeaways: [
      { id: 'tk-goh-01', text: 'One conversation per role. The team runs from brief review to research and strategy, messaging hierarchy, big idea and key visuals, then a reviewer.' },
      { id: 'tk-goh-02', text: 'Load context once. Put the brief, Word docs, PDFs and images in the Project, so every conversation starts with the same information and nothing is re-pasted.' },
      { id: 'tk-goh-03', text: "Trigger each role with a Skill. The skill defines that conversation's job, so you don't need project-level instructions." },
      { id: 'tk-goh-04', text: 'Messaging hierarchy. It carries the big idea consistently across channels while adapting to each platform (TikTok, IG, YouTube).' },
      { id: 'tk-goh-05', text: "CRAFT prompting framework. It covers Context, Role, Action, Format and Testing (checking the output instead of taking it as it is). He also stressed being specific about the output you want." },
      { id: 'tk-goh-06', text: 'Use a reviewer agent. It scores the work against the brief.' },
      { id: 'tk-goh-07', text: 'Mix tools. Claude handled the concepts, ChatGPT produced the images, and he used other tools for video and social listening. This also saves credits.' },
      { id: 'tk-goh-08', text: "Human judgment is still essential. He deliberately went against the AI's recommended creative direction, and the reviewer scored it 5/10. He didn't treat that score as the final word." },
      { id: 'tk-goh-09', text: "Real people beat AI scoring. He showed the room two creative versions with no brief and asked which would drive a purchase. His point was that consumers never see the brief, and AI can't replace real audience reactions or your own expertise." },
      { id: 'tk-goh-10', text: "Q&A. Asked whether AI will get better at judgment, he said he doesn't know and worries about it too. His instinct was no, because judgment comes from human experience. If you hand over 100% of the responsibility to AI, you risk making yourself redundant." }
    ],
    game: {
      trues: [],
      fakes: [
        { id: 'fk-goh-01', text: 'He built his virtual marketing team in ChatGPT, with one chat per team member.' },
        { id: 'fk-goh-02', text: 'His demo campaign was for a Nike running shoe.' },
        { id: 'fk-goh-03', text: 'The reviewer agent scored his chosen creative direction 9/10.' },
        { id: 'fk-goh-04', text: 'He said you should paste the brief into every conversation again.' },
        { id: 'fk-goh-05', text: 'He used Claude to make all the campaign images.' },
        { id: 'fk-goh-06', text: 'He said AI will definitely become better at judgment than people.' }
      ],
      best: 0
    },
    createdAt: 1794528000000,
    updatedAt: 1794528000000
  },
  {
    id: 'seed-nick-goh-linkedin',
    name: 'Cindy Leong',
    role: 'Helps independent agencies grow their marketing on LinkedIn',
    org: 'LinkedIn',
    date: '2026-11-19',
    time: '',
    topic: 'How to use LinkedIn strategically: the LinkedIn ecosystem, audience strategy, B2B buying, and how AI search is changing brand discovery.',
    link: '',
    status: 'done',
    research: [],
    questions: [
      {
        id: 'q-li-01',
        text: 'Is "Open to work" something you switch on yourself, or does LinkedIn decide it for you?',
        star: false,
        asked: true,
        answer: 'You opt in yourself. If you select the feature on your profile, an "Open to work" badge appears.'
      },
      {
        id: 'q-li-02',
        text: 'With video and more personal posts in the feed, is LinkedIn turning into another social media app instead of a professional network?',
        star: false,
        asked: true,
        answer: "Its positioning is still professional, and LinkedIn tells members to post professional content. But the line between professional and personal is hard to draw (for example, some people think wishing a boss or client happy birthday is fine, others don't). Engagement helps show what people actually want to see."
      },
      {
        id: 'q-li-03',
        text: 'Executives want help with personal branding, but companies don\'t like spending their budget on one person. How should an agency balance personal branding with company marketing?',
        star: false,
        asked: true,
        answer: "It's still a challenge to convince leaders and companies. Make sure the person's posts are tied to the company and its products. There is always a risk if that person becomes bigger than the brand or leaves, but you can make the best use of their expertise while they are there."
      }
    ],
    notes: "The speaker works at LinkedIn with independent agencies, helping them invest more on LinkedIn with the right training, products, insights and capabilities so they can grow their clients and themselves. The session covered four parts: the LinkedIn ecosystem, audience strategy, brand strategy, and a short look at ad formats.\n\nLinkedIn's vision is to create economic opportunity for every member of the global workforce, by connecting professionals to make them more successful and productive. It has four main products: Talent Solutions (hiring), Marketing Solutions (advertising, the speaker's team), LinkedIn Learning (around 25,000 courses, also free through Singapore's NLB app) and Sales Navigator. It started as a networking and jobs platform, then invested in the feed and news, and now sees itself as both a publisher and a professional social network.\n\nAudience: around 1.3 billion members and 130 million decision makers, with a very high trust score because fake profiles are hard to create. India is the biggest market outside the US, and LinkedIn is not available in China.\n\nB2B buying is slow and complex: long buying cycles (about 10 months), buying groups of around 6 people in small companies and up to 20 in large ones, only about 5% of buyers in the market at any time, and 40 to 60% of deals lost because the group can't agree. Buyers fear messing up more than missing out, so they pick safe, well-known brands they can defend (\"nobody gets fired for buying IBM\"). Most buyers already have brands in mind from day one, so brand building matters, not just lead generation. Most B2B buyers are now Millennials or Gen Z, who dislike gated content and want video and AI transparency.\n\nLinkedIn is also a strong place for B2C, especially premium products, by targeting life moments like promotions and new jobs, and affluent audience segments.\n\nBrand discovery is changing because of AI: people now ask ChatGPT or Gemini instead of searching, and most B2B buying groups use AI tools before they talk to sales. In LinkedIn's research, LinkedIn is the second most cited source across AI platforms (YouTube is first because of its automatic transcripts) and the most cited source for professional questions. AI tools favour content that shows real experience, expertise, authority and trust.\n\nNote: the numbers above come from an automatic transcript that was hard to read in places. Double-check any figure before using it, and the speaker's job title.",
    takeaways: [
      { id: 'tk-li-01', text: "Know the platform before you use it strategically. LinkedIn's vision is to create economic opportunity for every member of the global workforce, and everything it builds aims to make professionals more successful and productive." },
      { id: 'tk-li-02', text: 'LinkedIn has four main products: Talent Solutions (hiring), Marketing Solutions (advertising), LinkedIn Learning and Sales Navigator.' },
      { id: 'tk-li-03', text: 'It has grown from a networking and jobs site into both a publisher and a professional social network, with very high trust because fake profiles are hard to create.' },
      { id: 'tk-li-04', text: 'B2B buying is slow and involves many people: a long buying cycle (about 10 months) and buying groups of around 6 people in small companies and up to 20 in large ones, many of whom never use the product.' },
      { id: 'tk-li-05', text: 'Only about 5% of B2B buyers are in the market at any one time, and 40 to 60% of deals are lost because the group cannot agree.' },
      { id: 'tk-li-06', text: 'B2B buyers fear messing up more than missing out. They choose safe, well-known brands they can defend, so being known to the whole buying group from day one matters more than features.' },
      { id: 'tk-li-07', text: 'Most B2B buyers are now Millennials or Gen Z. They dislike gated content (forms before a download), prefer video and podcasts, and want to know what was made with AI.' },
      { id: 'tk-li-08', text: 'LinkedIn works for B2C too, especially premium products: target life moments such as promotions and new jobs, and affluent audience segments.' },
      { id: 'tk-li-09', text: 'AI is changing discovery. Most B2B buying groups ask ChatGPT, Gemini or other AI tools before talking to sales, and many AI searches end without a click.' },
      { id: 'tk-li-10', text: "In LinkedIn's research it is the second most cited source across AI platforms (YouTube is first thanks to automatic transcripts) and the most cited for professional questions." },
      { id: 'tk-li-11', text: 'To be picked up by AI, publish detailed, structured content that shows real experience and expertise, get mentioned by trusted sources, encourage leaders to post thought leadership, and always add transcripts to videos.' }
    ],
    game: {
      trues: [],
      fakes: [
        { id: 'fk-li-01', text: "LinkedIn's biggest market outside the US is China." },
        { id: 'fk-li-02', text: 'Most B2B buyers are ready to buy at any given moment.' },
        { id: 'fk-li-03', text: 'B2B buyers mainly worry about missing out on the cheapest deal.' },
        { id: 'fk-li-04', text: 'Gen Z buyers are happy to fill in a form to download a white paper.' },
        { id: 'fk-li-05', text: 'Reddit is now the most cited source across AI platforms.' },
        { id: 'fk-li-06', text: "AI tools can watch videos, so transcripts don't matter." },
        { id: 'fk-li-07', text: 'LinkedIn switches "Open to work" on automatically when you leave a job.' }
      ],
      best: 0
    },
    createdAt: 1795046400000,
    updatedAt: 1795046400000
  },
  {
    id: 'seed-speaker-3',
    name: 'Speaker 3 (name to confirm)',
    role: 'Leads sales for a generative AI creative-automation platform; former founder of VR and data analytics companies',
    org: '',
    date: '2026-12-04',
    time: '',
    topic: 'Networking that gets you remembered, building a career and a business in Singapore and Southeast Asia, and lessons from 15 years as an entrepreneur.',
    link: '',
    status: 'done',
    research: [
      { id: 'r-s3-01', kind: 'source', link: '', text: 'Book they recommended: "Never Eat Alone" by Keith Ferrazzi, about building relationships and a network. It helped them find people who became partners and customers.' },
      { id: 'r-s3-02', kind: 'background', link: '', text: "Xerox's business model (their example): companies don't buy the machines, they pay a subscription and are charged per page printed. Boring-looking businesses can make a lot of money." },
      { id: 'r-s3-03', kind: 'background', link: 'https://www.mom.gov.sg/passes-and-permits/employment-pass', text: "Foreigners working in Singapore need a work pass with a minimum qualifying salary that rises with age and is higher in financial services. Check the Ministry of Manpower's current figures; the numbers in the transcript were unclear." },
      { id: 'r-s3-04', kind: 'background', link: '', text: 'Copycat model (their example): Rocket Internet copied business models that worked in the US, launched them in new markets before the big players arrived, and sold them, for example Lazada to Alibaba.' },
      { id: 'r-s3-05', kind: 'idea', link: '', text: 'Their tip: target AI companies with a Singapore hub, but expect huge competition (an Anthropic job post in Singapore reportedly drew 500 to 700 applications in the first hour). A referral from someone who remembers you is the easiest way in.' }
    ],
    questions: [
      {
        id: 'q-s3-01',
        text: 'Coming from Russia, how did you navigate relationship-building in Asia, where business is all about relationships?',
        star: false,
        asked: true,
        answer: "Russian business culture is also about long-term relationships, so it came naturally. In Malaysia and Indonesia, relationships built over dinners and social events are stronger than a contract. Because they kept good relationships, they were paid on 100+ projects with very few problems. Living in Singapore for 15 years also shows commitment to the region, which builds credibility, and understanding Chinese business culture helps across the region."
      },
      {
        id: 'q-s3-02',
        text: 'Going into a business nobody else is looking at means an unproven market, and later competitors flood in. How do you handle those two risks?',
        star: true,
        asked: true,
        answer: "Use Singapore's position: watch what is already working in the US and Europe (they followed festivals like SXSW for virtual reality) and bring it here 6 to 12 months before everyone else. You don't have to invent from scratch; copy, adapt and execute well, like Rocket Internet did. Before building, test the idea with your network and ask for a small paid pilot (around $3,000 to $5,000) to see if people will really pay."
      },
      {
        id: 'q-s3-03',
        text: 'Big corporations are slow to pay. Should a startup start with smaller clients first to avoid cash-flow problems?',
        star: false,
        asked: true,
        answer: "Selling a $5,000, $10,000 or $50,000 project takes about the same amount of paperwork. Start with smaller companies, local businesses and people you like working with. With big companies, vendor registration alone can take 1 to 6 months before payment terms even start. Build trusted relationships with everyone, including procurement, so you get paid faster."
      },
      {
        id: 'q-s3-04',
        text: 'Why is Dubai good for a holiday but not for living?',
        star: false,
        asked: true,
        answer: "Two reasons in their experience: many scammers, because the bar to move there is low, and wages for entry-level roles are pushed down because employers can hire from much larger nearby labour markets. Unless a big international company sends you there, they think it is harder than Singapore. Abu Dhabi might be a better option."
      },
      {
        id: 'q-s3-05',
        text: 'What was your biggest networking mistake early in your career?',
        star: false,
        asked: true,
        answer: "Only going to events where they already knew someone, or bringing a friend along and then just talking to that friend. The best approach is to organise your own events, such as a business breakfast or dinner for about 10 selected guests, which gives you more personal connections and more control. Also prepare a short pitch about yourself; \"I'm a student\" isn't enough."
      },
      {
        id: 'q-s3-06',
        text: 'Should I start in a bigger market instead of Singapore?',
        star: false,
        asked: true,
        answer: "Consider Malaysia as a base: costs (rent, food, salaries) are roughly three times lower, it has about 35 million people, and a product certified there can more easily reach Indonesia because the languages are similar. Johor is close enough to drive to Singapore for meetings. Other cities may have smaller professional communities, so you could feel isolated."
      },
      {
        id: 'q-s3-07',
        text: 'How can a smaller company compete with big networks that are building their own AI platforms?',
        star: false,
        asked: true,
        answer: "Stay focused on a niche. Big companies won't enter a market that is too small to be worth it for them. Their example was Shimano, which dominates bicycle parts because the market is too small for bigger companies to bother with."
      }
    ],
    notes: "The speaker has run sessions for startups, founders and entrepreneurs, and this was their third session with the class. Born in Russia, they have lived in Singapore for 15 years, worked at Microsoft, built and sold a virtual reality business, ran a data analytics startup, and now lead sales for a generative AI platform that helps brands scale their advertising creative.\n\nNetworking: who gets the attention at an event\n- Their rough split: the speakers get about 60% of the attention, the organisers and moderators about 30%, and the people who ask questions get the rest.\n- Students rarely have enough experience to be speakers yet, but becoming an organiser or moderator is easy: invite someone interesting (for example from the French business community in Singapore) with an angle that's good for them.\n- Asking a good question is the most underused strategy. They learned it from a very well-connected mentor who runs a business club in Dubai.\n\nHow to ask a question so people remember you\n- First introduce yourself in about 10 seconds: your name, what you study or do, relevant experience, and what you're working on. Then ask. This presents you to the whole room, so people can come to you afterwards.\n- Afterwards, don't line up the moment the speaker finishes, because they may be rushing. Follow up personally later, share something useful (for example an article or a book) and connect on LinkedIn.\n- At every event they meet hundreds of people but only remember about five: the ones who asked smart questions, explained their idea and understood the etiquette. They don't think AI will replace personal connection.\n- Sit in the front row at events. Speakers see you, and it's an easy way to start a connection.\n- The lecturer added that the guest speakers (brand managers, directors, C-suite) often look for interns and ask who stood out, so being remembered matters.\n\nTheir story\n- Grew up in a military family in a city in Russia known for tigers.\n- Got into Microsoft through a competition with 100+ candidates where usually only one is hired. They stood out by connecting with people and asking good questions. In a forecasting task their number was far off, but the interviewers cared about how they thought, not the exact figure.\n- Changed jobs five times in five years and raised their salary five times, because each move came with a raise of around 50%.\n- Had offers from Microsoft and Xerox before leaving Russia. Came to Singapore planning to stay six months and has stayed 15 years.\n- Worked in high-performance computing, selling very expensive workstations. Lesson: always look at what the product is used for (for example a medical school using workstations for vaccine research), not just the machine.\n- Saw a virtual reality system costing about half a million dollars when a headset cost about $2,000, and started a VR company. It grew from 1 to 10 to 100 customers in about 10 years. The first project took nine months and was partly a disaster (they practically lived at the production site), but it ended as a success.\n- Made a low-budget VR film that was shortlisted at a Hollywood film festival alongside a much more expensive project by a famous VR pioneer. The recognition helped with media coverage and investment.\n- After 10 years, sold the VR business to an agency.\n- Then co-founded a data analytics startup with a computer science PhD: harvesting social media data (tens of thousands of posts) to show brands what audiences think and feel and which message or video works. It was selected for a Singapore government programme that co-funds up to about 70% of a client's project, a big advantage in sales, and for an Asia-Pacific accelerator.\n- About six or seven months ago they were recruited to lead sales at a generative AI creative-automation company. They are measured on meetings, dinners and deals, and build their regional network on every trip.\n\nSingapore and the region\n- Singapore is their favourite base: low taxes, safety, high-quality people and an unmatched community. Paying to live here is paying for access to great people.\n- Getting a job as a foreigner is harder than 10 to 15 years ago (work pass salary requirements, hiring ratios), so don't compare yourself with older stories, and don't get discouraged.\n- Their views on other hubs: Dubai is good to visit but has many scammers and low wages for junior roles; Hong Kong is becoming more China-facing and Chinese language matters more; Europe faces high taxes and instability.\n- Malaysia is a smart base for a startup: roughly three times cheaper, 35 million people, a gateway to Indonesia, and Johor is a short drive from Singapore.\n\nLessons for starting a business\n- Cash flow kills startups. Big corporations can take 1 to 6 months just to register you as a vendor, then months more to pay. Start with smaller clients and build relationships with procurement and finance.\n- You don't have to invent something new. Watch what works in the US, Europe or China and bring it to Singapore 6 to 12 months early.\n- Test ideas with your network first, and ask for a small paid pilot to prove people will pay.\n- Find a niche that big companies won't bother entering.\n\nAI and careers\n- Their current platform turns one ad into thousands of versions with different prices, languages and markets. For example, a snack brand can need around 2,000 assets. Work that once needed 100 people in a studio can now be done by a handful.\n- A friend's company in Europe has 50 employees; theirs has five in Singapore with similar revenue. Being an efficient \"asset\" who uses these tools matters more than ever.\n- The hottest AI companies (such as Anthropic and ElevenLabs) have hubs in Singapore, but competition for those jobs is intense, so referrals and connections are the realistic way in. Many senior people who lost jobs found new ones through connections, not applications.\n\nNote: this summary comes from an automatic transcript that was hard to read in places. The speaker's name wasn't clear, and some company names and numbers are best guesses. Double-check before quoting.",
    takeaways: [
      { id: 'tk-s3-01', text: 'At events, speakers get about 60% of the attention, organisers and moderators about 30%, and question-askers the rest. Students can easily become organisers or moderators, and anyone can ask a good question.' },
      { id: 'tk-s3-02', text: 'Introduce yourself in about 10 seconds before your question: name, what you do or study, relevant experience and what you are working on. You are presenting yourself to the whole room.' },
      { id: 'tk-s3-03', text: "Don't line up the moment a speaker finishes. Follow up personally later, share something useful, and connect on LinkedIn." },
      { id: 'tk-s3-04', text: 'Speakers remember only a handful of people: those who ask smart questions, explain their idea and know the etiquette. Personal connection is something AI will not replace.' },
      { id: 'tk-s3-05', text: "Don't stick with the friend you came with, and go beyond events where you already know people. Organising your own small event (a breakfast or dinner for about 10 people) builds stronger connections." },
      { id: 'tk-s3-06', text: 'Look at what a product is used for, not just the product. Selling expensive workstations made sense once they focused on uses like vaccine research.' },
      { id: 'tk-s3-07', text: 'Recruiters care how you think more than whether you get the exact answer. Their Microsoft forecast was far off, and they were still hired.' },
      { id: 'tk-s3-08', text: 'Cash flow is the biggest danger for a startup. Big companies can take months to register and pay you, so start with smaller clients and build relationships with procurement.' },
      { id: 'tk-s3-09', text: "You don't need a brand-new idea. Spot what works in the US, Europe or China and bring it to Singapore 6 to 12 months early, then validate it with a small paid pilot." },
      { id: 'tk-s3-10', text: 'Find a niche big companies will not bother entering, like Shimano in bicycle parts.' },
      { id: 'tk-s3-11', text: 'Singapore is a strong base (low taxes, safety, great people), and Malaysia is a cheaper base with access to Indonesia. Getting a job as a foreigner is harder now, so build connections and referrals.' },
      { id: 'tk-s3-12', text: 'AI creative tools let a handful of people do work that once took a studio of 100. Being efficient with these tools makes you an asset to a company.' }
    ],
    cards: [
      { id: 'c-s3-01', front: 'How does attention split at an event, in their view?', back: 'Speakers about 60%, organisers and moderators about 30%, people who ask questions the rest.' },
      { id: 'c-s3-02', front: 'What should you say before asking a speaker a question?', back: 'A 10-second introduction: your name, what you study or do, relevant experience and what you are working on.' },
      { id: 'c-s3-03', front: 'What should you do after the talk instead of lining up straight away?', back: 'Follow up personally later, share something useful (an article or book) and connect on LinkedIn.' },
      { id: 'c-s3-04', front: 'Which book did they recommend for networking?', back: '"Never Eat Alone" by Keith Ferrazzi.' },
      { id: 'c-s3-05', front: 'Where should you sit at an event, and why?', back: 'In the front row, so the speakers see you and you can start a connection.' },
      { id: 'c-s3-06', front: 'What was their biggest early networking mistake?', back: 'Only going to events where they knew someone, or bringing a friend and talking only to them.' },
      { id: 'c-s3-07', front: "How does Xerox make money, in their example?", back: 'Customers pay a subscription and are charged per page printed, instead of buying the machines.' },
      { id: 'c-s3-08', front: 'How many times did they change jobs in five years, and why?', back: 'Five times, raising their salary five times, because each move brought a raise of around 50%.' },
      { id: 'c-s3-09', front: 'Why did their first VR project nearly fail?', back: 'It took nine months and was partly a disaster; they practically lived at the production site. It still ended as a success.' },
      { id: 'c-s3-10', front: 'What is the biggest risk when a startup sells to big corporations?', back: 'Cash flow: vendor registration can take 1 to 6 months, then payment can take many more.' },
      { id: 'c-s3-11', front: 'How should you test a startup idea before building it?', back: 'Pitch it to your network and ask for a small paid pilot (around $3,000 to $5,000).' },
      { id: 'c-s3-12', front: 'What is the "copycat" approach they described?', back: 'Take a model that works in the US, Europe or China, bring it to a new market early and execute well (like Rocket Internet with Lazada).' },
      { id: 'c-s3-13', front: 'Why might Malaysia be a good base for a startup?', back: 'Costs are about three times lower, it has about 35 million people, and it opens the way to Indonesia.' },
      { id: 'c-s3-14', front: 'What does their current AI platform do?', back: 'Turns one ad into thousands of versions with different prices, languages and markets, so a handful of people can do what once took a big studio.' },
      { id: 'c-s3-15', front: 'What is the easiest way into a popular AI company in Singapore?', back: 'A referral from someone who remembers you. Public job posts can get hundreds of applications in the first hour.' }
    ],
    game: {
      trues: [],
      fakes: [
        { id: 'fk-s3-01', text: 'Speakers get only about 10% of the attention at an event.' },
        { id: 'fk-s3-02', text: 'The best time to meet a speaker is to line up the second they finish talking.' },
        { id: 'fk-s3-03', text: 'They were hired at Microsoft because their forecast was exactly right.' },
        { id: 'fk-s3-04', text: 'They came to Singapore planning to stay 15 years.' },
        { id: 'fk-s3-05', text: 'Big corporations usually pay startups within a week.' },
        { id: 'fk-s3-06', text: 'Selling a $50,000 project takes far more paperwork than selling a $5,000 one.' },
        { id: 'fk-s3-07', text: 'They said Dubai is the best city in the region to build a career.' },
        { id: 'fk-s3-08', text: 'Their recommended networking book is "Never Lunch Alone".' }
      ],
      best: 0
    },
    createdAt: 1796342400000,
    updatedAt: 1796342400000
  }
];
