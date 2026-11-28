export interface ProgramModule {
  code: string;
  title: string;
  focus: string;
  description: string;
}

export interface ProgramItem {
  slug: string;
  title: string;
  subtitle: string;
  ageGroup: 'Ages 7–10' | 'Ages 10–14' | 'Ages 13–18';
  gradeBand: string;
  subjectArea: 'Inquiry & Logic' | 'Mathematics' | 'Sciences' | 'Communication' | 'Synthesis';
  format: '1-on-1 Mentorship' | 'Small Cohort (Up to 5)' | '1-on-1 or Small Cohort';
  pacing: string;
  positioning: string;
  objectiveSummary: string;
  objectives: string[];
  differentiators: string[];
  modules: ProgramModule[];
  methodologyFocus: string;
  intendedOutcomes: string[];
  faqs: { question: string; answer: string }[];
  visualMotif: 'orbit' | 'lattice' | 'prism' | 'waveform' | 'constellation';
}

export interface EducatorProfile {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  expertise: string[];
  philosophy: string;
  experience: string;
  portraitUrl?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  programTitle?: string;
  type: 'parent' | 'student';
  outcomeNote?: string;
}

export interface ResourceGuide {
  slug: string;
  title: string;
  category: 'Learning Philosophy' | 'Parent Guide' | 'Thinking Habits' | 'Study Craft';
  readTime: string;
  audience: string;
  summary: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const brandConfig = {
  brandName: 'Manthan Minds',
  tagline: 'Think. Learn. Grow.',
  logoAssetUrl: '' as string, // Optional: supply path to an official raster/SVG logo override

  /**
   * Editable Contact & Portal Configuration.
   * Leave empty strings where official details are not yet published so no placeholder/invalid links appear.
   */
  contact: {
    email: '',
    phone: '',
    location: '',
    consultationMode: 'Online & Guided Discovery Sessions',
    learningPortalUrl: '',
    socialLinks: [] as { label: string; url: string }[],
  },

  hero: {
    eyebrow: 'Intellectual Education & Mentorship',
    supportingCopy:
      'An education designed not merely to transfer answers, but to cultivate how young minds question, understand, and grow with lasting clarity.',
    primaryCta: 'Book a Consultation',
    secondaryCta: 'Explore Programs',
  },

  /**
   * Verified Commitments (used in Section 03 instead of unverified numeric metrics).
   * Add verified numeric statistics to `verifiedMetrics` only when confirmed.
   */
  verifiedMetrics: [] as { value: string; label: string; context: string }[],

  commitments: [
    {
      index: '01',
      title: 'Inquiry Before Instruction',
      detail: 'Every concept begins with curiosity and a meaningful question rather than a rule to memorise.',
    },
    {
      index: '02',
      title: 'First-Principles Clarity',
      detail: 'Students trace why an idea works before applying formulas, frameworks, or shortcuts.',
    },
    {
      index: '03',
      title: 'Individualised Pacing',
      detail: 'Guidance adapts to how each learner reasons, pauses, connects, and gains confidence.',
    },
    {
      index: '04',
      title: 'Reflective Independence',
      detail: 'Built to help learners articulate their reasoning and approach unfamiliar problems calmly.',
    },
  ],

  learningShifts: [
    {
      id: 'understanding',
      from: 'Surface memorisation',
      to: 'Conceptual understanding',
      headline: 'When students grasp the structure behind an idea, recall becomes natural.',
      explanation:
        'Rote repetition fades as soon as a question changes its wording. By examining underlying structure and visual relationships first, learners build mental models they can adapt anywhere.',
      geometryStage: 1,
    },
    {
      id: 'curiosity',
      from: 'Passive absorption',
      to: 'Active questioning',
      headline: 'Genuine learning starts when a student feels safe to ask why.',
      explanation:
        'Instead of rushing toward the textbook answer, mentors pause to examine hypotheses, test edge cases, and turn hesitation into structured curiosity.',
      geometryStage: 2,
    },
    {
      id: 'pacing',
      from: 'Uniform pace',
      to: 'Personalised attention',
      headline: 'Two students rarely stumble at the exact same step.',
      explanation:
        'A rigid syllabus leaves foundational gaps hidden beneath new chapters. Diagnostic dialogue locates where clarity broke down and rebuilds from solid ground.',
      geometryStage: 3,
    },
    {
      id: 'confidence',
      from: 'Academic pressure',
      to: 'Intellectual confidence',
      headline: 'Confidence grows from knowing how to think through the unfamiliar.',
      explanation:
        'When learners experience solving a novel problem through their own reasoning, anxiety gives way to quiet composure and genuine enjoyment of challenge.',
      geometryStage: 4,
    },
  ],

  chapters: [
    {
      id: 'think',
      number: 'Chapter 01',
      word: 'Think.',
      title: 'Curiosity, questioning, and the spark of independent reasoning.',
      description:
        'Before definitions or procedures, learners are invited to observe patterns, notice contradictions, and form their own conjectures. Thinking is treated as a deliberate craft rather than a race for quick answers.',
      pillars: [
        'Socratic questioning that honours how a student naturally notices the world',
        'Space to test conjectures without fear of immediate correction',
        'Visual and intuitive framing before formal notation',
      ],
    },
    {
      id: 'learn',
      number: 'Chapter 02',
      word: 'Learn.',
      title: 'Structured discovery that turns scattered facts into coherent understanding.',
      description:
        'Fragments begin to connect. Mentors guide learners to link new concepts to what they already know, building clear mental architecture across mathematics, science, and expression.',
      pillars: [
        'First-principles explanations that reveal the why behind every step',
        'Guided bridges from concrete examples to abstract principles',
        'Intentional practice that strengthens reasoning rather than repetition',
      ],
    },
    {
      id: 'grow',
      number: 'Chapter 03',
      word: 'Grow.',
      title: 'Confidence, articulate judgement, and lasting intellectual independence.',
      description:
        'Understanding matures into capability. Students learn to evaluate their own work, communicate ideas clearly, and carry disciplined habits of thought into every classroom and challenge ahead.',
      pillars: [
        'Articulating reasoning aloud and in structured writing',
        'Transferring concepts across unfamiliar, multi-step problems',
        'Calm composure and self-directed study habits over time',
      ],
    },
  ],

  differentiators: [
    {
      id: 'attention',
      kicker: '01 · Mentorship',
      title: 'Individualised Attention Without Noise',
      description:
        'Sessions are structured around close observation of how a student thinks—where they hesitate, how they frame problems, and what sparks engagement.',
      span: 'lg:col-span-7',
      treatment: 'editorial',
    },
    {
      id: 'first-principles',
      kicker: '02 · Pedagogy',
      title: 'Built on First Principles',
      description:
        'We resist isolated tricks. Every topic is anchored in why it behaves the way it does so knowledge compounds across years.',
      span: 'lg:col-span-5',
      treatment: 'diagram',
    },
    {
      id: 'socratic',
      kicker: '03 · Dialogue',
      title: 'Socratic Exploration',
      description:
        'Mentors ask calibrated questions that lead learners to discover insights themselves—creating moments of genuine ownership.',
      span: 'lg:col-span-4',
      treatment: 'glass',
    },
    {
      id: 'application',
      kicker: '04 · Transfer',
      title: 'Concept to Application',
      description:
        'Ideas are immediately tested through reasoning puzzles, real-world phenomena, and open-ended synthesis rather than repetitive drills.',
      span: 'lg:col-span-4',
      treatment: 'geometry',
    },
    {
      id: 'transparency',
      kicker: '05 · Partnership',
      title: 'Clear Progress Visibility for Parents',
      description:
        'Families receive thoughtful observations on conceptual milestones, reasoning habits, and next focus areas—not vague grades alone.',
      span: 'lg:col-span-4',
      treatment: 'pacing',
    },
  ],

  programs: [
    {
      slug: 'foundations-of-inquiry',
      title: 'Foundations of Inquiry & Quantitative Thinking',
      subtitle: 'Cultivating natural curiosity, number sense, and structured observation.',
      ageGroup: 'Ages 7–10',
      gradeBand: 'Grades 2–5',
      subjectArea: 'Inquiry & Logic',
      format: '1-on-1 or Small Cohort',
      pacing: 'Flexible weekly rhythm · Diagnostic-led',
      positioning:
        'Designed for young learners during the formative years when curiosity is highest and foundational reasoning habits take root.',
      objectiveSummary:
        'Build deep number intuition, visual spatial reasoning, and the confidence to explain why an answer makes sense.',
      objectives: [
        'Develop intuitive fluency with numbers, shapes, and proportional relationships',
        'Practise asking structured questions when encountering unfamiliar puzzles',
        'Articulate step-by-step reasoning verbally and through simple visual diagrams',
      ],
      differentiators: [
        'Zero rote speed-drilling; focus on playful precision and genuine curiosity',
        'Visual models precede symbolic arithmetic',
        'Gentle confidence-building for both hesitant and eager learners',
      ],
      modules: [
        {
          code: 'Module 01',
          title: 'Seeing Patterns & Structure',
          focus: 'Visual logic & sequences',
          description: 'Exploring symmetry, spatial arrangements, and growing geometric patterns.',
        },
        {
          code: 'Module 02',
          title: 'The Architecture of Number',
          focus: 'Number sense & mental models',
          description: 'Understanding composition, decomposition, and proportional thinking without mechanical tricks.',
        },
        {
          code: 'Module 03',
          title: 'Everyday Cause & Inquiry',
          focus: 'Early scientific reasoning',
          description: 'Observing everyday phenomena, predicting outcomes, and testing simple hypotheses.',
        },
      ],
      methodologyFocus:
        'Hands-on visual reasoning, guided conversation, and narrative problem-solving tailored to younger attention spans.',
      intendedOutcomes: [
        'Greater willingness to explore unfamiliar questions without rushing',
        'Stronger foundational number and spatial intuition',
        'Clearer expression of ideas in complete, reasoned sentences',
      ],
      faqs: [
        {
          question: 'Does my child need prior advanced preparation for this track?',
          answer:
            'No. We begin with a gentle discovery conversation to understand your child’s current comfort, curiosity, and conceptual foundations.',
        },
        {
          question: 'How is this different from standard primary tuition?',
          answer:
            'Rather than repeating school worksheets, sessions focus on understanding why mathematical and logical ideas work so school topics become naturally easier.',
        },
      ],
      visualMotif: 'orbit',
    },
    {
      slug: 'conceptual-mathematics-logic',
      title: 'Conceptual Mathematics & Logical Reasoning',
      subtitle: 'Moving from memorised formulas to deep structural mastery.',
      ageGroup: 'Ages 10–14',
      gradeBand: 'Grades 5–9',
      subjectArea: 'Mathematics',
      format: '1-on-1 or Small Cohort',
      pacing: 'Structured term progression · Customised depth',
      positioning:
        'For middle-school learners ready to bridge arithmetic intuition into algebraic structure, geometry, and deductive proof.',
      objectiveSummary:
        'Transform mathematics from a list of disconnected procedures into a coherent, visual, and logical language.',
      objectives: [
        'Understand algebraic reasoning as generalised structure rather than symbol shuffling',
        'Build geometric intuition through invariants, transformations, and visual proofs',
        'Diagnose and close hidden foundational gaps in fractions, ratios, and equations',
      ],
      differentiators: [
        'Diagnostic mapping of prerequisite concepts before advancing',
        'Multi-representation approach: visual, numeric, algebraic, and verbal',
        'Non-routine reasoning problems that reward deep thought over memorisation',
      ],
      modules: [
        {
          code: 'Module 01',
          title: 'Proportional & Algebraic Thinking',
          focus: 'Ratios, invariants & equations',
          description: 'Connecting ratios, linear relationships, and algebraic balance intuitively.',
        },
        {
          code: 'Module 02',
          title: 'Geometric Reasoning & Proof',
          focus: 'Spatial deduction',
          description: 'Moving from measurement to deductive geometric arguments and visual clarity.',
        },
        {
          code: 'Module 03',
          title: 'Combinatorics & Strategic Logic',
          focus: 'Structured counting & deduction',
          description: 'Learning how to break complex problems into exhaustive, verifiable cases.',
        },
      ],
      methodologyFocus:
        'Socratic problem workshops where students construct conjectures, inspect counterexamples, and refine proofs alongside a mentor.',
      intendedOutcomes: [
        'Reduced reliance on memorised formula sheets',
        'Calm, structured approach to unfamiliar multi-step mathematics problems',
        'Clearer written mathematical communication',
      ],
      faqs: [
        {
          question: 'Can this align with our school curriculum?',
          answer:
            'Yes. While our emphasis is conceptual mastery, we align pacing and conceptual bridges with your learner’s school syllabus during the initial consultation.',
        },
        {
          question: 'Is this suitable for students who feel anxious about maths?',
          answer:
            'Yes. Many learners feel anxious only because foundational steps were rushed earlier. Rebuilding from understanding restores clarity and calm.',
        },
      ],
      visualMotif: 'lattice',
    },
    {
      slug: 'scientific-systems-reasoning',
      title: 'Scientific Systems & Experimental Thinking',
      subtitle: 'Understanding physical, biological, and causal systems from the ground up.',
      ageGroup: 'Ages 10–14',
      gradeBand: 'Grades 6–9',
      subjectArea: 'Sciences',
      format: 'Small Cohort (Up to 5)',
      pacing: 'Guided weekly inquiry · Reflective lab logs',
      positioning:
        'Crafted for curious minds who want to understand how natural and physical systems actually behave rather than memorising textbook definitions.',
      objectiveSummary:
        'Cultivate hypothesis framing, causal reasoning, variable isolation, and evidence-based explanation across science.',
      objectives: [
        'Learn to isolate variables, interpret data, and recognise confounding factors',
        'Connect everyday physical phenomena to underlying energy, force, and system models',
        'Write concise, evidence-grounded scientific explanations',
      ],
      differentiators: [
        'Phenomenon-first learning: observe first, name principles second',
        'Interactive thought experiments and conceptual simulations',
        'Cross-disciplinary links between physics, chemistry, biology, and mathematics',
      ],
      modules: [
        {
          code: 'Module 01',
          title: 'Cause, Evidence & Variable Thinking',
          focus: 'Scientific method in practice',
          description: 'Designing clean comparisons and distinguishing correlation from causal mechanism.',
        },
        {
          code: 'Module 02',
          title: 'Models of Motion, Matter & Energy',
          focus: 'Physical intuition',
          description: 'Building mental models of equilibrium, conservation, and dynamic change.',
        },
        {
          code: 'Module 03',
          title: 'Living Systems & Feedback Loops',
          focus: 'Biological & ecological thinking',
          description: 'Understanding adaptation, regulation, and interdependence in complex systems.',
        },
      ],
      methodologyFocus:
        'Guided inquiry dialogues paired with conceptual visual models that invite prediction, testing, and reflection.',
      intendedOutcomes: [
        'Ability to reason from evidence rather than reciting textbook lines',
        'Deeper appreciation of how scientific models evolve',
        'Stronger analytical confidence across middle and senior sciences',
      ],
      faqs: [
        {
          question: 'Are practical experiments required at home?',
          answer:
            'No specialised lab equipment is required. Explorations use guided conceptual visualisations and simple, safe everyday observations.',
        },
      ],
      visualMotif: 'prism',
    },
    {
      slug: 'articulation-critical-writing',
      title: 'Articulation, Rhetoric & Critical Reading',
      subtitle: 'Learning to read closely, reason clearly, and write with precision.',
      ageGroup: 'Ages 10–14',
      gradeBand: 'Grades 5–9',
      subjectArea: 'Communication',
      format: '1-on-1 or Small Cohort',
      pacing: 'Seminar & workshop cadence',
      positioning:
        'Clear thinking and clear writing are inseparable. This track strengthens comprehension, structured argument, and authentic voice.',
      objectiveSummary:
        'Help learners read beneath the surface of texts, evaluate claims fairly, and express complex thoughts with clarity and grace.',
      objectives: [
        'Identify central arguments, hidden assumptions, and evidence in varied texts',
        'Structure persuasive and analytical essays with logical flow',
        'Develop precision in vocabulary, tone, and spoken articulation',
      ],
      differentiators: [
        'Small-group seminar dialogue paired with thoughtful line-by-line feedback',
        'No formulaic essay templates; emphasis on genuine structure and thought',
        'Balances analytical rigour with creative clarity',
      ],
      modules: [
        {
          code: 'Module 01',
          title: 'Deep Reading & Inference',
          focus: 'Textual discernment',
          description: 'Distinguishing observation, interpretation, tone, and authorial intent.',
        },
        {
          code: 'Module 02',
          title: 'Architecture of an Argument',
          focus: 'Structured reasoning',
          description: 'Organising claims, counterperspectives, and evidence into coherent prose.',
        },
        {
          code: 'Module 03',
          title: 'Voice, Clarity & Revision',
          focus: 'Editorial craft',
          description: 'Learning that strong writing emerges through thoughtful revision and precision.',
        },
      ],
      methodologyFocus:
        'Close reading seminars, iterative drafting with mentor commentary, and structured oral articulation exercises.',
      intendedOutcomes: [
        'Sharper reading comprehension across humanities and STEM texts',
        'Structured, persuasive writing with authentic clarity',
        'Confidence in classroom discussion and presentation',
      ],
      faqs: [
        {
          question: 'How is writing feedback delivered?',
          answer:
            'Mentors review drafts collaboratively with the learner, focusing on clarity of reasoning and structure rather than surface-level red ink.',
        },
      ],
      visualMotif: 'waveform',
    },
    {
      slug: 'interdisciplinary-synthesis-mentorship',
      title: 'Interdisciplinary Synthesis & Senior Mentorship',
      subtitle: '1-on-1 intellectual mentorship for independent projects, depth, and academic maturity.',
      ageGroup: 'Ages 13–18',
      gradeBand: 'Grades 8–12',
      subjectArea: 'Synthesis',
      format: '1-on-1 Mentorship',
      pacing: 'Bespoke mentorship roadmap',
      positioning:
        'Tailored one-on-one mentorship for older students seeking deeper conceptual command, independent research habits, or interdisciplinary clarity.',
      objectiveSummary:
        'Bridge advanced conceptual understanding with independent inquiry, disciplined study architecture, and articulate synthesis.',
      objectives: [
        'Master complex conceptual frameworks in mathematics, sciences, or humanities',
        'Design and complete an independent inquiry or analytical synthesis project',
        'Build sustainable metacognitive habits for senior secondary study',
      ],
      differentiators: [
        'Fully bespoke curriculum co-designed after diagnostic consultation',
        'Combines subject depth with critical reasoning and communication',
        'Focused on long-term intellectual maturity rather than short-term cramming',
      ],
      modules: [
        {
          code: 'Phase 01',
          title: 'Diagnostic & Intellectual Mapping',
          focus: 'Strengths & conceptual frontier',
          description: 'Identifying core strengths, conceptual gaps, and meaningful curiosity directions.',
        },
        {
          code: 'Phase 02',
          title: 'Deep Domain Exploration',
          focus: 'Rigorous first-principles study',
          description: 'Working through advanced concepts with primary reasoning and structured synthesis.',
        },
        {
          code: 'Phase 03',
          title: 'Independent Synthesis & Defence',
          focus: 'Original articulation',
          description: 'Presenting a reasoned paper, model, or demonstration with clarity and poise.',
        },
      ],
      methodologyFocus:
        'High-trust 1-on-1 tutorial dialogue modelled on classical tutorial mentorship and structured independent research.',
      intendedOutcomes: [
        'Self-directed learning discipline and time architecture',
        'Ability to synthesise complex ideas across disciplines',
        'Preparedness for demanding senior coursework and interviews',
      ],
      faqs: [
        {
          question: 'How is a senior mentorship plan designed?',
          answer:
            'Every senior mentorship engagement begins with a consultation with both parent and student to align goals, subject focus, and weekly rhythm.',
        },
      ],
      visualMotif: 'constellation',
    },
  ] as ProgramItem[],

  methodologyStages: [
    {
      step: '01',
      phase: 'Think.',
      title: 'Discover the Learner',
      summary: 'We begin by listening—observing how the student approaches unfamiliar questions, where curiosity sparks, and how they reason aloud.',
      detail: 'No stressful placement tests. A calm diagnostic conversation reveals genuine strengths and thinking habits.',
      visualLabel: 'Conceptual Illustration · Inquiry Discovery',
    },
    {
      step: '02',
      phase: 'Think.',
      title: 'Understand Conceptual Gaps',
      summary: 'Difficulty in advanced topics almost always traces back to an unexamined earlier assumption. We locate those quiet fractures early.',
      detail: 'Instead of re-teaching whole grades blindly, we pinpoint the exact mental model that needs rebuilding.',
      visualLabel: 'Conceptual Illustration · Foundation Mapping',
    },
    {
      step: '03',
      phase: 'Learn.',
      title: 'Shape the Personal Roadmap',
      summary: 'Every learner receives a clear, paced pathway balancing foundational clarity, challenge, and space for curiosity.',
      detail: 'Parents and students see the arc of upcoming concepts and why each milestone matters.',
      visualLabel: 'Conceptual Illustration · Learning Architecture',
    },
    {
      step: '04',
      phase: 'Learn.',
      title: 'Guided Socratic Exploration',
      summary: 'Mentors introduce ideas visually and intuitively first, guiding students through calibrated questions to uncover the principle themselves.',
      detail: 'Discovery creates ownership—ideas understood firsthand rarely need to be crammed.',
      visualLabel: 'Conceptual Illustration · Guided Dialogue',
    },
    {
      step: '05',
      phase: 'Grow.',
      title: 'Apply Across Contexts',
      summary: 'Concepts are tested on non-routine problems, real-world scenarios, and cross-topic challenges rather than repetitive drills.',
      detail: 'Students learn to recognise structure even when surface wording changes.',
      visualLabel: 'Conceptual Illustration · Transfer & Synthesis',
    },
    {
      step: '06',
      phase: 'Grow.',
      title: 'Reflect & Build Mastery',
      summary: 'Learners articulate what shifted in their thinking, review errors thoughtfully, and carry stronger intellectual habits forward.',
      detail: 'Progress is shared transparently with parents through clear qualitative and milestone reflections.',
      visualLabel: 'Conceptual Illustration · Reflective Growth',
    },
  ],

  audiences: {
    students: {
      headline: 'A space where questions are welcomed and ideas finally click.',
      lead: 'Learning shouldn’t feel like memorising rules in the dark. At Manthan Minds, you explore how things work until the logic feels natural.',
      points: [
        {
          title: 'Freedom to Ask Why',
          body: 'Pause whenever something feels unclear. Every question is treated as a doorway into deeper understanding.',
        },
        {
          title: 'Visual & Intuitive Clarity',
          body: 'See the shapes, patterns, and reasoning behind complex topics before touching heavy formulas.',
        },
        {
          title: 'Real Confidence in New Situations',
          body: 'Know how to approach an unfamiliar question calmly instead of hoping you remember the right trick.',
        },
        {
          title: 'Mentors Who Listen',
          body: 'Work with thoughtful educators who adapt to your pace and take your ideas seriously.',
        },
      ],
    },
    parents: {
      headline: 'Thoughtful mentorship that builds lasting capability, not temporary cramming.',
      lead: 'Parents choose Manthan Minds when they want their child to develop genuine comprehension, composure, and intellectual independence.',
      points: [
        {
          title: 'Structured Diagnostic Clarity',
          body: 'Understand precisely where your child feels secure and which foundational concepts need careful attention.',
        },
        {
          title: 'Individualised Attention',
          body: 'Small-cohort and 1-on-1 formats ensure your child is never lost in a crowded lecture room.',
        },
        {
          title: 'Transparent Progress Observations',
          body: 'Receive clear updates on conceptual milestones, reasoning habits, and engagement—without vague jargon.',
        },
        {
          title: 'Timeless Academic Foundations',
          body: 'Strong conceptual reasoning supports school performance today while preparing learners for complex challenges ahead.',
        },
      ],
    },
  },

  /**
   * Verified Educators & Testimonials.
   * Per brand truth guidelines: keep empty until authentic, verified profiles & testimonials are supplied.
   * When populated, dedicated sections render automatically without code changes.
   */
  verifiedEducators: [] as EducatorProfile[],

  facultyStandards: [
    {
      title: 'Deep Domain Fluency',
      description: 'Mentors are selected not merely for credentials, but for their ability to explain complex ideas with simplicity and warmth.',
    },
    {
      title: 'Socratic Patience',
      description: 'Every educator is trained to guide learners toward insight through calibrated questions rather than rushing to give answers.',
    },
    {
      title: 'Diagnostic Observation',
      description: 'Mentors notice subtle hesitations and conceptual misconceptions early, adjusting pace before frustration builds.',
    },
  ],

  verifiedTestimonials: [] as TestimonialItem[],

  brandStory: {
    eyebrow: 'The Story Behind Manthan Minds',
    headline: 'Distilling clarity through patient thought.',
    etymologyNote:
      'In Sanskrit, “Manthan” evokes the deliberate, patient churning that draws forth essence and clarity from beneath the surface.',
    paragraphs: [
      'Modern schooling often asks young people to move quickly—covering chapters, memorising procedures, and moving on before an idea has truly settled. Yet lasting intelligence rarely grows from haste.',
      'Manthan Minds was conceived as a calmer, deeper alternative: an educational space where curiosity is given room to breathe, where concepts are examined from first principles, and where every learner is guided to experience the quiet joy of understanding something completely.',
      'Our philosophy is captured in three deliberate movements—Think. Learn. Grow.—reflecting how curiosity matures into structured understanding, and how understanding matures into independent human capability.',
    ],
    values: [
      { label: 'Depth over speed', text: 'True comprehension saves years of fragile re-learning.' },
      { label: 'Respect for the learner', text: 'Every student carries genuine curiosity when given the right environment.' },
      { label: 'Clarity of craft', text: 'Simplicity, precision, and intellectual honesty in everything we teach.' },
    ],
  },

  resources: [
    {
      slug: 'from-memorisation-to-first-principles',
      title: 'From Memorisation to First Principles: Why Understanding Endures',
      category: 'Learning Philosophy',
      readTime: '4 min read',
      audience: 'For Parents & Educators',
      summary:
        'Why procedural shortcuts break down under unfamiliar problems, and how building visual mental models changes a learner’s relationship with study.',
      keyTakeaways: [
        'Procedural memory relies on fragile surface cues; conceptual models adapt to new contexts.',
        'Asking “why does this step remain true?” turns passive homework into active inquiry.',
        'Slowing down at foundational concepts accelerates long-term academic fluency.',
      ],
      sections: [
        {
          heading: 'The Fragility of Memorised Steps',
          body: [
            'Many capable students perform well as long as practice questions closely mirror worked examples. The moment a problem combines two ideas or changes its framing, confidence evaporates.',
            'This is rarely a lack of effort. More often, it signals that the student was taught what to execute before understanding why the underlying relationship holds.',
          ],
        },
        {
          heading: 'Building Mental Architecture',
          body: [
            'First-principles learning asks a learner to trace an idea back to something visually or logically undeniable. When a student sees why the sum of consecutive odd numbers forms a square, they no longer need to force a formula into memory—they can reconstruct it whenever needed.',
          ],
        },
      ],
    },
    {
      slug: 'art-of-asking-better-questions',
      title: 'The Art of Asking Better Questions at Home',
      category: 'Parent Guide',
      readTime: '5 min read',
      audience: 'For Parents',
      summary:
        'Simple conversational shifts that encourage independent reasoning instead of dependency during everyday study.',
      keyTakeaways: [
        'Replace immediate correction with curiosity about the student’s reasoning path.',
        'Ask learners to explain a concept in plain language or draw what they imagine.',
        'Normalise productive pauses—thinking takes quiet time.',
      ],
      sections: [
        {
          heading: 'Why Rescuing Too Soon Backfires',
          body: [
            'When a child hesitates on a difficult question, our natural instinct is to step in with a hint or the next rule. Yet the moment just before clarity—when a mind is testing possibilities—is where real cognitive growth occurs.',
          ],
        },
        {
          heading: 'Three Questions That Open Dialogue',
          body: [
            'Try asking: “What do you already notice about this problem?”, “Could we test this idea with a smaller example first?”, or “How would you explain this step to a younger friend?” Each shifts ownership back to the learner calmly.',
          ],
        },
      ],
    },
    {
      slug: 'habits-of-independent-thinkers',
      title: 'Three Habits of Calm, Independent Thinkers',
      category: 'Thinking Habits',
      readTime: '4 min read',
      audience: 'For Students & Parents',
      summary:
        'How decomposing problems, testing small cases, and reflecting on mistakes cultivate quiet intellectual confidence.',
      keyTakeaways: [
        'Test ideas on small, concrete cases before generalising.',
        'Treat an unexpected answer as useful evidence rather than a failure.',
        'Summarise the core insight at the end of a study session in one clear sentence.',
      ],
      sections: [
        {
          heading: 'Start Small to See Big Structure',
          body: [
            'Strong problem solvers rarely leap straight to the final abstraction. They sketch a simpler version of the question, observe what stays constant, and let the pattern guide the next move.',
          ],
        },
        {
          heading: 'Reflection as the Final Step of Learning',
          body: [
            'Closing a notebook immediately after finding the right answer misses half the value of the effort. Taking sixty seconds to ask “what made this tricky, and what unlocked it?” cements the insight for months.',
          ],
        },
      ],
    },
  ] as ResourceGuide[],

  faqs: [
    {
      question: 'Who are Manthan Minds programs designed for?',
      answer:
        'Our learning pathways are crafted for school-age learners from foundational primary years through senior secondary study (typically ages 7 to 18) who benefit from deeper conceptual clarity, curiosity-led mentorship, and structured thinking habits.',
    },
    {
      question: 'How does the consultation and onboarding process work?',
      answer:
        'Every family begins with an introductory consultation. We discuss your child’s current learning environment, interests, and challenges, followed by a gentle diagnostic discovery conversation with the learner before recommending an appropriate track and mentor.',
    },
    {
      question: 'Are sessions 1-on-1 or in small groups?',
      answer:
        'We offer both 1-on-1 individualised mentorship and intimate small-cohort seminars (capped to preserve genuine dialogue). The right format depends on the program track and the learner’s goals.',
    },
    {
      question: 'Does Manthan Minds replace school or align alongside it?',
      answer:
        'Our programs complement school education by strengthening the conceptual foundations, logical reasoning, and study craft that make school coursework meaningfully clearer.',
    },
    {
      question: 'How do parents stay informed about progress?',
      answer:
        'Parents receive clear, structured reflections outlining conceptual milestones achieved, areas of growing independence, and upcoming learning focus—prioritising substantive insight over generic scores.',
    },
    {
      question: 'Do I need to commit before trying a consultation?',
      answer:
        'No. The initial consultation is an unhurried conversation to understand your learner’s needs and determine whether Manthan Minds is the right fit.',
    },
  ],
};
