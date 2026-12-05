export interface SkillItem {
  id: string;
  name: string;
  category: 'Programming' | 'Web Development' | 'Database' | 'AI & Data Science' | 'Tools' | 'Additional Skills';
  summary: string;
  applications: {
    title: string;
    context: string;
    projectSlug?: string;
    repoUrl?: string;
  }[];
}

export interface ProjectArchitectureNode {
  id: string;
  label: string;
  layer: 'input' | 'processing' | 'model' | 'output' | 'storage';
  detail: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Computer Vision' | 'AI Agents' | 'Industrial AI' | 'Full-Stack';
  categories: ('Computer Vision' | 'AI Agents' | 'Industrial AI' | 'Full-Stack')[];
  tagline: string;
  description: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  keyFeatures: string[];
  techStack: string[];
  architectureNodes: ProjectArchitectureNode[];
  architectureNote: string;
  roleTitle: string;
  ownershipType: 'Individual Project' | 'Collaborative Team Project';
  contributions: string[];
  githubUrl: string;
  repoStatusNote: string;
  verifiedAssets: {
    title: string;
    caption: string;
    src?: string;
    type: 'diagram' | 'spec';
  }[];
  scenarioPrompt: string;
  scenarioInsight: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  badge?: string;
  focusAreas: string[];
  certificateAssetUrl?: string;
  note: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  eventOrVenue: string;
  year?: string;
  summary: string;
  type: 'Competition' | 'Hackathon';
  imageAssetUrl?: string;
}

export interface JourneyStep {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  kind: 'education' | 'internship' | 'certification' | 'achievement' | 'project';
}

export const PROFILE = {
  name: 'ABINAYA S',
  initials: 'AS',
  tagline: 'Beyond a Resume. A Story of Building.',
  heroLabel: "HELLO, WORLD! I'M",
  headline: 'AI & Data Science Student | Aspiring AI/ML Developer | Technology Enthusiast',
  rotatingPhrases: [
    'Building Intelligent Solutions',
    'Exploring Artificial Intelligence',
    'Turning Ideas Into Projects',
    'Learning, Building and Innovating',
  ],
  heroIntro:
    'I am an Artificial Intelligence and Data Science undergraduate passionate about software engineering, computer vision, and practical AI systems. I enjoy turning real-world challenges into reliable, accessible applications through hands-on building and collaborative teamwork.',
  summary:
    'AI & Data Science student with a foundation in Python, Java, problem-solving and AI application development. Interested in building practical AI solutions through projects, collaborative development and continuous learning.',
  location: 'Karur, Tamil Nadu, India',
  email: 'abinayapasuvai@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abinaya04',
  github: 'https://github.com/Abinaya2006382',
  languages: ['English', 'Tamil'],
  photoUrl: '/assets/abinaya-profile.jpg',
  resumeUrl: '/assets/Abinaya_S_Resume.pdf',
  floatingHeroTags: ['AI/ML', 'Python', 'Java', 'Problem Solver'],
};

export const JOURNEY_TIMELINE: JourneyStep[] = [
  {
    id: 'schooling',
    period: '2021 – 2024',
    title: 'Kongu Higher Secondary School',
    subtitle: 'SSLC: 88.6% | HSC: 86%',
    description:
      'Built a strong academic foundation in mathematics, science, and analytical reasoning while developing dual-language typing proficiency in English and Tamil (Junior & Senior levels).',
    kind: 'education',
  },
  {
    id: 'btech',
    period: '2024 – 2028',
    title: 'B.Tech Artificial Intelligence & Data Science',
    subtitle: 'V.S.B. Engineering College • CGPA: 8.60',
    description:
      'Pursuing undergraduate engineering in AI & Data Science, focusing on machine learning, database management systems, computer vision, and full-stack AI engineering.',
    kind: 'education',
  },
  {
    id: 'certifications-track',
    period: 'Academic & Technical Certifications',
    title: 'NPTEL, NASSCOM & Salesforce Learning Milestones',
    subtitle: 'Deep Learning for NLP • DBMS • Data Science • IoT (Silver) • AgentBlazer Champion 2026',
    description:
      'Completed structured coursework in Deep Learning for NLP, Database Management Systems, and Data Science for Engineers (NPTEL), IoT & Digital Transformation (NASSCOM FutureSkills Prime), and Salesforce Trailhead AgentBlazer Champion 2026.',
    kind: 'certification',
  },
  {
    id: 'internships',
    period: 'Industry Exposure',
    title: 'AI / ML Internships',
    subtitle: 'Cybernaut & Codec Technologies Pvt. Ltd. (AICTE & ICAC Approved)',
    description:
      'Gained practical exposure to AI/ML workflows, model experimentation, and project-oriented technical activities bridging classroom concepts with applied engineering.',
    kind: 'internship',
  },
  {
    id: 'projects-build',
    period: 'Hands-On Engineering',
    title: 'Building Practical AI Systems',
    subtitle: 'Sign Speak AI 2.0 • Academic Planning Agent • Oil-Twin AI',
    description:
      'Architected individual full-stack AI applications in real-time sign-language recognition and DAG/CPM academic planning, alongside collaborating on the Oil-Twin AI industrial digital twin.',
    kind: 'project',
  },
  {
    id: 'recognitions',
    period: 'Recognition & 2026',
    title: 'CIT Paper Presentation & HackFusion 2026',
    subtitle: '2nd Prize at CIT • Shortlisted for HackFusion 2026 Grand Finale',
    description:
      'Earned 2nd Prize in Paper Presentation at Coimbatore Institute of Technology and reached the Grand Finale shortlist with our team at HackFusion 2026.',
    kind: 'achievement',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    summary: 'Core language for AI/ML model pipelines, FastAPI & Flask backends, computer vision, and algorithmic problem-solving.',
    applications: [
      {
        title: 'Sign Speak AI 2.0',
        context: 'Built the Flask REST API, MediaPipe hand-landmark extraction pipeline, and TensorFlow/Keras gesture classifier.',
        projectSlug: 'sign-speak-ai-2-0',
      },
      {
        title: 'Academic Project Planning & Milestone Reasoning Agent',
        context: 'Implemented FastAPI reasoning backend with NetworkX DAG topological sorting and Critical Path Method calculations.',
        projectSlug: 'academic-project-planning-agent',
      },
      {
        title: 'Applied ML & CV Repositories',
        context: 'Used across PPE Safety Surveillance AI (YOLOv8 + OpenCV), Health Risk Prediction, and Customer Support Agent.',
        repoUrl: 'https://github.com/Abinaya2006382',
      },
    ],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    summary: 'Object-oriented programming, data structures, and structured algorithmic problem solving.',
    applications: [
      {
        title: 'Core OOP & Problem Solving',
        context: 'Applied object-oriented design principles, collections, and algorithmic logic during engineering coursework and coding practice.',
      },
      {
        title: 'Software Architecture Foundations',
        context: 'Strengthened modular class design and type-safe thinking carried over into TypeScript and Python backend services.',
      },
    ],
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Programming',
    summary: 'Foundational systems programming, memory awareness, and competitive/academic logic building.',
    applications: [
      {
        title: 'Algorithmic & Academic Foundations',
        context: 'Used for foundational programming exercises, control flow, pointers, and structured problem-solving.',
      },
    ],
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Development',
    summary: 'Semantic structure and accessible markup for web applications and AI interfaces.',
    applications: [
      {
        title: 'Sign Speak AI 2.0',
        context: 'Structured the accessible live-webcam recognition dashboard and speech output interface.',
        projectSlug: 'sign-speak-ai-2-0',
      },
      {
        title: 'Academic Project Planning Agent',
        context: 'Entry document and semantic layout container for the React 19 Vite frontend.',
        projectSlug: 'academic-project-planning-agent',
      },
    ],
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web Development',
    summary: 'Responsive layouts, dark glassmorphic interfaces, and accessible visual hierarchy.',
    applications: [
      {
        title: 'Sign Speak AI 2.0',
        context: 'Styled responsive gesture cards, webcam overlay indicators, and accessible typography.',
        projectSlug: 'sign-speak-ai-2-0',
      },
      {
        title: 'Academic Project Planning Agent',
        context: 'Crafted dark-mode dashboard styling for schedule views, critical path visualizations, and rubric cards.',
        projectSlug: 'academic-project-planning-agent',
      },
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Web Development',
    summary: 'Interactive frontend behavior, async REST API integration, and real-time browser media handling (and TypeScript superset).',
    applications: [
      {
        title: 'Sign Speak AI 2.0',
        context: 'Implemented client-side webcam capture, API prediction polling, live transcript updates, and speech synthesis integration.',
        projectSlug: 'sign-speak-ai-2-0',
      },
      {
        title: 'Academic Project Planning Agent (TypeScript / React)',
        context: 'Extended JavaScript fundamentals into typed React 19 + React Flow interactive DAG graphs and delay simulations.',
        projectSlug: 'academic-project-planning-agent',
      },
    ],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Database',
    summary: 'Relational schema design, querying, joins, normalization, and persistent application state.',
    applications: [
      {
        title: 'Sign Speak AI 2.0 (SQLSchema.sql & SQLite)',
        context: 'Designed relational SQL schema and queries to persist recognized gesture history and session logs.',
        projectSlug: 'sign-speak-ai-2-0',
      },
      {
        title: 'NPTEL Database Management System',
        context: 'Completed structured academic certification covering relational algebra, SQL queries, normalization, and transactions.',
      },
    ],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    summary: 'Relational database modeling, indexing, and structured data management.',
    applications: [
      {
        title: 'Database Design & Querying Practice',
        context: 'Applied relational table design, foreign-key constraints, and analytical queries alongside SQLAlchemy/SQLite workflows.',
      },
      {
        title: 'NPTEL DBMS Certification Alignment',
        context: 'Reinforced ER modeling, normalization, and multi-table query optimization.',
      },
    ],
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'AI & Data Science',
    summary: 'Supervised classification, deep neural networks, computer vision landmarks, and model evaluation.',
    applications: [
      {
        title: 'Sign Speak AI 2.0',
        context: 'Trained TensorFlow/Keras neural network on 21-landmark (63 coordinate) hand features for real-time gesture classification.',
        projectSlug: 'sign-speak-ai-2-0',
      },
      {
        title: 'Oil-Twin AI (Collaborative)',
        context: 'Applied ML prediction concepts within a collaborative industrial digital twin for oilfield monitoring and optimization.',
        projectSlug: 'oil-twin-ai',
      },
      {
        title: 'Cybernaut AI/ML Internship',
        context: 'Practical exposure to supervised learning workflows and project-oriented technical tasks.',
      },
    ],
  },
  {
    id: 'data-analysis',
    name: 'Data Analysis',
    category: 'AI & Data Science',
    summary: 'Exploratory analysis, feature extraction, metric interpretation, and tabular reasoning.',
    applications: [
      {
        title: 'Academic Project Planning Agent',
        context: 'Compared planned vs. actual timeline durations and slippage metrics against historical academic benchmark cohorts.',
        projectSlug: 'academic-project-planning-agent',
      },
      {
        title: 'NPTEL Data Science for Engineers',
        context: 'Completed certification in statistical thinking, data exploration, and linear algebra foundations for data science.',
      },
    ],
  },
  {
    id: 'nlp',
    name: 'NLP',
    category: 'AI & Data Science',
    summary: 'Text processing, intent classification, sentiment extraction, and deep learning for language understanding.',
    applications: [
      {
        title: 'NPTEL Deep Learning for NLP',
        context: 'Studied neural language representations, sequence models, and deep learning architectures for text.',
      },
      {
        title: 'Review Sense Extraction & Customer Support Agent',
        context: 'Built NLP pipelines for feedback sentiment extraction and customer intent classification in public GitHub projects.',
        repoUrl: 'https://github.com/Abinaya2006382/Review-sense-extraction',
      },
    ],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    summary: 'Version control, collaborative repositories, documentation, and structured project delivery.',
    applications: [
      {
        title: 'Individual & Team Repositories',
        context: 'Maintains documented repositories including Sign-Speak-AI-2.0, Academic-Project-Planning-Agent, and team collaboration on Oil-Twin-Ai.',
        repoUrl: 'https://github.com/Abinaya2006382',
      },
    ],
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    summary: 'Primary IDE for Python, TypeScript, React, debugging, and integrated terminal workflows.',
    applications: [
      {
        title: 'Full-Stack & AI Development Environment',
        context: 'Used daily for writing, debugging, and testing Python FastAPI/Flask services alongside React TypeScript frontends.',
      },
    ],
  },
  {
    id: 'excel',
    name: 'Excel',
    category: 'Tools',
    summary: 'Structured tabular data organization, formula analysis, and dataset inspection.',
    applications: [
      {
        title: 'Data Preparation & Schedule Exports',
        context: 'Used for reviewing tabular datasets, tracking structured metrics, and inspecting CSV schedule exports.',
        projectSlug: 'academic-project-planning-agent',
      },
    ],
  },
  {
    id: 'typing',
    name: 'English & Tamil Typing (Junior & Senior)',
    category: 'Additional Skills',
    summary: 'Certified Junior and Senior level typing proficiency in both English and Tamil.',
    applications: [
      {
        title: 'Bilingual Documentation & Productivity',
        context: 'Enables rapid, accurate technical documentation, bilingual communication, and clean code/report authoring in English and Tamil.',
      },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    slug: 'sign-speak-ai-2-0',
    title: 'Sign Speak AI 2.0',
    shortTitle: 'Sign Speak AI 2.0',
    category: 'Computer Vision',
    categories: ['Computer Vision', 'Full-Stack'],
    tagline: 'Real-time sign language recognition with dual-hand detection and multilingual speech translation.',
    description:
      'AI-based sign-language communication assistance using computer vision and deep learning models for real-time recognition.',
    overview:
      'Sign Speak AI 2.0 is a full-stack accessibility application built to bridge communication gaps between deaf/mute individuals and non-signers. Using live webcam video, MediaPipe extracts 21 hand landmarks (63 coordinate features), a TensorFlow/Keras neural classifier predicts the gesture in real time, and the interface outputs both text and spoken audio with gesture history stored in SQLite.',
    problemStatement:
      'Communication between hearing-impaired individuals using sign language and people unfamiliar with sign language remains difficult in everyday settings. Existing hardware gloves or interpreter tools are often costly, non-portable, or lack instant speech feedback.',
    proposedSolution:
      'A lightweight, browser-accessible webcam pipeline backed by a Flask REST API, MediaPipe hand-landmark tracking, and a trained TensorFlow/Keras classifier that converts detected gestures into immediate on-screen text, multilingual speech translation, and text-to-speech audio without specialized hardware.',
    keyFeatures: [
      'Real-time webcam sign language recognition & dual-hand gesture detection',
      '21-point hand landmark extraction (63 coordinate features) via MediaPipe',
      'Deep learning gesture classification supporting core phrases (Hello, Bye, Good Morning, Help, I Love You, No, Sorry, Thank You, Thumbs Up, Thumbs Down, Welcome, Yes)',
      'Multilingual speech translation and Text-to-Speech (TTS) audio output',
      'SQLite database persistence for gesture history and session logs',
      'Containerized deployment support with Dockerfile, Gunicorn, and Procfile',
    ],
    techStack: [
      'Python',
      'TensorFlow / Keras',
      'MediaPipe',
      'OpenCV',
      'Flask REST API',
      'HTML',
      'CSS',
      'JavaScript',
      'SQLite',
      'pyttsx3',
      'Docker',
    ],
    architectureNodes: [
      {
        id: 'cam',
        label: 'Webcam Frame Capture',
        layer: 'input',
        detail: 'Browser captures live video frames and sends them to the Flask backend.',
      },
      {
        id: 'mp',
        label: 'MediaPipe Landmark Extractor',
        layer: 'processing',
        detail: 'Extracts 21 hand keypoints (63 X/Y/Z coordinate features) per frame via OpenCV + MediaPipe.',
      },
      {
        id: 'nn',
        label: 'TensorFlow / Keras Classifier',
        layer: 'model',
        detail: 'Neural network classifies extracted landmark vectors into trained gesture classes.',
      },
      {
        id: 'tts',
        label: 'Text, Translation & TTS Output',
        layer: 'output',
        detail: 'Displays recognized phrase in UI and speaks output via text-to-speech.',
      },
      {
        id: 'db',
        label: 'SQLite Gesture History',
        layer: 'storage',
        detail: 'Stores recognized gesture records using the relational schema in SQLSchema.sql.',
      },
    ],
    architectureNote: 'Pipeline derived directly from Sign-Speak-AI-2.0 repository structure (ai_engine/, backend/, frontend/, SQLSchema.sql).',
    roleTitle: 'Creator & Full-Stack AI Developer',
    ownershipType: 'Individual Project',
    contributions: [
      'Built the MediaPipe landmark extraction and neural network gesture classification pipeline in Python.',
      'Developed the Flask REST API connecting computer vision inference to the web client.',
      'Designed the relational SQLite schema (SQLSchema.sql) and documentation diagrams (ER & Use Case diagrams).',
      'Implemented the responsive dark frontend interface with live text display and speech output.',
    ],
    githubUrl: 'https://github.com/Abinaya2006382/Sign-Speak-AI-2.0',
    repoStatusNote: 'Public GitHub repository verified — includes ER Diagram, Use Case Diagram, Flask backend, AI engine, and Docker config.',
    verifiedAssets: [
      {
        title: 'Entity-Relationship (ER) Diagram',
        caption: 'Original ER Diagram from the Sign-Speak-AI-2.0 repository modeling database entities.',
        src: '/assets/sign-speak-er-diagram.jpg',
        type: 'diagram',
      },
      {
        title: 'System Use Case Diagram',
        caption: 'Original Use Case Diagram from the Sign-Speak-AI-2.0 repository showing user and system interactions.',
        src: '/assets/sign-speak-use-case.jpg',
        type: 'diagram',
      },
    ],
    scenarioPrompt:
      'A clinic or campus helpdesk wants an accessible, camera-based tool that translates everyday sign-language phrases into instant text and spoken audio without expensive sensor gloves.',
    scenarioInsight:
      'Sign Speak AI 2.0 addresses this directly by pairing standard webcam input with MediaPipe 21-point hand landmark extraction, a Keras gesture classifier, and real-time text-to-speech output.',
  },
  {
    slug: 'academic-project-planning-agent',
    title: 'Academic Project Planning and Milestone Reasoning Agent',
    shortTitle: 'Academic Planning Agent',
    category: 'AI Agents',
    categories: ['AI Agents', 'Full-Stack'],
    tagline: 'Dependency-aware milestone reasoning using DAG scheduling, Topological Sorting, and Critical Path Method.',
    description:
      'An AI agent designed for academic project planning, task organization and milestone tracking.',
    overview:
      'Designed specifically for university students, thesis researchers, and academic evaluation committees, this intelligent planning system goes far beyond basic checklists. It models academic tasks as a Directed Acyclic Graph (DAG), computes Topological Ordering and Critical Path Method (CPM) boundaries, simulates downstream delay cascades, and maps deliverables directly to university review rubrics.',
    problemStatement:
      'Student and research teams frequently miss review deadlines because flat to-do lists hide task dependencies, zero-slack bottlenecks, and how a 3-day slip in data preprocessing cascades into final viva readiness.',
    proposedSolution:
      'A full-stack FastAPI + React 19 planning agent powered by NetworkX graph algorithms that builds dependency-aware milestones, detects circular dependencies, computes float/slack days, runs delay-shock simulations, and aligns tasks to grading rubrics.',
    keyFeatures: [
      'Academic project setup with rubric/guideline parsing (.pdf, .docx, .txt) and pre-loaded 30-day ML benchmark scenario',
      'Directed Acyclic Graph (DAG) dependency visualizer built with React Flow and circular-cycle validation',
      'Topological Sorting & Critical Path Method (CPM) engine calculating early/late start and slack/float days',
      'Downstream Delay Shock Testing (e.g., simulating a 3-day task delay to inspect viva deadline impact)',
      'Review Rubric Alignment mapping tasks to Problem Formulation, Literature Review, Architecture, Implementation, Evaluation, and Thesis/Viva weights',
      'Conversational AI planning assistant + interactive KPI dashboard + CSV/PDF schedule export',
    ],
    techStack: [
      'React 19',
      'TypeScript',
      'Vite',
      'React Flow (@xyflow/react)',
      'Recharts',
      'jsPDF',
      'Python',
      'FastAPI',
      'NetworkX',
      'Pydantic v2',
      'SQLAlchemy',
      'Pytest',
    ],
    architectureNodes: [
      {
        id: 'setup',
        label: 'React 19 + Vite UI',
        layer: 'input',
        detail: 'Captures project scope, complexity, team size, and uploaded university rubrics (.pdf/.docx/.txt).',
      },
      {
        id: 'api',
        label: 'FastAPI + Pydantic v2 API',
        layer: 'processing',
        detail: 'Validates project payloads and orchestrates milestone generation and delay simulations.',
      },
      {
        id: 'cpm',
        label: 'NetworkX DAG & CPM Engine',
        layer: 'model',
        detail: 'Runs topological sort, cycle detection, critical path highlighting, and slack calculation.',
      },
      {
        id: 'rubric',
        label: 'Rubric & Benchmark Evaluator',
        layer: 'storage',
        detail: 'Maps deliverables to weighted academic review criteria and historical benchmark cohorts.',
      },
      {
        id: 'dash',
        label: 'Interactive Graph, Chat & Export',
        layer: 'output',
        detail: 'Renders React Flow DAG, Recharts workload charts, conversational guidance, and CSV/PDF exports.',
      },
    ],
    architectureNote: 'Architecture verified from Academic-Project-Planning-Agent README, frontend/package.json, and backend/requirements.txt.',
    roleTitle: 'Creator & Full-Stack AI Engineer',
    ownershipType: 'Individual Project',
    contributions: [
      'Engineered the FastAPI reasoning backend using NetworkX for DAG topological sorting, cycle prevention, and CPM calculations.',
      'Built the React 19 + TypeScript frontend featuring React Flow dependency graphs, Recharts visualizations, and jsPDF export.',
      'Implemented delay-shock simulation logic and academic review rubric alignment modules.',
      'Added automated Pytest validation covering critical path math, cycle detection, and delay cascade reasoning.',
    ],
    githubUrl: 'https://github.com/Abinaya2006382/Academic-Project-Planning-Agent',
    repoStatusNote: 'Public GitHub repository verified — includes React 19 frontend, FastAPI + NetworkX backend, and Pytest suite.',
    verifiedAssets: [
      {
        title: 'Verified Backend Test Coverage (from Repo)',
        caption: 'Pytest validates API health, CPM critical path math, circular dependency detection, 3-day delay cascade simulation, and conversational reasoning.',
        type: 'spec',
      },
    ],
    scenarioPrompt:
      'A final-year engineering team keeps missing internal review milestones because they cannot tell which delayed tasks have buffer slack and which ones directly push back their final viva.',
    scenarioInsight:
      'The Academic Project Planning and Milestone Reasoning Agent solves this using NetworkX DAG scheduling and Critical Path Method (CPM) analysis, identifying zero-slack bottlenecks and simulating downstream delay cascades.',
  },
  {
    slug: 'oil-twin-ai',
    title: 'Oil-Twin AI',
    shortTitle: 'Oil-Twin AI',
    category: 'Industrial AI',
    categories: ['Industrial AI'],
    tagline: 'Collaborative AI-based industrial digital twin for oilfield monitoring, prediction, and optimization.',
    description:
      'AI-based industrial digital twin for oilfield monitoring, prediction and optimization.',
    overview:
      'Oil-Twin AI is a collaborative team project exploring how artificial intelligence and digital twin concepts can support industrial oilfield operations. Rather than reacting to equipment or production issues after they occur, the digital twin paradigm pairs operational monitoring with predictive modeling and optimization workflows.',
    problemStatement:
      'Industrial oilfield environments involve complex, continuous operations where delayed visibility into production behavior or equipment anomalies can lead to inefficiencies and unplanned downtime.',
    proposedSolution:
      'An AI-enabled digital twin concept designed by our project team to unify oilfield monitoring, predictive analytics, and operational optimization insights in a centralized engineering workflow.',
    keyFeatures: [
      'Industrial digital twin framing for oilfield monitoring workflows',
      'Predictive modeling direction for operational insights and anomaly awareness',
      'Optimization-oriented decision support for industrial performance',
      'Collaborative team architecture combining AI, data analysis, and domain workflows',
    ],
    techStack: ['Python', 'Machine Learning', 'Data Analysis', 'Digital Twin Concepts', 'Collaborative GitHub Workflow'],
    architectureNodes: [
      {
        id: 'field',
        label: 'Oilfield Operational Inputs',
        layer: 'input',
        detail: 'Operational parameters and telemetry streams represented in the digital twin context.',
      },
      {
        id: 'prep',
        label: 'Data Processing & Analysis',
        layer: 'processing',
        detail: 'Structuring and preparing domain parameters for predictive evaluation.',
      },
      {
        id: 'twin',
        label: 'AI Predictive & Twin Layer',
        layer: 'model',
        detail: 'Machine learning models supporting monitoring insights, forecasting, and optimization.',
      },
      {
        id: 'ops',
        label: 'Monitoring & Optimization View',
        layer: 'output',
        detail: 'Surfaces predictive indicators to support proactive operational decisions.',
      },
    ],
    architectureNote:
      'Conceptual system flow based on verified project scope. Repository Akil-Ai/Oil-Twin-Ai is a collaborative team repository (currently private/restricted on public GitHub API).',
    roleTitle: 'Team Contributor (Collaborative Project)',
    ownershipType: 'Collaborative Team Project',
    contributions: [
      'Contributed collaboratively within the team on AI/ML and data-oriented project design rather than acting as sole author.',
      'Worked alongside teammates hosted under the Akil-Ai/Oil-Twin-Ai team repository to align predictive modeling ideas with industrial monitoring goals.',
      'Explicitly distinguishes personal collaborative contribution from the broader team effort.',
    ],
    githubUrl: 'https://github.com/Akil-Ai/Oil-Twin-Ai',
    repoStatusNote: 'Collaborative team repository (Akil-Ai/Oil-Twin-Ai). Access may be private on GitHub; no unverified internal metrics or screenshots are fabricated here.',
    verifiedAssets: [],
    scenarioPrompt:
      'An industrial oilfield operations team needs better production monitoring and predictive insights to anticipate issues early and optimize performance.',
    scenarioInsight:
      'Oil-Twin AI (built collaboratively with our team) addresses this challenge by applying an AI-based industrial digital twin approach to oilfield monitoring, prediction, and optimization.',
  },
];

export const EXPERIENCES = [
  {
    id: 'cybernaut',
    role: 'AI/ML Intern',
    organization: 'Cybernaut',
    status: 'Internship Experience',
    summary:
      'Completed internship exposure focused on practical Artificial Intelligence and Machine Learning concepts and project-oriented technical activities.',
    highlights: [
      'Practical exposure to core AI and Machine Learning workflows.',
      'Participated in project-oriented technical tasks bridging theory and implementation.',
    ],
  },
  {
    id: 'codec',
    role: 'Artificial Intelligence Intern',
    organization: 'Codec Technologies Pvt. Ltd.',
    status: 'AICTE & ICAC Approved',
    summary:
      'Recognized Artificial Intelligence Intern credential approved under AICTE & ICAC guidelines, reinforcing applied AI engineering practices.',
    highlights: [
      'Completed structured AI internship certification (AICTE & ICAC Approved).',
      'Strengthened applied problem-solving within AI project contexts.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'cit-paper',
    title: '2nd Prize — Paper Presentation',
    eventOrVenue: 'Coimbatore Institute of Technology (CIT)',
    summary:
      'Secured Second Prize in technical Paper Presentation at Coimbatore Institute of Technology, demonstrating clear technical communication and research synthesis.',
    type: 'Competition',
  },
  {
    id: 'hackfusion-2026',
    title: 'HackFusion 2026 — Grand Finale Shortlist',
    eventOrVenue: 'HackFusion 2026',
    year: '2026',
    summary:
      'Collaborated with our team to conceptualize and build an innovative technical solution, earning selection into the HackFusion 2026 Grand Finale.',
    type: 'Hackathon',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-dl-nlp',
    title: 'Deep Learning for Natural Language Processing',
    issuer: 'NPTEL',
    focusAreas: ['Deep Learning', 'NLP', 'Sequence Models'],
    note: 'Verified credential listed on official resume. Original certificate document can be attached here when provided.',
  },
  {
    id: 'nptel-dbms',
    title: 'Database Management System',
    issuer: 'NPTEL',
    focusAreas: ['SQL', 'Relational Modeling', 'Normalization'],
    note: 'Verified credential listed on official resume. Original certificate document can be attached here when provided.',
  },
  {
    id: 'nptel-ds',
    title: 'Data Science for Engineers',
    issuer: 'NPTEL',
    focusAreas: ['Data Science', 'Statistics', 'Linear Algebra'],
    note: 'Verified credential listed on official resume. Original certificate document can be attached here when provided.',
  },
  {
    id: 'nasscom-iot',
    title: 'Introduction to IoT and Digital Transformation',
    issuer: 'NASSCOM FutureSkills Prime',
    badge: 'Silver Category',
    focusAreas: ['IoT', 'Digital Transformation', 'Connected Systems'],
    note: 'Silver Category achievement verified on official resume. Original certificate document can be attached here when provided.',
  },
  {
    id: 'salesforce-agentblazer',
    title: 'AgentBlazer Champion 2026',
    issuer: 'Salesforce Trailhead',
    badge: '2026 Champion',
    focusAreas: ['AI Agents', 'Salesforce Trailhead'],
    note: 'Verified credential listed on official resume. Original certificate document can be attached here when provided.',
  },
  {
    id: 'codec-ai-intern',
    title: 'Artificial Intelligence Intern',
    issuer: 'Codec Technologies Pvt. Ltd.',
    badge: 'AICTE & ICAC Approved',
    focusAreas: ['Artificial Intelligence', 'Applied ML'],
    note: 'AICTE & ICAC Approved credential verified on official resume. Original certificate document can be attached here when provided.',
  },
];

export const EDUCATION = [
  {
    id: 'vsb',
    degree: 'B.Tech Artificial Intelligence and Data Science',
    institution: 'V.S.B. Engineering College',
    period: '2024 – 2028',
    scoreLabel: 'CGPA',
    scoreValue: '8.60',
    highlights: [
      'Core focus on Artificial Intelligence, Machine Learning, Data Science, and Database Systems',
      'Active builder of full-stack AI applications and hackathon collaborator',
    ],
  },
  {
    id: 'kongu',
    degree: 'Higher Secondary & Secondary Schooling (HSC & SSLC)',
    institution: 'Kongu Higher Secondary School',
    period: '2021 – 2024',
    scoreLabel: 'Scores',
    scoreValue: 'SSLC: 88.6% | HSC: 86%',
    highlights: [
      'Strong academic performance across SSLC (88.6%) and HSC (86%)',
      'Built disciplined analytical and bilingual English & Tamil typing skills',
    ],
  },
];

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Computer Vision',
    question:
      'In Sign Speak AI 2.0, why extract 21 MediaPipe hand landmarks (63 coordinates) instead of feeding raw RGB webcam pixels directly into a small classifier?',
    options: [
      'Raw RGB pixels always require zero preprocessing and generalize better to new lighting',
      'Geometric landmark coordinates reduce dimensionality and make gesture classification far more invariant to background clutter and lighting changes',
      'MediaPipe landmarks automatically translate text into Tamil audio without any classifier',
      '63 coordinates represent 63 separate cameras',
    ],
    correctIndex: 1,
    explanation:
      'Representing a hand by 21 3D landmarks (63 features) strips away background noise, shirt colors, and lighting variations, letting a compact neural network train faster and generalize more reliably.',
  },
  {
    id: 'q2',
    topic: 'Algorithms & Scheduling',
    question:
      'In a project dependency DAG using the Critical Path Method (CPM), what does "zero slack (float = 0)" on a task mean?',
    options: [
      'The task can be skipped without affecting the deadline',
      'The task has no dependencies at all',
      'Any delay to that task directly delays the final project completion milestone',
      'The task takes 0 days to complete',
    ],
    correctIndex: 2,
    explanation:
      'Tasks on the critical path have zero slack: their earliest and latest start times match, so even a 1-day slip cascades directly into the final deadline—a core idea behind the Academic Project Planning Agent.',
  },
  {
    id: 'q3',
    topic: 'Databases',
    question:
      'Which SQL clause filters grouped aggregate results (such as gesture counts > 5) after a GROUP BY operation?',
    options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
    correctIndex: 1,
    explanation:
      'WHERE filters individual rows before grouping, whereas HAVING filters aggregated groups produced by GROUP BY.',
  },
  {
    id: 'q4',
    topic: 'Machine Learning',
    question:
      'You train a classification model that achieves 99% accuracy on training data but only 64% on unseen validation data. What is happening and what helps?',
    options: [
      'Underfitting — increase model complexity and remove regularization',
      'Overfitting — use regularization, dropout, cross-validation, or more diverse training samples',
      'Data leakage in the test set — decrease training epochs to 0',
      'The learning rate is negative',
    ],
    correctIndex: 1,
    explanation:
      'A large gap between high training accuracy and low validation accuracy indicates overfitting. Regularization, dropout, early stopping, and diverse validation data help restore generalization.',
  },
];

export const HOW_I_THINK_STEPS = [
  {
    step: '01',
    title: 'Frame the Real-World Bottleneck',
    subtitle: 'Start with the human constraint, not the hype',
    detail:
      'Before choosing an algorithm, I isolate who struggles and why. In Sign Speak AI 2.0, the barrier was not merely "gesture classification"—it was real-time accessibility without specialized gloves under everyday webcam conditions.',
    artifact: 'Deliverable: Clear problem statement, target user constraints, and failure modes.',
  },
  {
    step: '02',
    title: 'Choose High-Signal Representations',
    subtitle: 'Simplify the input space for reliability',
    detail:
      'Rather than overfitting a heavy image CNN to room backgrounds, converting video frames into 21 MediaPipe hand landmarks (63 coordinate values) keeps inference fast on CPU and resilient across lighting shifts.',
    artifact: 'Deliverable: Structured feature vector + SQLite schema or NetworkX DAG representation.',
  },
  {
    step: '03',
    title: 'Design Modular Pipelines & Guardrails',
    subtitle: 'Separate AI reasoning, API contracts, and UI',
    detail:
      'I split projects into clean layers: AI engine/graph logic in Python (Flask or FastAPI + Pydantic), persistent storage (SQLite/SQL), and an accessible frontend. For DAG scheduling, topological checks block circular cycles before CPM runs.',
    artifact: 'Deliverable: Typed API endpoints, cycle/edge-case validation, and unit checks.',
  },
  {
    step: '04',
    title: 'Validate End-to-End & Communicate Clearly',
    subtitle: 'Verify outputs and own scope honestly',
    detail:
      'A solution is only useful when users understand it—whether through spoken TTS output in Sign Speak AI, causal delay explanations in the Planning Agent, or transparently distinguishing individual vs. team contributions in Oil-Twin AI.',
    artifact: 'Deliverable: Testable demo flow, honest documentation, and human-friendly output.',
  },
];

export const ASK_SUGGESTIONS = [
  'Who is Abinaya?',
  'What are her strongest technical areas?',
  'Explain her Sign Speak AI project.',
  'What is Oil Twin AI?',
  'What internship experience does she have?',
  'What certifications has she completed?',
  'How can I contact her?',
];
