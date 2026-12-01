import type { ProjectCaseStudy, StoryChapter, TeamPersona } from '@/types/story';

export const STORY_CHAPTERS: StoryChapter[] = [
  { id: 'intro', number: '01', label: 'Introduction' },
  { id: 'journey', number: '02', label: 'The Journey' },
  { id: 'work', number: '03', label: 'Case Studies' },
  { id: 'team', number: '04', label: 'Team & Craft' },
  { id: 'contact', number: '05', label: 'Connect' },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 1,
    title: 'Project Alpha',
    role: 'Lead IT Project Manager',
    timeframe: 'Q1–Q2 · 6 Sprints',
    summary: 'Mobile app launch across 3 platforms in 6 sprints, delivered on schedule.',
    details:
      'Led a cross-functional team of 12 developers and designers to deliver a fintech mobile application for iOS, Android, and Web. Structured two-week Agile sprints, unified QA sign-off gates, and maintained full stakeholder alignment from discovery to store launch.',
    impact: '3 platforms shipped simultaneously with zero critical post-launch regressions',
    tech: ['React Native', 'Node.js', 'AWS', 'Firebase'],
    metrics: { team: 12, sprints: 6, completion: 100 },
  },
  {
    id: 2,
    title: 'Current Stack',
    role: 'Delivery Toolchain Architecture',
    timeframe: 'Ongoing · 12 Sprints',
    summary: 'Integrated delivery workflow uniting product planning, design, and engineering.',
    details:
      'Modern project management toolchain enabling seamless collaboration across distributed teams. Connected Jira sprint velocity tracking with Confluence architecture specs, Figma handoff pipelines, GitHub CI/CD checks, and automated Slack release summaries.',
    impact: '34% faster design-to-engineering handoff across distributed squads',
    tech: ['Jira', 'Confluence', 'Figma', 'GitHub', 'Slack'],
    metrics: { team: 8, sprints: 12, completion: 85 },
  },
  {
    id: 3,
    title: 'Project Beta',
    role: 'Program & Delivery Lead',
    timeframe: 'Q3–Q4 · 8 Sprints',
    summary: 'Enterprise analytics dashboard reaching 200% adoption within 90 days.',
    details:
      'Spearheaded the architecture and rollout of a real-time analytics dashboard for enterprise clients. Ran weekly customer feedback loops, prioritized high-leverage telemetry workflows, and delivered iterative releases that drove rapid organization-wide adoption.',
    impact: '200% user adoption within 90 days of general availability',
    tech: ['React', 'TypeScript', 'PostgreSQL', 'Docker'],
    metrics: { team: 15, sprints: 8, completion: 100 },
  },
];

export const DELIVERY_MODES = [
  {
    id: 'roadmap',
    label: 'Roadmap Planning',
    headline: 'Turning ambiguous goals into sequenced milestones',
    summary:
      'Aligning product vision, engineering capacity, and executive milestones into an actionable quarterly roadmap.',
    steps: [
      { phase: 'Discovery & Scope', status: 'Aligned', progress: 100 },
      { phase: 'Architecture Sign-off', status: 'Verified', progress: 100 },
      { phase: 'Milestone Sequencing', status: 'Active', progress: 88 },
    ],
    yaqootLine:
      'Every successful release starts with clear scope boundaries and realistic sprint capacity.',
  },
  {
    id: 'sprint',
    label: 'Sprint Execution',
    headline: 'Keeping distributed teams unblocked every single day',
    summary:
      'Running crisp standups, transparent backlog grooming, and automated CI visibility so engineers stay in deep flow.',
    steps: [
      { phase: 'Sprint Velocity', status: '42 pts / sprint', progress: 94 },
      { phase: 'PR Review SLA', status: '< 4 hrs avg', progress: 92 },
      { phase: 'Release Readiness', status: 'On Track', progress: 96 },
    ],
    yaqootLine:
      'My job is clearing blockers before they slow down the people building the product.',
  },
  {
    id: 'risk',
    label: 'Risk Mitigation',
    headline: 'Spotting delivery bottlenecks weeks ahead of launch',
    summary:
      'Proactive dependency mapping, staged rollout gates, and calm stakeholder communication under deadline pressure.',
    steps: [
      { phase: 'Dependency Matrix', status: 'Monitored', progress: 100 },
      { phase: 'Rollback Drills', status: 'Tested', progress: 100 },
      { phase: 'Stakeholder Sync', status: 'Weekly', progress: 95 },
    ],
    yaqootLine:
      'Surprises belong in storytelling, never on release day. We surface risks early and solve them together.',
  },
] as const;

export const TEAM_PERSONAS: TeamPersona[] = [
  {
    id: 'yaqoot',
    name: 'Yaqoot',
    role: 'IT Project Manager',
    pillar: 'Leadership & Clarity',
    quote: 'Great products are built by great teams with shared clarity.',
    detail:
      'I bridge engineering depth and stakeholder expectations—translating complex technical trade-offs into clear, confident decisions.',
    pose: 'talk',
    expression: 'happy',
  },
  {
    id: 'maya',
    name: 'Maya',
    role: 'Lead Systems Engineer',
    pillar: 'Collaboration & Craft',
    quote: 'Yaqoot protects engineering focus while keeping every dependency visible.',
    detail:
      'With structured sprints and early architecture reviews, our team ships cross-platform releases without last-minute firefighting.',
    pose: 'point',
    expression: 'focused',
  },
  {
    id: 'tariq',
    name: 'Tariq',
    role: 'Principal Product Designer',
    pillar: 'Communication & Innovation',
    quote: 'Design and engineering stay tightly synced from day-one wireframes to QA.',
    detail:
      'Weekly design-dev critiques and shared Figma-to-Jira workflows ensure zero translation loss between user intent and shipped UI.',
    pose: 'wave',
    expression: 'happy',
  },
];

export const YAQOOT_INTRO_DIALOGUES = [
  "Hi, I'm Yaqoot. Welcome to my interactive studio—click me or scroll to step through my story.",
  'Over the past 5+ years, I have led global teams to ship web and mobile products on time.',
  'Want to see how we plan roadmaps, run sprints, and ship with calm precision? Let’s walk through.',
];
