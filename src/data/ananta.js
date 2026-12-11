// ============================================================
// ANANTA — Demo Data Studio
// All client records, sessions and reflections below are
// FICTIONAL demo data created for the ANANTA concept preview.
// ============================================================

const day = (n = 0) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}

export const TODAY = day(0)

// ---------- Shanthi's photographs (actual assets) ----------
export const PHOTOS = {
  mountain: '/photos/shanthi-01.jpg',   // mountain selfie, sunglasses
  saree: '/photos/shanthi-02.jpg',      // traditional saree
  indoor: '/photos/shanthi-03.jpg',     // candid indoor
  rock: '/photos/shanthi-04.jpg',       // reflective outdoor
  award: '/photos/shanthi-05.jpg',      // receiving an honour
  profile: '/photos/shanthi-06.jpg',    // professional portrait
  marble: '/photos/shanthi-07.jpg',     // editorial, green
  chair: '/photos/shanthi-08.jpg',      // seated, flowers
  floral: '/photos/shanthi-09.jpg'      // candid, blue floral
}

// ---------- Nature library ----------
export const NATURE = {
  himalaya: '/nature/hero-himalaya.jpg',
  lake: '/nature/alpine-lake.jpg',
  ocean: '/nature/ocean-sunset.jpg',
  underwater: '/nature/underwater-light.jpg',
  forest: '/nature/forest-mist.jpg',
  waterfall: '/nature/waterfall.jpg',
  meadow: '/nature/wildflower-meadow.jpg',
  galaxy: '/nature/galaxy-sky.jpg',
  river: '/nature/river-aerial.jpg',
  glacier: '/nature/glacier-peaks.jpg',
  botanical: '/nature/wildflower-meadow.jpg',
  sky: '/nature/hero-himalaya.jpg'
}

// ---------- Vocabulary ----------
export const STAGES = ['Exploring', 'Clarifying', 'Deepening', 'Rebuilding', 'Integrating']

export const AREAS = [
  'Life Mastery Coaching',
  'Hypnotherapy',
  'Past Life Regression',
  'Narcissistic Abuse Recovery',
  'Breakthrough Coaching',
  'Abuse Recovery Coaching',
  'REBT',
  'Psychodynamic Therapy',
  'ACT',
  'Trauma-Informed Care',
  'Relationship Challenges',
  'Purpose & Goals'
]

export const stageColor = (s) =>
  ({
    Exploring: '#DDA96D',
    Clarifying: '#50AAA0',
    Deepening: '#25374B',
    Rebuilding: '#E9B9A4',
    Integrating: '#24664E'
  }[s] || '#50AAA0')

// ---------- Clients (fictional) ----------
export const clients = [
  {
    id: 'ananya-rao',
    name: 'Ananya Rao',
    initials: 'AR',
    hue: 158,
    stage: 'Rebuilding',
    areas: ['Narcissistic Abuse Recovery', 'REBT'],
    status: 'active',
    since: 'Aug 2026',
    progress: 68,
    sessionsCount: 14,
    lastSession: day(-2),
    nextSession: `${day(0)}T10:30`,
    concern: 'Recovered from a long-term narcissistic relationship; rebuilding identity, boundaries and trust in herself.',
    goal: 'To feel steady, boundaried and quietly confident — without apologising for her own needs.',
    email: 'ananya.rao@example.com',
    phone: '+91 98••• ••210',
    intake: {
      source: 'Discovery call → intake completed',
      energy: 'Guarded but hopeful',
      sleep: 'Improving — 6–7 hours',
      support: 'One close friend, sister',
      notes: 'Arrived after leaving relationship. Strong insight; self-criticism is the main pattern to soften.'
    },
    timeline: [
      { date: day(-56), type: 'intake', title: 'Intake completed', body: 'Life story mapping, safety planning and values inventory collected.' },
      { date: day(-42), type: 'session', title: 'Session 6 · Naming the pattern', body: 'Identified the cycle of idealise–devalue–discard as a familiar childhood script.' },
      { date: day(-21), type: 'assignment', title: 'Submitted · Boundary Letter', body: 'Wrote an unsent letter naming three boundaries she wants to hold in future relationships.' },
      { date: day(-9), type: 'milestone', title: 'Milestone · First no', body: 'Said no to an unreasonable request at work without over-explaining. Huge step.' },
      { date: day(-2), type: 'session', title: 'Session 14 · Softening self-blame', body: 'REBT work on the belief "I should have seen it sooner". Distress dropped from 8 to 4.' }
    ],
    notes: [
      { date: day(-2), text: 'Responds well to structured journalling. Avoid pushing too fast on family-of-origin material.' },
      { date: day(-16), text: 'Homework adherence excellent when tasks are small and concrete.' }
    ],
    reflections: [
      { date: day(-2), text: 'I caught myself before the old apology spiral today. It felt strange, then it felt like air.' }
    ]
  },
  {
    id: 'vikram-menon',
    name: 'Vikram Menon',
    initials: 'VM',
    hue: 24,
    stage: 'Clarifying',
    areas: ['Life Mastery Coaching', 'Purpose & Goals'],
    status: 'active',
    since: 'Sep 2026',
    progress: 45,
    sessionsCount: 8,
    lastSession: day(-4),
    nextSession: `${day(1)}T16:00`,
    concern: 'Successful on paper, quietly restless — wants a life aligned with his own values rather than expectations.',
    goal: 'Design a career and year that is genuinely his, not his family’s script.',
    email: 'vikram.menon@example.com',
    phone: '+91 99••• ••884',
    intake: {
      source: 'Referral from past client',
      energy: 'Driven, slightly fatigued',
      sleep: '5–6 hours, mind racing at night',
      support: 'Wife, two college friends',
      notes: 'High achiever. Use vision-work and values clarification; keep sessions practical.'
    },
    timeline: [
      { date: day(-48), type: 'intake', title: 'Intake completed', body: 'Values card sort: autonomy and mastery ranked highest.' },
      { date: day(-30), type: 'session', title: 'Session 4 · The invisible scoreboard', body: 'Mapped how external validation quietly drives decisions.' },
      { date: day(-11), type: 'assignment', title: 'Submitted · Values Compass', body: 'Chose 5 core values — wrote how each shows up weekly.' },
      { date: day(-4), type: 'session', title: 'Session 8 · One honest goal', body: 'Articulated a single 12-month goal without hedging for the first time.' }
    ],
    notes: [{ date: day(-4), text: 'Ready for accountability structure — introduce weekly micro-commitments next session.' }],
    reflections: [{ date: day(-4), text: 'The goal finally feels like mine. I read it aloud and did not flinch.' }]
  },
  {
    id: 'priya-deshmukh',
    name: 'Priya Deshmukh',
    initials: 'PD',
    hue: 190,
    stage: 'Deepening',
    areas: ['Hypnotherapy', 'ACT'],
    status: 'active',
    since: 'Jul 2026',
    progress: 72,
    sessionsCount: 16,
    lastSession: day(-1),
    nextSession: `${day(6)}T11:00`,
    concern: 'Chronic performance anxiety before presentations; using hypnotherapy to rewire the body’s stress response.',
    goal: 'Walk into any room calm, present and self-trusting.',
    email: 'priya.deshmukh@example.com',
    phone: '+91 97••• ••451',
    intake: {
      source: 'Website enquiry',
      energy: 'Steady, motivated',
      sleep: 'Good since session 9',
      support: 'Partner, weekly yoga group',
      notes: 'Responds beautifully to imagery work. Track somatic markers session to session.'
    },
    timeline: [
      { date: day(-60), type: 'intake', title: 'Intake completed', body: 'Anxiety mapping: chest tightness before stage moments since college.' },
      { date: day(-35), type: 'session', title: 'Session 9 · Safe-place anchor', body: 'Built a vivid alpine-lake safe place; used successfully before a town hall.' },
      { date: day(-14), type: 'assignment', title: 'Submitted · Body Log', body: 'Two weeks of pre-event body check-ins submitted with patterns highlighted.' },
      { date: day(-1), type: 'session', title: 'Session 16 · Rehearsal in trance', body: 'Future-paced a board presentation. Reported calm 9/10 on arrival.' }
    ],
    notes: [{ date: day(-1), text: 'Consider tapering frequency to fortnightly once Q1 keynote is done.' }],
    reflections: [{ date: day(-1), text: 'I used the lake before the meeting. My hands did not shake once.' }]
  },
  {
    id: 'rahul-verma',
    name: 'Rahul Verma',
    initials: 'RV',
    hue: 8,
    stage: 'Exploring',
    areas: ['Breakthrough Coaching', 'Psychodynamic Therapy'],
    status: 'new',
    since: 'Dec 2026',
    progress: 18,
    sessionsCount: 2,
    lastSession: day(-6),
    nextSession: `${day(2)}T18:30`,
    concern: 'Recent breakup left him questioning patterns he keeps repeating in relationships.',
    goal: 'Understand the pattern, forgive himself, and choose differently next time.',
    email: 'rahul.verma@example.com',
    phone: '+91 96••• ••017',
    intake: {
      source: 'Instagram discovery call',
      energy: 'Raw, curious',
      sleep: 'Irregular',
      support: 'Roommate, one cousin',
      notes: 'New client — pace gently. Journaling prompts landing well.'
    },
    timeline: [
      { date: day(-9), type: 'intake', title: 'Discovery call', body: 'Fifty-minute clarity call; resonated with psychodynamic framing.' },
      { date: day(-6), type: 'session', title: 'Session 2 · The first thread', body: 'Traced the current breakup back to an old fear of abandonment.' }
    ],
    notes: [{ date: day(-6), text: 'Watch for over-intellectualising feelings; invite body awareness slowly.' }],
    reflections: []
  },
  {
    id: 'meera-iyer',
    name: 'Meera Iyer',
    initials: 'MI',
    hue: 268,
    stage: 'Deepening',
    areas: ['Past Life Regression', 'Trauma-Informed Care'],
    status: 'active',
    since: 'Jun 2026',
    progress: 55,
    sessionsCount: 11,
    lastSession: day(-7),
    nextSession: `${day(3)}T15:00`,
    concern: 'Exploring recurring dreams and a deep sense of unfinished grief she cannot locate.',
    goal: 'Make peace with what she is carrying and return to ordinary joy.',
    email: 'meera.iyer@example.com',
    phone: '+91 98••• ••339',
    intake: {
      source: 'Referral — hypnotherapist colleague',
      energy: 'Reflective, tender',
      sleep: 'Dreams 3–4 nights a week',
      support: 'Mother, journaling practice',
      notes: 'Deep hypnotic susceptibility. Always close with grounding and reorientation.'
    },
    timeline: [
      { date: day(-70), type: 'intake', title: 'Intake completed', body: 'Dream journal started; strong imagery recall.' },
      { date: day(-40), type: 'session', title: 'Session 6 · The corridor image', body: 'First spontaneous regression: a corridor, a door, grief without a face.' },
      { date: day(-7), type: 'session', title: 'Session 11 · Allowing the grief', body: 'Held the image longer this time; tears came, then relief. Closed with breathing.' }
    ],
    notes: [{ date: day(-7), text: 'Do not rush the door image. She sets the pace — always ask permission.' }],
    reflections: [{ date: day(-7), text: 'Something loosened. I cannot name it yet, but my chest is quieter.' }]
  },
  {
    id: 'kavya-krishnan',
    name: 'Kavya Krishnan',
    initials: 'KK',
    hue: 340,
    stage: 'Rebuilding',
    areas: ['Relationship Challenges', 'ACT'],
    status: 'active',
    since: 'Aug 2026',
    progress: 60,
    sessionsCount: 12,
    lastSession: day(-3),
    nextSession: `${day(4)}T12:30`,
    concern: 'Repeated conflict with her mother; wants to respond from values instead of reflex.',
    goal: 'A relationship with her mother that is honest, boundaried and kind.',
    email: 'kavya.krishnan@example.com',
    phone: '+91 95••• ••772',
    intake: {
      source: 'Discovery call',
      energy: 'Committed, occasionally flooded',
      sleep: '6 hours, wakes after calls with mother',
      support: 'Husband, college friends',
      notes: 'Defusion exercises work quickly. Watch for emotional flooding in family sessions.'
    },
    timeline: [
      { date: day(-52), type: 'intake', title: 'Intake completed', body: 'Relationship map: conflict → guilt → capitulation → resentment.' },
      { date: day(-25), type: 'assignment', title: 'Submitted · Trigger Diary', body: 'Ten days of trigger logging with automatic thoughts captured.' },
      { date: day(-18), type: 'session', title: 'Session 8 · Choosing the response', body: 'Practised values-based replies to three loaded sentences.' },
      { date: day(-3), type: 'session', title: 'Session 12 · The new sentence', body: 'Set a boundary about weekend calls without apologising. Reps felt real.' }
    ],
    notes: [{ date: day(-3), text: 'Wants a concrete script pack before the family visit next month.' }],
    reflections: [{ date: day(-3), text: 'I said "I can talk Sunday, not tonight" and the sky did not fall.' }]
  },
  {
    id: 'arjun-nair',
    name: 'Arjun Nair',
    initials: 'AN',
    hue: 210,
    stage: 'Clarifying',
    areas: ['Trauma-Informed Care', 'Psychodynamic Therapy'],
    status: 'active',
    since: 'Sep 2026',
    progress: 40,
    sessionsCount: 7,
    lastSession: day(-5),
    nextSession: `${day(5)}T17:00`,
    concern: 'Workplace accident two years ago; hypervigilance and interrupted sleep persist.',
    goal: 'Feel safe in his body again and sleep through the night.',
    email: 'arjun.nair@example.com',
    phone: '+91 93••• ••265',
    intake: {
      source: 'Corporate wellbeing referral',
      energy: 'Tired, compliant',
      sleep: 'Wakes 2–3 times nightly',
      support: 'Wife, brother',
      notes: 'Stabilisation first — window of tolerance work before any exposure narrative.'
    },
    timeline: [
      { date: day(-45), type: 'intake', title: 'Intake completed', body: 'Safety and stabilisation plan agreed; grounding skills taught.' },
      { date: day(-20), type: 'session', title: 'Session 4 · Window of tolerance', body: 'Learned to notice 5–6 scale arousal and self-regulate.' },
      { date: day(-5), type: 'session', title: 'Session 7 · Sleep story', body: 'Introduced a scripted evening wind-down; reported one full night since.' }
    ],
    notes: [{ date: day(-5), text: 'Progress is quiet but real. Reinforce normalisation — he minimises gains.' }],
    reflections: []
  },
  {
    id: 'sneha-kapoor',
    name: 'Sneha Kapoor',
    initials: 'SK',
    hue: 45,
    stage: 'Integrating',
    areas: ['ACT', 'Life Mastery Coaching'],
    status: 'active',
    since: 'May 2026',
    progress: 84,
    sessionsCount: 19,
    lastSession: day(-8),
    nextSession: `${day(9)}T10:00`,
    concern: 'Generalised worry and perfectionism; now focused on living by values despite anxious thoughts.',
    goal: 'Let anxiety ride shotgun while she drives.',
    email: 'sneha.kapoor@example.com',
    phone: '+91 90••• ••640',
    intake: {
      source: 'Repeat client — second programme',
      energy: 'Warm, resourced',
      sleep: 'Good',
      support: 'Wide circle, therapy group',
      notes: 'Near programme end. Focus on relapse-prevention plan and graduation ritual.'
    },
    timeline: [
      { date: day(-90), type: 'intake', title: 'Intake · Programme two', body: 'Returning for values-based living after anxiety programme.' },
      { date: day(-30), type: 'milestone', title: 'Milestone · Defusion in the wild', body: 'Reported naming "the whisper" at work instead of obeying it.' },
      { date: day(-8), type: 'session', title: 'Session 19 · Writing the exit story', body: 'Drafted her graduation letter — what she is taking, what she leaves.' }
    ],
    notes: [{ date: day(-8), text: 'Graduate at session 21 with a personalised maintenance plan.' }],
    reflections: [{ date: day(-8), text: 'The whisper still visits. I just do not hand it the keys anymore.' }]
  },
  {
    id: 'devika-sharma',
    name: 'Devika Sharma',
    initials: 'DS',
    hue: 130,
    stage: 'Exploring',
    areas: ['Purpose & Goals', 'Life Mastery Coaching'],
    status: 'new',
    since: 'Dec 2026',
    progress: 12,
    sessionsCount: 1,
    lastSession: day(-10),
    nextSession: `${day(7)}T14:00`,
    concern: 'At a crossroads after maternity leave — wants to return to work on her own terms.',
    goal: 'A professional path that fits her actual life, not an old version of it.',
    email: 'devika.sharma@example.com',
    phone: '+91 91••• ••118',
    intake: {
      source: 'Referral from Sneha Kapoor',
      energy: 'Hopeful, scattered',
      sleep: 'Broken — infant at home',
      support: 'Husband, mother-in-law',
      notes: 'Keep sessions short and flexible; offer async journaling between sessions.'
    },
    timeline: [
      { date: day(-12), type: 'intake', title: 'Discovery call', body: 'Wants clarity, not a five-year plan. Agreed to start small.' },
      { date: day(-10), type: 'session', title: 'Session 1 · Seasons of life', body: 'Mapped current season honestly; relief visible by the end.' }
    ],
    notes: [{ date: day(-10), text: 'Offer the "small compass" questionnaire before session 2.' }],
    reflections: []
  },
  {
    id: 'imran-sheikh',
    name: 'Imran Sheikh',
    initials: 'IS',
    hue: 250,
    stage: 'Deepening',
    areas: ['Psychodynamic Therapy', 'Abuse Recovery Coaching'],
    status: 'paused',
    since: 'Jul 2026',
    progress: 50,
    sessionsCount: 13,
    lastSession: day(-21),
    nextSession: `${day(14)}T16:30`,
    concern: 'Childhood emotional neglect; learning to recognise needs before they become resentments.',
    goal: 'To know what he wants before he is already angry.',
    email: 'imran.sheikh@example.com',
    phone: '+91 94••• ••903',
    intake: {
      source: 'Website enquiry',
      energy: 'Paused for travel',
      sleep: 'Variable',
      support: 'Few close friends',
      notes: 'Paused by client travel until mid-month. Resume with a check-in, not content.'
    },
    timeline: [
      { date: day(-65), type: 'intake', title: 'Intake completed', body: 'Early-attachment mapping; emotional neglect framework agreed.' },
      { date: day(-35), type: 'session', title: 'Session 9 · Naming the need', body: 'First time articulating a need aloud without a joke after it.' },
      { date: day(-21), type: 'session', title: 'Session 13 · Before the pause', body: 'Reviewed progress; client travelling for three weeks.' }
    ],
    notes: [{ date: day(-21), text: 'Send a light check-in on day 10 of travel. No homework.' }],
    reflections: [{ date: day(-21), text: 'I noticed I was angry on Tuesday. That is new. I usually notice it in April.' }]
  }
]

export const getClient = (id) => clients.find((c) => c.id === id)

// ---------- Sessions ----------
export const sessions = [
  { id: 's01', clientId: 'ananya-rao', date: day(0), time: '09:30', duration: 60, type: 'Follow-up Session', mode: 'Video', status: 'completed', focus: 'Softening self-blame · REBT', prep: 'Review boundary letter; open with the "first no" win.' },
  { id: 's02', clientId: 'priya-deshmukh', date: day(0), time: '11:30', duration: 50, type: 'Hypnotherapy', mode: 'Video', status: 'upcoming', focus: 'Pre-keynote rehearse', prep: 'Safe-place anchor + future pace for Q1 keynote.' },
  { id: 's03', clientId: 'kavya-krishnan', date: day(0), time: '16:00', duration: 60, type: 'Breakthrough Session', mode: 'In person', status: 'upcoming', focus: 'Boundary script pack', prep: 'Build three scripts for the family visit.' },
  { id: 's04', clientId: 'rahul-verma', date: day(0), time: '18:30', duration: 50, type: 'Discovery-adjacent', mode: 'Video', status: 'upcoming', focus: 'Pattern mapping', prep: 'Continue relationship-pattern thread.' },
  { id: 's05', clientId: 'vikram-menon', date: day(1), time: '16:00', duration: 60, type: 'Life Mastery Coaching', mode: 'Video', status: 'upcoming', focus: 'Micro-commitments', prep: 'Design first weekly accountability loop.' },
  { id: 's06', clientId: 'rahul-verma', date: day(2), time: '18:30', duration: 50, type: 'Coaching Session', mode: 'Video', status: 'upcoming', focus: 'Forgiveness inventory', prep: 'Self-compassion letter draft review.' },
  { id: 's07', clientId: 'meera-iyer', date: day(3), time: '15:00', duration: 75, type: 'Past Life Regression', mode: 'In person', status: 'upcoming', focus: 'The corridor door', prep: 'Slow pace. Permission-based. Long grounding after.' },
  { id: 's08', clientId: 'kavya-krishnan', date: day(4), time: '12:30', duration: 60, type: 'ACT Session', mode: 'Video', status: 'upcoming', focus: 'Values under fire', prep: 'Review trigger diary trends.' },
  { id: 's09', clientId: 'arjun-nair', date: day(5), time: '17:00', duration: 60, type: 'Trauma-Informed Care', mode: 'Video', status: 'upcoming', focus: 'Sleep narrative', prep: 'Check sleep log; extend wind-down script.' },
  { id: 's10', clientId: 'priya-deshmukh', date: day(6), time: '11:00', duration: 50, type: 'Hypnotherapy', mode: 'Video', status: 'upcoming', focus: 'Post-keynote integration', prep: 'Harvest what worked.' },
  { id: 's11', clientId: 'devika-sharma', date: day(7), time: '14:00', duration: 50, type: 'Coaching Session', mode: 'Video', status: 'upcoming', focus: 'Small compass', prep: 'Introduce values + season mapping.' },
  { id: 's12', clientId: 'sneha-kapoor', date: day(9), time: '10:00', duration: 60, type: 'Integration Session', mode: 'Video', status: 'upcoming', focus: 'Graduation draft', prep: 'Review exit story letter.' },
  { id: 's13', clientId: 'imran-sheikh', date: day(14), time: '16:30', duration: 60, type: 'Re-entry Session', mode: 'Video', status: 'upcoming', focus: 'Travel check-in', prep: 'Light re-entry — no content pressure.' },
  { id: 's14', clientId: 'ananya-rao', date: day(-2), time: '10:30', duration: 60, type: 'Breakthrough Session', mode: 'Video', status: 'completed', focus: 'Softening self-blame', prep: 'Done', notes: 'Distress 8→4 on the "I should have known" belief. Assigned reframe journalling.' },
  { id: 's15', clientId: 'kavya-krishnan', date: day(-3), time: '12:30', duration: 60, type: 'ACT Session', mode: 'Video', status: 'completed', focus: 'The new sentence', prep: 'Done', notes: 'Set boundary without apologising. Homework: three real-world reps.' },
  { id: 's16', clientId: 'vikram-menon', date: day(-4), time: '16:00', duration: 60, type: 'Life Mastery Coaching', mode: 'In person', status: 'completed', focus: 'One honest goal', prep: 'Done', notes: 'First unhedged 12-month goal. Confidence 7/10.' },
  { id: 's17', clientId: 'arjun-nair', date: day(-5), time: '17:00', duration: 60, type: 'Trauma-Informed Care', mode: 'Video', status: 'completed', focus: 'Sleep story', prep: 'Done', notes: 'One full night of sleep reported. Reinforced progress.' },
  { id: 's18', clientId: 'rahul-verma', date: day(-6), time: '18:30', duration: 50, type: 'Coaching Session', mode: 'Video', status: 'completed', focus: 'The first thread', prep: 'Done', notes: 'Abandonment thread surfaced gently. Paced well.' },
  { id: 's19', clientId: 'priya-deshmukh', date: day(-1), time: '11:30', duration: 50, type: 'Hypnotherapy', mode: 'Video', status: 'completed', focus: 'Rehearsal in trance', prep: 'Done', notes: 'Calm 9/10 on imagined arrival. Somatic markers softening.' },
  { id: 's20', clientId: 'meera-iyer', date: day(-7), time: '15:00', duration: 75, type: 'Past Life Regression', mode: 'In person', status: 'completed', focus: 'Allowing the grief', prep: 'Done', notes: 'Tears then relief. Long grounding; left regulated.' },
  { id: 's21', clientId: 'sneha-kapoor', date: day(-8), time: '10:00', duration: 60, type: 'Integration Session', mode: 'Video', status: 'completed', focus: 'Exit story', prep: 'Done', notes: 'Graduation letter drafted. Session 21 targeted for close.' },
  { id: 's22', clientId: 'devika-sharma', date: day(-10), time: '14:00', duration: 50, type: 'Discovery Follow-up', mode: 'Video', status: 'completed', focus: 'Seasons of life', prep: 'Done', notes: 'Relief by end. Agreed to small-compass approach.' },
  { id: 's23', clientId: 'imran-sheikh', date: day(-21), time: '16:30', duration: 60, type: 'Psychodynamic Session', mode: 'Video', status: 'completed', focus: 'Pre-travel review', prep: 'Done', notes: 'Paused for travel. Check-in day 10.' }
]

// ---------- Assignments (Growth Garden) ----------
export const assignments = [
  { id: 'a1', clientId: 'ananya-rao', title: 'The Unscent Letter', category: 'Boundary Setting', status: 'Reviewed', assigned: day(-23), due: day(-16), prompt: 'Write a letter you will never send, naming three boundaries you refuse to abandon.', feedback: 'Courageous and precise. The third boundary is your loudest truth — keep it.' },
  { id: 'a2', clientId: 'ananya-rao', title: 'Reframe Journal · 7 days', category: 'Emotional Awareness', status: 'In Progress', assigned: day(-2), due: day(5), prompt: 'Catch one self-blame thought daily and write the rational alternative.' },
  { id: 'a3', clientId: 'vikram-menon', title: 'Values Compass', category: 'Values Clarification', status: 'Reviewed', assigned: day(-18), due: day(-11), prompt: 'Choose five core values and describe how each shows up in an ordinary week.', feedback: 'Clear, honest ranking. Autonomy is the compass — everything else follows it.' },
  { id: 'a4', clientId: 'vikram-menon', title: 'The Unhedged Goal', category: 'Goal Discovery', status: 'Submitted', assigned: day(-4), due: day(3), prompt: 'Write one 12-month goal with no hedging language. Read it aloud once.' },
  { id: 'a5', clientId: 'priya-deshmukh', title: 'Pre-Event Body Log', category: 'Self-Reflection', status: 'Reviewed', assigned: day(-28), due: day(-14), prompt: 'Log body sensations before each stressful event for two weeks.', feedback: 'Beautiful data. Chest tightness now peaks at 4, not 8. The anchor is working.' },
  { id: 'a6', clientId: 'rahul-verma', title: 'Pattern Timeline', category: 'Relationship Reflection', status: 'Assigned', assigned: day(-6), due: day(4), prompt: 'Map your last three relationships on one page. Circle what repeats.' },
  { id: 'a7', clientId: 'meera-iyer', title: 'Dream Journal', category: 'Journaling', status: 'In Progress', assigned: day(-60), due: day(-2), prompt: 'Record every dream within five waking minutes. Note emotion, not interpretation.', feedback: 'Ongoing practice — continue until the corridor image resolves.' },
  { id: 'a8', clientId: 'kavya-krishnan', title: 'Trigger Diary', category: 'Emotional Awareness', status: 'Reviewed', assigned: day(-35), due: day(-25), prompt: 'Log ten triggers with the automatic thought and the felt body signal.', feedback: 'The guilt-after-no pattern is now visible. This diary is gold.' },
  { id: 'a9', clientId: 'kavya-krishnan', title: 'Three Real Reps', category: 'Boundary Setting', status: 'Assigned', assigned: day(-3), due: day(6), prompt: 'Use your new sentence three times this week. Note what happened inside you.' },
  { id: 'a10', clientId: 'arjun-nair', title: 'Evening Wind-Down Script', category: 'Self-Reflection', status: 'In Progress', assigned: day(-5), due: day(9), prompt: 'Follow the 20-minute script nightly. Rate sleep 1–10 each morning.' },
  { id: 'a11', clientId: 'sneha-kapoor', title: 'Graduation Letter', category: 'Personal Growth', status: 'Submitted', assigned: day(-8), due: day(5), prompt: 'Write what you are taking with you, and what you are leaving here.', feedback: 'Almost there — one edit pass, then we ritualise the ending.' },
  { id: 'a12', clientId: 'devika-sharma', title: 'Small Compass Questionnaire', category: 'Goal Discovery', status: 'Draft', assigned: day(-1), due: day(6), prompt: 'Ten questions about energy, season and quiet yeses. No five-year plans allowed.' },
  { id: 'a13', clientId: 'imran-sheikh', title: 'Need Before Anger Log', category: 'Emotional Awareness', status: 'Assigned', assigned: day(-21), due: day(-6), prompt: 'Each evening: what did I want today, and when did I first notice it?', feedback: 'Paused for travel — resume on re-entry.' }
]

// ---------- Follow-ups ----------
export const followups = [
  { id: 'f1', clientId: 'ananya-rao', kind: 'Post-session', due: day(0), priority: 'high', channel: 'WhatsApp', status: 'due', message: 'Send the reframe-journal encouragement + confirm Friday session.' },
  { id: 'f2', clientId: 'rahul-verma', kind: 'Assignment review', due: day(0), priority: 'medium', channel: 'Email', status: 'due', message: 'Pattern Timeline due — check if submitted, offer a prompt nudge.' },
  { id: 'f3', clientId: 'meera-iyer', kind: 'Check-in', due: day(0), priority: 'medium', channel: 'WhatsApp', status: 'due', message: 'Mid-week check-in: how is the dream journal after session 11?' },
  { id: 'f4', clientId: 'arjun-nair', kind: 'Overdue', due: day(-3), priority: 'high', channel: 'Call', status: 'due', message: 'Sleep log was due Sunday — call to re-engage gently.' },
  { id: 'f5', clientId: 'imran-sheikh', kind: 'Travel check-in', due: day(10), priority: 'low', channel: 'WhatsApp', status: 'upcoming', message: 'Day-10 travel note — no content, just care.' },
  { id: 'f6', clientId: 'kavya-krishnan', kind: 'Post-session', due: day(1), priority: 'medium', channel: 'WhatsApp', status: 'upcoming', message: 'Share boundary script pack ahead of family visit.' },
  { id: 'f7', clientId: 'vikram-menon', kind: 'Assignment review', due: day(3), priority: 'medium', channel: 'Email', status: 'upcoming', message: 'Review "Unhedged Goal" submission before Thursday session.' },
  { id: 'f8', clientId: 'sneha-kapoor', kind: 'Check-in', due: day(4), priority: 'low', channel: 'WhatsApp', status: 'upcoming', message: 'Graduation-letter edit reminder.' },
  { id: 'f9', clientId: 'devika-sharma', kind: 'New enquiry', due: day(-1), priority: 'high', channel: 'Email', status: 'done', message: 'Replied with discovery-call slots and intake overview.' },
  { id: 'f10', clientId: 'priya-deshmukh', kind: 'Post-session', due: day(-1), priority: 'medium', channel: 'WhatsApp', status: 'done', message: 'Sent keynote-day anchoring audio note.' }
]

// ---------- Inner Compass questionnaires ----------
export const questionnaires = [
  {
    id: 'q1',
    name: 'Life Mastery Intake',
    area: 'Life Mastery Coaching',
    image: NATURE.meadow,
    color: '#DDA96D',
    time: '8 min',
    questions: [
      { type: 'open', q: 'If this year had a theme you chose yourself, what would it be?' },
      { type: 'choice', q: 'Which area feels most stuck right now?', options: ['Career & purpose', 'Relationships', 'Money & security', 'Health & energy', 'Self-belief'] },
      { type: 'scale', q: 'How aligned is your typical week with your values?', scale: 10 },
      { type: 'journal', q: 'Describe a moment you felt fully yourself in the last month.' },
      { type: 'choice', q: 'What would make today’s work feel worthwhile?', options: ['Clarity', 'Courage', 'A plan', 'Being heard', 'Relief'] }
    ]
  },
  {
    id: 'q2',
    name: 'Hypnotherapy Preparation',
    area: 'Hypnotherapy',
    image: NATURE.underwater,
    color: '#50AAA0',
    time: '6 min',
    questions: [
      { type: 'choice', q: 'What is your familiarity with guided relaxation?', options: ['Complete beginner', 'Tried an app or two', 'Regular meditator', 'Done hypnotherapy before'] },
      { type: 'scale', q: 'How vivid is your imagination when you read a story?', scale: 10 },
      { type: 'open', q: 'What would you like to feel differently after our session?' },
      { type: 'journal', q: 'Describe your safest place — real or imagined — in a few sentences.' },
      { type: 'choice', q: 'Any preferences for how I guide you?', options: ['More silence', 'More imagery', 'Gentle voice only', 'No preferences'] }
    ]
  },
  {
    id: 'q3',
    name: 'Past Life Regression Preparation',
    area: 'Past Life Regression',
    image: NATURE.galaxy,
    color: '#25374B',
    time: '7 min',
    questions: [
      { type: 'choice', q: 'What draws you to this exploration?', options: ['Recurring dreams', 'A pattern I cannot explain', 'Deep curiosity', 'Recommended by Shanthi'] },
      { type: 'open', q: 'What would you most like to understand about yourself?' },
      { type: 'scale', q: 'How comfortable are you with unexpected emotions arising?', scale: 10 },
      { type: 'journal', q: 'Write down any image, place or era you feel drawn to.' },
      { type: 'choice', q: 'Your intention for the session:', options: ['Healing', 'Understanding', 'Closure', 'Growth'] }
    ]
  },
  {
    id: 'q4',
    name: 'Narcissistic Abuse Recovery Intake',
    area: 'Narcissistic Abuse Recovery',
    image: NATURE.ocean,
    color: '#E9B9A4',
    time: '10 min',
    questions: [
      { type: 'choice', q: 'Where are you in the journey right now?', options: ['Still in contact', 'Recently left', 'Rebuilding', 'Long after, still healing'] },
      { type: 'scale', q: 'How safe do you feel in your current circumstances?', scale: 10 },
      { type: 'open', q: 'What does a peaceful ordinary day look like for you?' },
      { type: 'journal', q: 'Name one thing you were made to believe about yourself — and one truth you know instead.' },
      { type: 'choice', q: 'Support around you:', options: ['Strong circle', 'A few trusted people', 'Mostly solo', 'Family of origin is complicated'] }
    ]
  }
]

// ---------- Journey Library ----------
export const libraryItems = [
  { id: 'l1', title: 'The Boundary Letter', category: 'Coaching Worksheet', type: 'Template', image: NATURE.river, read: '4 min', blurb: 'A guided letter for saying the unsayable — to someone else or to yourself.' },
  { id: 'l2', title: 'Values Card Sort', category: 'Values Clarification', type: 'Worksheet', image: NATURE.meadow, read: '10 min', blurb: 'Narrow thirty values down to the five that actually steer your life.' },
  { id: 'l3', title: 'Safe Place Builder', category: 'Session Preparation', type: 'Exercise', image: NATURE.lake, read: '6 min', blurb: 'Build a vivid internal sanctuary to anchor hypnotherapy sessions.' },
  { id: 'l4', title: 'Trigger Diary', category: 'Emotional Awareness', type: 'Template', image: NATURE.forest, read: '5 min', blurb: 'Log the moment, the thought and the body signal — patterns emerge by day seven.' },
  { id: 'l5', title: 'Window of Tolerance Map', category: 'Practice Notes', type: 'Reference', image: NATURE.glacier, read: '7 min', blurb: 'A trauma-informed visual for tracking arousal and regulation.' },
  { id: 'l6', title: 'Gratitude, Honestly', category: 'Journaling Exercise', type: 'Exercise', image: NATURE.botanical, read: '3 min', blurb: 'Three honest gratitudes — no silver linings required.' },
  { id: 'l7', title: 'The Exit Story', category: 'Reflection Resource', type: 'Worksheet', image: NATURE.sky, read: '8 min', blurb: 'A graduation ritual for clients completing a programme.' },
  { id: 'l8', title: 'Relationship Pattern Map', category: 'Coaching Worksheet', type: 'Template', image: NATURE.river, read: '6 min', blurb: 'See what repeats across relationships — on one honest page.' },
  { id: 'l9', title: 'Session Opening Rituals', category: 'Session Preparation', type: 'Practice Note', image: NATURE.waterfall, read: '4 min', blurb: 'Five ways to open a session that create instant safety.' },
  { id: 'l10', title: 'Dream Capture Sheet', category: 'Journaling Exercise', type: 'Template', image: NATURE.galaxy, read: '3 min', blurb: 'Five waking minutes, one dream, no interpretation — yet.' },
  { id: 'l11', title: 'The Compassionate No', category: 'Boundary Setting', type: 'Exercise', image: NATURE.ocean, read: '5 min', blurb: 'Scripts and somatic cues for declining without collapsing.' },
  { id: 'l12', title: 'Seasons of Life Review', category: 'Personal Growth', type: 'Worksheet', image: NATURE.himalaya, read: '9 min', blurb: 'Name the season you are in — and what it actually asks of you.' }
]

// ---------- Smart Flow workflows ----------
export const workflows = [
  {
    id: 'w1',
    name: 'New Client Onboarding',
    description: 'From first enquiry to a prepared first session — without dropping a thread.',
    status: 'Active demo',
    nodes: [
      { id: 'n1', label: 'New Enquiry', sub: 'Website · Referral', x: 1, y: 0, kind: 'trigger' },
      { id: 'n2', label: 'Intake Process', sub: 'Inner Compass form', x: 1, y: 1, kind: 'action' },
      { id: 'n3', label: 'Welcome Message', sub: 'Preview before send', x: 2, y: 1, kind: 'action' },
      { id: 'n4', label: 'Practitioner Review', sub: 'Shanthi approves', x: 2, y: 0, kind: 'human' },
      { id: 'n5', label: 'First Session', sub: 'Auto-scheduled slot', x: 3, y: 0, kind: 'action' },
      { id: 'n6', label: 'Day-3 Follow-up', sub: 'WhatsApp check-in', x: 3, y: 1, kind: 'delay' }
    ],
    edges: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n5'], ['n5', 'n6']]
  },
  {
    id: 'w2',
    name: 'Session Completion Loop',
    description: 'Notes, documentation and next-session prep — captured while the session is still warm.',
    status: 'Active demo',
    nodes: [
      { id: 'n1', label: 'Session Completed', sub: 'Timer ends', x: 1, y: 0, kind: 'trigger' },
      { id: 'n2', label: 'Documentation', sub: 'Notes reminder', x: 2, y: 0, kind: 'action' },
      { id: 'n3', label: 'Assignment Suggest', sub: 'AI draft · you approve', x: 2, y: 1, kind: 'ai' },
      { id: 'n4', label: 'Next Session Prep', sub: 'Brief generated', x: 3, y: 1, kind: 'action' },
      { id: 'n5', label: 'Client Thank-you', sub: 'WhatsApp · 30 min later', x: 3, y: 0, kind: 'delay' }
    ],
    edges: [['n1', 'n2'], ['n1', 'n3'], ['n2', 'n4'], ['n3', 'n4'], ['n4', 'n5']]
  },
  {
    id: 'w3',
    name: 'Assignment Review Queue',
    description: 'Submissions surface, feedback flows, and nobody waits in the dark.',
    status: 'Active demo',
    nodes: [
      { id: 'n1', label: 'Assignment Submitted', sub: 'Client pushes send', x: 1, y: 0, kind: 'trigger' },
      { id: 'n2', label: 'Review Queue', sub: 'Priority sorted', x: 2, y: 0, kind: 'action' },
      { id: 'n3', label: 'AI Summary', sub: 'Preview · optional', x: 2, y: 1, kind: 'ai' },
      { id: 'n4', label: 'Feedback Sent', sub: 'Email + in-app', x: 3, y: 0, kind: 'action' },
      { id: 'n5', label: 'Next Prompt', sub: 'Suggested follow-on', x: 3, y: 1, kind: 'ai' }
    ],
    edges: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n5']]
  }
]

// ---------- Pattern Observatory (fictional demo analytics) ----------
export const insights = {
  practiceDist: [
    { area: 'Narcissistic Abuse Recovery', count: 3 },
    { area: 'Life Mastery Coaching', count: 3 },
    { area: 'Hypnotherapy', count: 2 },
    { area: 'ACT', count: 3 },
    { area: 'Past Life Regression', count: 1 },
    { area: 'Trauma-Informed Care', count: 2 },
    { area: 'Psychodynamic Therapy', count: 2 },
    { area: 'Relationship Challenges', count: 2 }
  ],
  sessionsOverTime: [
    { label: 'W1', value: 9 }, { label: 'W2', value: 12 }, { label: 'W3', value: 11 },
    { label: 'W4', value: 14 }, { label: 'W5', value: 16 }, { label: 'W6', value: 13 },
    { label: 'W7', value: 18 }, { label: 'W8', value: 17 }
  ],
  assignmentCompletion: { submitted: 68, inProgress: 19, overdue: 13 },
  followupTrend: [
    { label: 'Mon', due: 4, done: 4 }, { label: 'Tue', due: 6, done: 5 },
    { label: 'Wed', due: 5, done: 5 }, { label: 'Thu', due: 7, done: 6 },
    { label: 'Fri', due: 6, done: 6 }, { label: 'Sat', due: 2, done: 2 },
    { label: 'Sun', due: 1, done: 1 }
  ],
  goalTags: [
    { tag: 'Relationship boundaries', count: 7 },
    { tag: 'Self-trust', count: 6 },
    { tag: 'Sleep & calm', count: 5 },
    { tag: 'Purpose clarity', count: 5 },
    { tag: 'Self-blame', count: 4 },
    { tag: 'Family patterns', count: 4 },
    { tag: 'Confidence at work', count: 3 },
    { tag: 'Grief', count: 2 }
  ],
  workload: [
    { day: 'Mon', hours: 5.5 }, { day: 'Tue', hours: 6.5 }, { day: 'Wed', hours: 4 },
    { day: 'Thu', hours: 7 }, { day: 'Fri', hours: 6 }, { day: 'Sat', hours: 2.5 },
    { day: 'Sun', hours: 0 }
  ],
  narratives: [
    {
      title: 'Relationship boundaries are appearing frequently among recently selected client goals.',
      body: 'Seven of the last fourteen goal statements mention boundaries in relationships. This is client-reported language, not a clinical interpretation.',
      tone: 'signal'
    },
    {
      title: 'Follow-up completion is strongest mid-week and thins on Thursdays.',
      body: 'Thursday carries the heaviest session load. Consider moving check-ins to Wednesday in the next planning cycle.',
      tone: 'pace'
    },
    {
      title: 'Assignment submission peaks five days after assignment.',
      body: 'Clients engage most when deadlines sit just beyond one weekend. Keep the five-day rhythm.',
      tone: 'rhythm'
    }
  ]
}

// ---------- Sanctuary daily material ----------
export const encouragements = [
  'Your presence matters too.',
  'You deserve the same compassion you offer others.',
  'Even the strongest trees need seasons of rest.',
  'Take a moment to reconnect with yourself.',
  'The oak tree resists the storm by bending; the bamboo bows and stands again.',
  'You cannot pour from an empty vessel — and you have been pouring all week.'
]

export const activities = [
  { id: 'ac1', who: 'Priya Deshmukh', what: 'submitted Pre-Event Body Log', when: '2h ago', kind: 'assignment' },
  { id: 'ac2', who: 'Ananya Rao', what: 'completed Breakthrough Session', when: 'Yesterday', kind: 'session' },
  { id: 'ac3', who: 'Devika Sharma', what: 'joined ANANTA as a new client', when: 'Yesterday', kind: 'client' },
  { id: 'ac4', who: 'Kavya Krishnan', what: 'left a reflection after Session 12', when: '2d ago', kind: 'reflection' },
  { id: 'ac5', who: 'Sneha Kapoor', what: 'submitted Graduation Letter', when: '3d ago', kind: 'assignment' }
]

export const reminders = [
  { id: 'r1', text: 'Meera’s regression session needs a long grounding block — 15 min.', when: 'Today' },
  { id: 'r2', text: 'Send Imran his day-10 travel note.', when: 'In 10 days' },
  { id: 'r3', text: 'Prepare Q1 keynote rehearsal script for Priya.', when: 'Thursday' }
]

// ---------- AVA ----------
export const avaPrompts = [
  'Prepare my day',
  'Who needs follow-up?',
  'Summarise recent activity',
  'Prepare me for Ananya’s session',
  'Suggest a reflection exercise',
  'Review my workload'
]

export const avaResponses = {
  'Prepare my day': {
    title: 'Your day, gently framed',
    lines: [
      'Good morning, Shanthi. You have four sessions today — two behind you already.',
      'Ananya’s follow-up sits at 9:30 (completed), Priya’s keynote rehearsal at 11:30, Kavya’s boundary work at 16:00 and Rahul at 18:30.',
      'Three follow-ups are due today. I can draft them for your review — nothing sends without you.'
    ],
    chips: ['Draft the follow-ups', 'Open session prep']
  },
  'Who needs follow-up?': {
    title: 'Four threads to pick up',
    lines: [
      'Due today: Ananya (post-session encouragement), Rahul (Pattern Timeline nudge), Meera (dream-journal check-in).',
      'Overdue: Arjun — his sleep log was due three days ago. A gentle call may land better than a message.',
      'Coming up: Kavya’s script pack tomorrow, Vikram’s goal review in three days.'
    ],
    chips: ['Draft Arjun’s call note', 'Open Follow-up Studio']
  },
  'Summarise recent activity': {
    title: 'The practice, last seven days',
    lines: [
      'Nine sessions completed, six assignments submitted, one new client onboarded (Devika).',
      'Reflections are trending positive — Kavya and Sneha both wrote after their sessions.',
      'Your heaviest day was Thursday with seven session-hours. Wednesday was kind to you.'
    ],
    chips: ['Open Pattern Observatory', 'See the week']
  },
  'Prepare me for Ananya’s session': {
    title: 'Ananya Rao · Session 15 brief',
    lines: [
      'Last time: distress on the "I should have seen it sooner" belief dropped from 8 to 4.',
      'In progress: reframe journal (day 4 of 7). Her reflection last week: "I caught myself before the old apology spiral."',
      'Suggested opening: celebrate the first no at work, then continue the self-blame reframe. Watch for rushing — she softens when praised gently.'
    ],
    chips: ['Open her journey', 'Suggest an assignment']
  },
  'Suggest a reflection exercise': {
    title: 'For today’s sessions',
    lines: [
      'For Kavya: "The sentence beneath the sentence" — write what she wanted to say, then what she said, then the gap.',
      'For Rahul: "The kind witness" — describe yesterday’s pain as a friend would, in third person.',
      'Both take under ten minutes and pair well with ACT defusion work.'
    ],
    chips: ['Add to Growth Garden', 'Another one']
  },
  'Review my workload': {
    title: 'A honest look at the week',
    lines: [
      'Projected: 31.5 session-hours across 17 sessions — two above your comfortable range.',
      'Thursday is the pinch point: four sessions back to back with only a 30-minute gap.',
      'Suggestion: move Rahul to Friday, or protect a 60-minute void after Kavya. Your mornings are already carrying the heaviest emotional work.'
    ],
    chips: ['Open calendar', 'Rebalance the week']
  }
}

export const avaFallback = {
  title: 'A thought from AVA',
  lines: [
    'I have that noted. In this concept preview I draw from your practice’s demo data — imagine me reading across sessions, assignments and follow-ups to answer precisely.',
    'Try one of the suggested prompts, or start a voice call with me to feel the flow.'
  ],
  chips: ['Prepare my day', 'Who needs follow-up?']
}

// ---------- Personal Sanctuary ----------
export const intentions = [
  { id: 'i1', text: 'Move slowly before the first session. Breathe before I open the laptop.', done: true },
  { id: 'i2', text: 'One glass of water between every session.', done: true },
  { id: 'i3', text: 'Ten minutes of nothing at lunch — no phone, no reading.', done: false },
  { id: 'i4', text: 'Close the day by writing one line about myself, not my clients.', done: false }
]

export const personalNotes = [
  { id: 'p1', date: day(-1), text: 'Ananya’s "first no" stayed with me all evening. I want to remember what it cost her and what it gave her.' },
  { id: 'p2', date: day(-4), text: 'Booked the cabin weekend. Guilt tried to come in; I let it sit in the waiting room.' },
  { id: 'p3', date: day(-8), text: 'Six years since the IT resignation. The scared version of me built this.' }
]

export const restMoments = [
  { id: 'rm1', title: 'Box breathing', time: '2 min', desc: 'Four in, four hold, four out, four hold — before the next session.', image: NATURE.underwater },
  { id: 'rm2', title: 'Window gaze', time: '3 min', desc: 'Find five green things. Let your eyes land softly.', image: NATURE.forest },
  { id: 'rm3', title: 'Hands in water', time: '1 min', desc: 'Cold water on the wrists. A reset for a flooded nervous system.', image: NATURE.waterfall }
]

// ============================================================
// v2 ENHANCEMENTS — brand material, simulated AI layer
// ============================================================

// ---------- Brand (verbatim from transformwithshanthi.vercel.app) ----------
export const BRAND_QUOTE = {
  text: 'I can’t make your problems disappear. But I can facilitate you in CREATING the life you DESIRE from the most AUTHENTIC and HONEST parts of you! I can show you how to find the ROAD BACK TO YOU.',
  attribution: 'Shanthi Akula'
}

export const CALENDLY = 'https://calendly.com/shanthi-studio-discovery-call-with-life-coach-regression-therapist'

export const TESTIMONIALS = [
  {
    id: 't1',
    text: 'A short review won’t do her justice because Shanthi worked an absolute miracle in my life… I lost all hope with the world before meeting Shanthi. If it wasn’t for her, I wouldn’t be the girl I am today, living the life that I’ve always wanted.',
    name: 'SmithA Pallavi',
    place: 'Vizag'
  },
  {
    id: 't2',
    text: 'She provided a steady anchor throughout the process. The guidance and strategies offered by her were not only effective but tailored to my specific situation — she equipped me with the tools to set boundaries and protect my well-being.',
    name: 'Vijaya Kumar',
    place: 'Pondicherry'
  },
  {
    id: 't3',
    text: 'Shanthi provided a safe space for me to express my emotions and navigate the complexities of bereavement… I felt heard, understood, and supported every step of the way.',
    name: 'Yalla Sita',
    place: 'Kakinada'
  }
]

// ---------- Weekly Practice Intelligence Report (simulated) ----------
export const weeklyReport = {
  label: 'Week of this Monday',
  stats: [
    { key: 'sessions', label: 'Sessions held', value: 17 },
    { key: 'patterns', label: 'Patterns surfaced', value: 6 },
    { key: 'assignments', label: 'Assignments due', value: 5 },
    { key: 'followups', label: 'Follow-ups kept', value: 29 }
  ],
  reflection:
    'The week moved at a humane pace. Boundaries kept showing up — in seven goal statements and three sessions — while self-blame softened where REBT work landed. Thursday still bends the heaviest; guard Friday morning for integration, not intake.'
}

// ---------- AI “Patterns in Progress” (simulated · deterministic) ----------
export const clientPatterns = {
  'ananya-rao': [
    { name: 'Apology spiral', type: 'Behavioural', mentions: 4, window: 'last 4 sessions', sources: 'journal + session notes', trajectory: 'easing', confidence: 88, spark: [8, 7, 7, 5, 4, 3], focus: 'Reinforce each “first no” with one kind self-statement — the spiral is losing air.' },
    { name: '“I should have seen it sooner”', type: 'Cognitive', mentions: 6, window: 'last 6 sessions', sources: 'session notes', trajectory: 'easing', confidence: 84, spark: [9, 8, 7, 6, 5, 4], focus: 'Distress already dropped 8→4. Keep the reframe journal running one more week.' }
  ],
  'vikram-menon': [
    { name: 'External validation scoreboard', type: 'Cognitive', mentions: 3, window: 'last 4 sessions', sources: 'session notes + values work', trajectory: 'steady', confidence: 71, spark: [6, 6, 7, 6, 6, 6], focus: 'He notices the scoreboard now — next, practise one decision made without polling anyone.' }
  ],
  'priya-deshmukh': [
    { name: 'Pre-event chest tightness', type: 'Somatic', mentions: 5, window: 'last 5 sessions', sources: 'body log + session notes', trajectory: 'easing', confidence: 90, spark: [8, 8, 6, 5, 4, 3], focus: 'Anchor is landing — peak sensation now 4, not 8. Taper to fortnightly after the keynote.' },
    { name: 'Rehearsal perfectionism', type: 'Cognitive', mentions: 2, window: 'last 3 sessions', sources: 'session notes', trajectory: 'steady', confidence: 64, spark: [5, 6, 5, 6, 5, 5], focus: 'Good enough rehearsal beats perfect rehearsal — one messy run per week.' }
  ],
  'rahul-verma': [
    { name: 'Abandonment thread', type: 'Relational', mentions: 2, window: 'first 2 sessions', sources: 'session notes', trajectory: 'rising', confidence: 62, spark: [2, 3, 4, 4, 5, 6], focus: 'New and expected — trace gently. Invite body awareness before interpretation.' }
  ],
  'meera-iyer': [
    { name: 'Unlocated grief', type: 'Somatic', mentions: 4, window: 'last 4 sessions', sources: 'dream journal + regression', trajectory: 'steady', confidence: 76, spark: [6, 7, 6, 7, 6, 6], focus: 'The corridor image holds the grief — do not rush the door. She sets the pace.' }
  ],
  'kavya-krishnan': [
    { name: 'Guilt after “no”', type: 'Relational', mentions: 5, window: 'last 5 sessions', sources: 'trigger diary + session notes', trajectory: 'easing', confidence: 86, spark: [9, 8, 7, 6, 5, 4], focus: 'The guilt still visits, but the boundary holds. Script pack before the family visit.' },
    { name: 'Weekend-call flooding', type: 'Somatic', mentions: 3, window: 'last 4 sessions', sources: 'session notes', trajectory: 'steady', confidence: 68, spark: [6, 6, 7, 6, 6, 6], focus: 'Practice the 90-second pause before replying to mother’s messages.' }
  ],
  'arjun-nair': [
    { name: 'Night-time hypervigilance', type: 'Somatic', mentions: 4, window: 'last 4 sessions', sources: 'sleep log', trajectory: 'easing', confidence: 79, spark: [8, 8, 7, 6, 5, 4], focus: 'One full night logged. Extend the wind-down script — reinforce, he minimises gains.' }
  ],
  'sneha-kapoor': [
    { name: 'Perfectionist whisper', type: 'Cognitive', mentions: 3, window: 'last 4 sessions', sources: 'reflections', trajectory: 'easing', confidence: 82, spark: [7, 6, 5, 4, 4, 3], focus: 'She names “the whisper” without obeying it — graduation plan is on track.' }
  ],
  'devika-sharma': [
    { name: 'Scattered over-commitment', type: 'Behavioural', mentions: 2, window: 'first 2 sessions', sources: 'intake + session notes', trajectory: 'rising', confidence: 60, spark: [3, 4, 4, 5, 5, 6], focus: 'Early days — keep the small compass. No five-year plans yet.' }
  ],
  'imran-sheikh': [
    { name: 'Need surfaces as resentment', type: 'Relational', mentions: 4, window: 'last 4 sessions', sources: 'need log + session notes', trajectory: 'steady', confidence: 74, spark: [6, 7, 6, 7, 6, 6], focus: 'Paused for travel. On re-entry: check-in first, content second.' }
  ]
}

export const practicePatterns = [
  { clientId: 'ananya-rao', ...clientPatterns['ananya-rao'][0] },
  { clientId: 'kavya-krishnan', ...clientPatterns['kavya-krishnan'][0] },
  { clientId: 'priya-deshmukh', ...clientPatterns['priya-deshmukh'][0] }
]

// ---------- Transformation arc (deterministic, per client) ----------
export function arcFor(id) {
  const c = getClient(id)
  if (!c) return null
  const n = Math.min(c.sessionsCount, 12)
  if (n < 4) return { points: [], milestones: [] }
  const seed = id.split('').reduce((s, ch) => s + ch.charCodeAt(0), 0)
  const start = 3 + (seed % 3) * 0.3
  const end = Math.min(9.4, 4 + (c.progress / 100) * 5.4)
  const points = Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1)
    const wobble = (((seed * (i + 5)) % 7) - 3) * 0.14
    const v = start + (end - start) * t + wobble
    return { label: `S${i + 1}`, value: Math.max(1, Math.min(10, Math.round(v * 10) / 10)) }
  })
  const tl = [...c.timeline].sort((a, b) => a.date.localeCompare(b.date))
  const milestones = tl
    .filter((t) => t.type === 'milestone' || t.type === 'intake' || t.type === 'session')
    .map((t, k) => ({
      i: Math.round((k / Math.max(tl.length - 1, 1)) * (n - 1)),
      label: t.title.replace(/^Milestone · /, ''),
      story: t.body
    }))
  if (milestones.length === 0) {
    milestones.push({ i: n - 1, label: `Stage · ${c.stage}`, story: `Currently in the ${c.stage.toLowerCase()} stage of the journey.` })
  }
  return { points, milestones }
}

// ---------- AVA session prep briefs (scripted) ----------
export const prepBriefs = {
  'ananya-rao': {
    mood: 'Softening — distress on self-blame belief moved 8→4 last session.',
    loops: 'Reframe journal day 4 of 7; “first no” win at work not yet celebrated aloud.',
    opening: '“Tell me about the no — what did it cost, and what did it give you?”'
  },
  'vikram-menon': {
    mood: 'Focused, quietly proud — first unhedged goal articulated.',
    loops: 'Values Compass submitted; micro-commitment loop not yet designed.',
    opening: '“Read the goal aloud again — did it flinch this time?”'
  },
  'priya-deshmukh': {
    mood: 'Calm 9/10 on imagined arrival; somatic markers softening.',
    loops: 'Q1 keynote this month; tapering to fortnightly still undecided.',
    opening: '“Where did the lake show up for you between now and then?”'
  },
  'rahul-verma': {
    mood: 'Raw but curious — abandonment thread surfaced gently.',
    loops: 'Pattern Timeline due; watch for over-intellectualising.',
    opening: '“What did you notice in your body when you wrote the timeline?”'
  },
  'meera-iyer': {
    mood: 'Tender, regulated — tears came, then relief, after session 11.',
    loops: 'Dream journal ongoing; the corridor door not yet approached.',
    opening: '“Has the corridor visited since we last sat with it?”'
  },
  'kavya-krishnan': {
    mood: 'Proud — set a boundary without apologising.',
    loops: 'Three real-world reps due; family visit next month needs scripts.',
    opening: '“Which rep felt truest in your mouth — and which felt borrowed?”'
  },
  'arjun-nair': {
    mood: 'Quietly hopeful — one full night of sleep since the wind-down script.',
    loops: 'Sleep log due Sunday; he minimises his own gains.',
    opening: '“Say the full night out loud again — what happens inside as you do?”'
  },
  'sneha-kapoor': {
    mood: 'Warm, resourced — graduation letter drafted.',
    loops: 'One edit pass left; relapse-prevention plan to build before session 21.',
    opening: '“Which sentence in the exit story is hardest to keep?”'
  },
  'devika-sharma': {
    mood: 'Hopeful, scattered — relief visible after the seasons mapping.',
    loops: 'Small Compass questionnaire still in draft; sessions stay short.',
    opening: '“What is one quiet yes you heard this week?”'
  },
  'imran-sheikh': {
    mood: 'Paused for travel — travelling three weeks, no homework promised.',
    loops: 'Day-10 check-in due; resume with a check-in, not content.',
    opening: '“How are you, plainly — before we talk about any work?”'
  }
}

export function briefFor(id) {
  const c = getClient(id)
  if (!c) return null
  const b = prepBriefs[id]
  const nextS = sessions.find((s) => s.clientId === id && s.status === 'upcoming')
  return {
    name: c.name,
    title: `${c.name} · Session prep brief`,
    lines: [
      `Mood trend — ${b.mood}`,
      `Open loops — ${b.loops}`,
      `Suggested opening — ${b.opening}`
    ],
    meta: nextS ? `Next: ${nextS.type} · ${fmtDayShort(nextS.date)} ${nextS.time}` : `Stage ${c.stage} · ${c.sessionsCount} sessions`,
    chips: [`Open ${c.name.split(' ')[0]}’s journey`, 'Suggest an assignment']
  }
}

function fmtDayShort(iso) {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

export default { clients, sessions, assignments, followups, questionnaires, libraryItems, workflows, insights }
