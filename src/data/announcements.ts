import type { Announcement, LeadershipMessage, MeetingOutcome } from '../types';

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    title: '🚀 ConnectHQ 2.0 Launch — Our Platform Goes Live Today!',
    content: 'We are thrilled to announce the official launch of ConnectHQ 2.0, our new corporate intranet platform. This is the central home for our entire organization — where you can stay informed, connected, and celebrated. Explore your dashboard, update your profile, and start connecting with colleagues across departments. This platform is built for all of us — by all of us.\n\nKey highlights:\n• Unified employee directory with skill search\n• Recognition & celebrations hub\n• Leadership corner with vision and monthly updates\n• Engagement calendar with RSVP\n• Knowledge base and document hub\n• Team forums and community spaces',
    category: 'company',
    authorId: 'u1',
    publishedAt: '2026-05-21T09:00:00Z',
    pinned: true,
    tags: ['platform', 'launch', 'milestone'],
    reactions: [
      { emoji: '🎉', label: 'Celebrate', userIds: ['u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8'] },
      { emoji: '❤️', label: 'Love', userIds: ['u9', 'u10', 'u11'] },
      { emoji: '🚀', label: 'Rocket', userIds: ['u12', 'u13'] },
    ],
    comments: [
      { id: 'c1', authorId: 'u3', content: 'This looks amazing! The UI is so clean. Kudos to the team! 👏', createdAt: '2026-05-21T09:30:00Z', likes: ['u4', 'u5'] },
      { id: 'c2', authorId: 'u6', content: 'Finally a platform that actually looks good. The design team worked hard on this!', createdAt: '2026-05-21T10:00:00Z', likes: ['u3', 'u2'] },
    ],
    visibleTo: 'all',
  },
  {
    id: 'a2',
    title: '📋 Updated Work From Home Policy — Effective June 1st',
    content: 'Following extensive feedback from our People Survey, we are updating our Work From Home policy. Key changes include:\n\n• Hybrid model: 3 days office, 2 days WFH (flexible to team needs)\n• Core hours: 10 AM – 4 PM IST (overlap window for all time zones)\n• WFH equipment support: ₹15,000 annual allowance for home office setup\n• Dedicated WFH days: Wednesday and Friday are designated WFH days company-wide\n\nThis policy applies to all full-time employees effective June 1st, 2026. Please read the full document in the Knowledge Hub under Policies.',
    category: 'policy',
    authorId: 'u2',
    publishedAt: '2026-05-18T10:00:00Z',
    pinned: true,
    tags: ['policy', 'WFH', 'hybrid'],
    reactions: [
      { emoji: '👍', label: 'Like', userIds: ['u3', 'u4', 'u5', 'u6', 'u7'] },
      { emoji: '🎉', label: 'Celebrate', userIds: ['u8', 'u9'] },
    ],
    comments: [
      { id: 'c3', authorId: 'u4', content: 'Love this update! The flexibility is great.', createdAt: '2026-05-18T11:00:00Z', likes: ['u5', 'u6'] },
    ],
    visibleTo: 'all',
  },
  {
    id: 'a3',
    title: '🏆 Q1 2026 — Record Revenue Quarter! ₹48 Crore ARR Achieved',
    content: 'We are incredibly proud to share that Q1 2026 has been our best quarter ever! We achieved ₹48 Crore in Annual Recurring Revenue, representing 67% YoY growth. This is a testament to every single person in this organization — from the sales warriors who closed deals, to the engineers who kept the product running flawlessly, to operations who ensured seamless delivery.\n\n• New enterprise logos: 14 (including 3 Fortune 500 companies)\n• NPS Score: 72 (industry benchmark: 45)\n• Gross Revenue Churn: 0.8%\n• Net Revenue Retention: 138%\n\nMore details will be shared in the Monthly Leadership Meet on May 28th.',
    category: 'achievement',
    authorId: 'u1',
    publishedAt: '2026-05-15T09:00:00Z',
    pinned: false,
    tags: ['revenue', 'milestone', 'Q1'],
    reactions: [
      { emoji: '🎉', label: 'Celebrate', userIds: ['u2', 'u3', 'u4', 'u5', 'u6', 'u7', 'u8', 'u9', 'u10'] },
      { emoji: '🚀', label: 'Rocket', userIds: ['u11', 'u12', 'u13'] },
      { emoji: '💪', label: 'Strong', userIds: ['u14', 'u15'] },
    ],
    comments: [
      { id: 'c4', authorId: 'u7', content: 'Incredible achievement team! This is what happens when everyone pulls together 💪', createdAt: '2026-05-15T10:00:00Z', likes: ['u1', 'u2', 'u3'] },
      { id: 'c5', authorId: 'u3', content: 'The engineering team is so proud to have contributed to this milestone!', createdAt: '2026-05-15T11:00:00Z', likes: ['u4', 'u5'] },
    ],
    visibleTo: 'all',
  },
  {
    id: 'a4',
    title: '🎓 Learning & Development: New Learning Paths Available',
    content: 'We\'ve partnered with Coursera, Udemy Business, and LinkedIn Learning to bring world-class learning to every ConnectHQ employee. New learning paths available:\n\n• Data Science & AI (for everyone)\n• Leadership Foundations (for senior ICs and above)\n• Cloud & DevOps Mastery (Engineering)\n• Sales Excellence Program (Sales)\n• Design Thinking & Prototyping (Design & Product)\n\nEach employee now has a ₹25,000 annual L&D budget. Request access via HR portal.',
    category: 'event',
    authorId: 'u2',
    publishedAt: '2026-05-10T09:00:00Z',
    pinned: false,
    tags: ['L&D', 'learning', 'growth'],
    reactions: [
      { emoji: '📚', label: 'Books', userIds: ['u3', 'u4', 'u5'] },
      { emoji: '👍', label: 'Like', userIds: ['u6', 'u7', 'u8'] },
    ],
    comments: [],
    visibleTo: 'all',
  },
  {
    id: 'a5',
    title: '⚠️ Office Closure: May 26th (Maharashtra Day Holiday)',
    content: 'The Bangalore and Mumbai offices will be closed on Monday, May 26th, 2026 for Maharashtra Day. Hyderabad office will remain open. All employees are requested to plan accordingly. Emergency contact: ops@connecthq.com',
    category: 'urgent',
    authorId: 'u14',
    publishedAt: '2026-05-19T09:00:00Z',
    pinned: false,
    tags: ['holiday', 'office'],
    reactions: [{ emoji: '👍', label: 'Like', userIds: ['u3', 'u4'] }],
    comments: [],
    visibleTo: 'all',
  },
  {
    id: 'a6',
    title: '🌟 New Engineering Standards & Code Review Guidelines',
    content: 'The Engineering team has finalized updated coding standards and code review guidelines. These apply to all engineers from June 1st.\n\nKey updates:\n• PR size limit: 400 lines of code max\n• Review turnaround: 24 hours SLA\n• Required: unit tests for all new features\n• Deployment checklist updated in Notion',
    category: 'policy',
    authorId: 'u3',
    publishedAt: '2026-05-08T10:00:00Z',
    pinned: false,
    tags: ['engineering', 'standards', 'process'],
    reactions: [{ emoji: '👍', label: 'Like', userIds: ['u4', 'u5', 'u11', 'u15'] }],
    comments: [
      { id: 'c6', authorId: 'u4', content: 'These changes will make our codebase so much cleaner!', createdAt: '2026-05-08T11:00:00Z', likes: ['u5'] },
    ],
    visibleTo: ['Engineering', 'Product'],
  },
];

export const LEADERSHIP_MESSAGES: LeadershipMessage[] = [
  {
    id: 'lm1',
    authorId: 'u1',
    title: 'Our Vision: Building the Operating System for Modern Work',
    content: `As we step into this exciting chapter, I want to take a moment to share where we are headed and why it matters.

We are building the operating system for modern work — a platform that doesn't just manage tasks, but amplifies human potential. Our mission is to help every organization on the planet unlock the full capabilities of their people.

In the next 18 months, we are focused on three pillars:

**1. Product Excellence**
Our product should not just meet expectations — it should redefine them. We are investing heavily in AI-native features that will reduce repetitive work by 60% for our customers.

**2. Customer Obsession**
Every customer should feel like our only customer. Our NPS target for 2026 is 80+ and we are going to get there through genuine empathy, fast resolution, and proactive communication.

**3. Culture as Competitive Advantage**
Our culture is our moat. The way we treat each other, celebrate wins, learn from failures, and support one another — this is what will sustain us through challenges and multiply our success.

I am deeply proud of what this team has built. We are just getting started. Let's go build something legendary. 🚀`,
    type: 'vision',
    publishedAt: '2026-05-01T09:00:00Z',
    reactions: [
      { emoji: '🔥', label: 'Fire', userIds: ['u2', 'u3', 'u4', 'u5', 'u6', 'u7'] },
      { emoji: '❤️', label: 'Love', userIds: ['u8', 'u9', 'u10'] },
    ],
    featured: true,
  },
  {
    id: 'lm2',
    authorId: 'u2',
    title: 'May People Update: What\'s New in People & Culture',
    content: `Dear ConnectHQ family,

This has been a month of incredible milestones — not just in business, but in how we are growing as a community and culture.

**People Highlights:**
- 3 internal promotions this month (Sneha → Lead Engineer, Karan → Senior FE Dev, Meera → Senior Brand Manager)
- Work anniversary celebrations for 5 team members
- 2 new joiners successfully onboarded
- Overall eNPS: 68 (up from 61 last quarter!)

**Culture Initiatives:**
- "Coffee Roulette" program launched — random coffee chats across departments
- "ConnectHQ Cares" volunteer day: 47 employees participated, 340 hours contributed
- First company-wide hackathon coming June 14-15!

**Coming Up:**
- Annual company offsite: July 18-20 in Coorg
- Mid-year performance conversations: June 1-30
- Leadership meets with all departments: May 28th

Thank you for being the culture you want to see. ❤️`,
    type: 'monthly-update',
    publishedAt: '2026-05-15T10:00:00Z',
    reactions: [
      { emoji: '❤️', label: 'Love', userIds: ['u3', 'u4', 'u5', 'u6'] },
      { emoji: '👏', label: 'Clap', userIds: ['u7', 'u8'] },
    ],
    featured: false,
  },
  {
    id: 'lm3',
    authorId: 'u3',
    title: 'Engineering: Our Technical Roadmap for H2 2026',
    content: `Team,

As we move into the second half of the year, I want to be transparent about what we are building and why.

**Platform Reliability (Q3 focus):**
We hit 99.97% uptime in Q1 — our best ever. Our target for 2026 is 99.99%. We are investing in distributed tracing, better observability, and chaos engineering practices.

**AI Features (Q3-Q4):**
Three major AI-powered features shipping in H2:
1. Smart Workflow Automation (August)
2. AI-Assisted Analytics Dashboard (September)
3. Natural Language Query Interface (November)

**Engineering Culture:**
We are doubling down on our 20% innovation time. Every engineer will have protected time every Friday to explore, learn, and build experiments. Some of our best features came from this time.

Excited for what we're building. Let's ship great things! ⚡`,
    type: 'message',
    publishedAt: '2026-05-10T09:00:00Z',
    reactions: [
      { emoji: '⚡', label: 'Energy', userIds: ['u4', 'u5', 'u11', 'u15'] },
      { emoji: '👍', label: 'Like', userIds: ['u6', 'u10'] },
    ],
    featured: false,
  },
];

export const MEETING_OUTCOMES: MeetingOutcome[] = [
  {
    id: 'mo1',
    month: 'April',
    year: 2026,
    title: 'April 2026 Leadership Connect — Monthly Outcomes',
    highlights: [
      'Q1 closed at ₹48Cr ARR — 67% YoY growth, best quarter ever',
      'Launched ConnectHQ in 3 new geographies: UAE, Singapore, Australia',
      'Engineering achieved 99.97% platform uptime for 3rd consecutive month',
      'Completed Series B fundraise — $12M raised, runway secured for 3 years',
      'NPS improved from 65 to 72 in Q1',
    ],
    decisions: [
      'Accelerate enterprise GTM — hire 5 enterprise AEs in Q2',
      'Launch AI features early — move Q4 features to Q3 where feasible',
      'Approve annual offsite budget for July — Coorg, 3 days',
      'Establish ConnectHQ Foundation for CSR activities',
      'Promote 3 internal candidates: Sneha (Lead Eng), Karan (Sr FE), Meera (Sr Brand)',
    ],
    nextSteps: [
      'Product team to share updated roadmap by May 15',
      'HR to finalize offsite logistics by May 31',
      'Sales to present enterprise GTM plan by May 20',
      'Finance to prepare Series B utilization plan by June 1',
    ],
    publishedAt: '2026-05-02T09:00:00Z',
    authorId: 'u2',
  },
  {
    id: 'mo2',
    month: 'March',
    year: 2026,
    title: 'March 2026 Leadership Connect — Monthly Outcomes',
    highlights: [
      'Closed 14 new enterprise logos in Q1 — including 3 Fortune 500',
      'Product shipped 47 features in Q1 (vs target of 38)',
      'Employee headcount grew from 78 to 94 — added 16 people in Q1',
      'Customer support CSAT improved to 4.7/5',
      'Launched ConnectHQ Mobile Beta — 500+ installs in first week',
    ],
    decisions: [
      'Extend mobile app beta to all employees',
      'Invest in customer success team — hire 3 CSMs',
      'Launch "ConnectHQ Academy" — customer education program',
      'Approve new engineering hub in Hyderabad',
    ],
    nextSteps: [
      'Engineering to finalize Hyderabad office setup by April 30',
      'CS team to launch Academy by April 15',
      'HR to kickoff CSM hiring immediately',
    ],
    publishedAt: '2026-04-03T09:00:00Z',
    authorId: 'u2',
  },
];
