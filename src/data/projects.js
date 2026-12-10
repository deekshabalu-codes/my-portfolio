export const projectCategories = [
  'All',
  'Development',
  'Documentation',
  'SEO & Content',
  'Research & Patents',
];

export const projects = [
  {
    id: 'gen-ai-eyewear',
    title: 'Gen-AI Smart Eyewear for the Visually Impaired',
    category: 'Development',
    year: '2025',
    badge: 'Published Patent',
    shortDesc:
      'Assistive wearable combining real-time object detection, currency identification, and spatial audio navigation.',
    problem:
      'Visually impaired users often rely on fragmented mobile apps that struggle with real-time currency recognition and obstacle awareness in low-connectivity or crowded environments.',
    role: 'Lead System Architect & Software Developer — designed the vision pipeline, audio feedback logic, and patent specification.',
    approach:
      'Integrated edge camera capture with generative vision and classification models to identify Indian currency denominations, detect obstacles, and stream concise spoken guidance.',
    outcome:
      'Published as an Indian patent and validated on real-world currency and indoor navigation scenarios.',
    stack: ['Python', 'Generative AI', 'Computer Vision', 'IoT Hardware', 'Audio TTS'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'n8n-book-workflow',
    title: 'AI Book Formatting Workflow in n8n',
    category: 'Development',
    year: '2026',
    badge: 'Production Automation',
    shortDesc:
      'Automated editorial pipeline turning raw conference abstracts and manuscripts into formatted books.',
    problem:
      'Manual book layout, chapter standardization, and metadata checks created multi-day bottlenecks across conference proceedings and ISBN releases.',
    role: 'Workflow Engineer & Technical Writer — built the n8n orchestration, LLM prompt chains, and QA validation gates.',
    approach:
      'Connected document ingestion, structured LLM cleaning, style-guide normalization, and automated QA checks inside n8n with human-in-the-loop review.',
    outcome:
      'Cut QA revision cycles by 28% while maintaining 98%+ formatting and editorial accuracy across 150+ processed samples.',
    stack: ['n8n', 'Generative AI', 'Prompt Engineering', 'JavaScript', 'Markdown'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'stress-monitoring',
    title: 'Stress Level Monitoring System',
    category: 'Development',
    year: '2025',
    badge: 'ML System',
    shortDesc:
      'Machine learning classifier predicting stress levels from physiological indicators and sensor telemetry.',
    problem:
      'Early stress detection requires translating noisy physiological signals into interpretable, low-latency classifications.',
    role: 'Developer & Researcher — handled feature engineering, model training, evaluation, and technical documentation.',
    approach:
      'Preprocessed multi-signal physiological datasets, compared supervised classifiers, and surfaced actionable stress state predictions with clear threshold indicators.',
    outcome:
      'Delivered a reproducible ML pipeline paired with structured user and system documentation.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'SQL', 'Data Visualization'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'iot-smart-home',
    title: 'IoT Smart Home Automation',
    category: 'Development',
    year: '2024',
    badge: 'IoT',
    shortDesc:
      'Connected home control system automating appliances, environmental sensing, and remote telemetry.',
    problem:
      'Legacy household switching lacks centralized monitoring, energy awareness, and remote state control.',
    role: 'Embedded & Software Developer — implemented sensor integration, relay control logic, and monitoring UI.',
    approach:
      'Connected microcontrollers to a lightweight control layer with real-time state updates and safety fallbacks.',
    outcome:
      'Demonstrated reliable low-latency appliance switching and live sensor telemetry.',
    stack: ['C', 'IoT Sensors', 'Microcontrollers', 'REST APIs', 'HTML/CSS'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'accident-prevention',
    title: 'Vehicle Accident Prevention System',
    category: 'Development',
    year: '2024',
    badge: 'Safety Tech',
    shortDesc:
      'Embedded alert system detecting driver drowsiness, proximity hazards, and sudden impact events.',
    problem:
      'Delayed driver reaction and unmonitored fatigue contribute significantly to preventable highway collisions.',
    role: 'System Designer — built sensor fusion logic, buzzer/alert triggers, and documentation.',
    approach:
      'Combined proximity sensing and driver-state monitoring into a deterministic real-time alert loop.',
    outcome:
      'Validated prototype response times under simulated hazard conditions.',
    stack: ['Python', 'C', 'IoT Sensors', 'Embedded Systems'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'college-recruitment',
    title: 'College Recruitment Information System',
    category: 'Development',
    year: '2025',
    badge: 'Full Stack',
    shortDesc:
      'Full-stack applicant tracking and campus placement portal connecting students, recruiters, and placement officers.',
    problem:
      'Spreadsheets and scattered emails caused missed eligibility checks and poor visibility during campus hiring drives.',
    role: 'Full-Stack Developer — designed the database schema, REST endpoints, and React frontend.',
    approach:
      'Built role-based workflows for job postings, student eligibility filtering, and application stage tracking on MERN.',
    outcome:
      'Streamlined applicant shortlisting and centralized placement drive status updates.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    category: 'Development',
    year: '2026',
    badge: 'React + Motion',
    shortDesc:
      'Editorial dual-theme portfolio engineered with React 18, Tailwind CSS, Framer Motion, and modular data layers.',
    problem:
      'Standard developer templates fail to represent both software engineering rigor and editorial technical writing craft.',
    role: 'Designer & Front-End Engineer — conceived the monochrome + indigo design system, custom hooks, and motion choreography.',
    approach:
      'Separated all content into src/data/*.js, built accessible theme toggling without FOUC, and crafted spring-driven interactions respecting reduced-motion preferences.',
    outcome:
      'Static Vite build optimized for SEO, WCAG AA contrast, and fluid responsiveness from 320px to 1920px.',
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lenis'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'docs-data-systems',
    title: 'Technical Documentation for Data-Driven Systems',
    category: 'Documentation',
    year: '2025',
    badge: 'SaaS & System Docs',
    shortDesc:
      'Comprehensive system architecture workflows and user guides for ML and IoT platforms.',
    problem:
      'Complex ML and IoT builds often stall during handoff when setup steps, data schemas, and failure modes live only in code.',
    role: 'Technical Writer — interviewed contributors, mapped system states, and authored developer and end-user manuals.',
    approach:
      'Created clean Markdown and GitHub-hosted documentation alongside formatted MS Word deliverables featuring step-by-step runbooks and troubleshooting tables.',
    outcome:
      'Reduced onboarding friction for reviewers and enabled reproducible local deployment.',
    stack: ['Markdown', 'GitHub Docs', 'MS Word', 'System Diagrams', 'Docs-as-Code'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'api-integration-docs',
    title: 'API Integration & System Documentation',
    category: 'Documentation',
    year: '2025',
    badge: 'Developer Docs',
    shortDesc:
      'Endpoint references, authentication guides, and real-time data workflow documentation for REST APIs.',
    problem:
      'Backend integrations slowed down when consumers lacked clear payload examples, error codes, and sequence explanations.',
    role: 'Developer & Documentation Author — tested endpoints and wrote structured integration specs.',
    approach:
      'Documented request/response schemas, status codes, rate limits, and real-time data flow patterns in clear developer-first prose.',
    outcome:
      'Accelerated internal integration handoffs and standardized API documentation templates.',
    stack: ['REST APIs', 'JSON Schemas', 'Markdown', 'Postman', 'Git'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'ace-seo-program',
    title: 'AllCollegeEvent SEO Blog Program',
    category: 'SEO & Content',
    year: '2026',
    badge: 'Google Top 3',
    shortDesc:
      '28 programmatic location pages plus high-intent editorial guides ranking in Google Top 3.',
    problem:
      'Students searching for college events, hackathons, and upskilling resources by city were landing on fragmented aggregators instead of AllCollegeEvent.',
    role: 'SEO Blog Writer — owned keyword strategy, search-intent mapping, content production, and on-page optimization.',
    approach:
      'Built 14 Indian city pages, 14 international city pages, the pillar guide "What is a Conference", and targeted long-form guides with FAQ blocks and strategic internal linking.',
    outcome:
      'Multiple articles achieved Top 3 Google rankings, driving sustained organic student traffic.',
    stack: ['Semantic SEO', 'Keyword Research', 'Google Search Console', 'On-Page SEO', 'WordPress'],
    githubUrl: '',
    liveUrl: 'https://www.allcollegeevent.com/blog/',
  },
  {
    id: 'ace-seo-audit',
    title: 'SEO Audit & Content Optimization of allcollegeevent.com',
    category: 'SEO & Content',
    year: '2026',
    badge: 'Technical Audit',
    shortDesc:
      'Full-site technical and content audit diagnosing backlink deficits, page performance, and thin pages.',
    problem:
      'Organic growth was capped by crawl inefficiencies, thin category pages, and under-optimized metadata across core site routes.',
    role: 'SEO Strategist — performed site-wide diagnostics and authored a prioritized remediation roadmap.',
    approach:
      'Evaluated Core Web Vitals, internal link depth, backlink authority gaps, and content thinness across key commercial and editorial templates.',
    outcome:
      'Delivered an actionable audit blueprint guiding editorial expansion and technical cleanup.',
    stack: ['SEO Audits', 'Google Analytics', 'Google Search Console', 'SERP Analysis'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'ace-pitch-deck',
    title: 'Collaboration Proposal & Pitch Deck for AllCollegeEvent',
    category: 'SEO & Content',
    year: '2026',
    badge: 'Partnership Strategy',
    shortDesc:
      'Strategic partnership proposal and editorial pitch deck structured for institutional event collaborations.',
    problem:
      'College organizers needed a concise value narrative explaining why listing events on AllCollegeEvent amplifies campus reach.',
    role: 'Content Strategist & Copywriter — structured positioning, proof points, and slide narrative.',
    approach:
      'Paired audience metrics with crisp editorial storytelling and clear onboarding CTAs for student organizers.',
    outcome:
      'Equipped outreach teams with a cohesive deck for college and hackathon partnerships.',
    stack: ['Copywriting', 'Canva', 'Content Strategy', 'B2C Positioning'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'photovoltaic-patent',
    title: 'Photovoltaic Powered Focused Photo Energy Based Metal Cutting Machine',
    category: 'Research & Patents',
    year: '2023',
    badge: 'Patent App. 202341047073 A',
    shortDesc:
      'Published Indian patent (Sept 2023) designing a solar-assisted focused photo-energy metal cutting mechanism.',
    problem:
      'Conventional industrial cutting processes depend heavily on grid power and high thermal waste.',
    role: 'Co-Inventor & Technical Author — contributed to system conceptualization and formal patent documentation.',
    approach:
      'Combined photovoltaic power harvesting with concentrated photo-energy optics for sustainable precision cutting.',
    outcome:
      'Officially published by the Indian Patent Office under Application No. 202341047073 A (September 2023).',
    stack: ['Patent Drafting', 'Photovoltaics', 'Optics', 'Hardware R&D'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'sap-editorial-review',
    title: 'Editorial Review of an SAP S/4HANA Finance Manuscript',
    category: 'Research & Patents',
    year: '2026',
    badge: 'Technical Editing',
    shortDesc:
      'End-to-end technical and structural editorial review of a full-length enterprise SAP S/4HANA Finance book.',
    problem:
      'Complex enterprise ERP manuscripts frequently suffer from inconsistent terminology, abrupt transitions, and formatting drift across chapters.',
    role: 'Technical Editor — reviewed chapter accuracy, structural flow, and publication readiness.',
    approach:
      'Audited technical explanations, standardized financial-module nomenclature, and refined prose clarity without diluting depth.',
    outcome:
      'Delivered a clean, publication-grade manuscript ready for ISBN registration and multi-channel release.',
    stack: ['Technical Editing', 'Proofreading', 'Publishing QA', 'Enterprise Docs'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'myntra-brand-health',
    title: 'Myntra Brand Health Report',
    category: 'Research & Patents',
    year: '2025',
    badge: 'Market Research',
    shortDesc:
      'Structured brand perception, digital visibility, and competitive positioning research report on Myntra.',
    problem:
      'Understanding e-commerce brand equity requires synthesizing customer sentiment, search presence, and category differentiation.',
    role: 'Researcher & Writer — compiled market signals, structured insights, and wrote the executive report.',
    approach:
      'Evaluated digital touchpoints, category strengths, and consumer perception themes into an editorial research brief.',
    outcome:
      'Produced a clear, insight-led brand health assessment suitable for strategic decision-making.',
    stack: ['Market Research', 'Power BI', 'Excel', 'Editorial Reporting'],
    githubUrl: '',
    liveUrl: '',
  },
];
