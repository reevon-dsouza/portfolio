/**
 * ALL the content on the site lives in this one file.
 * Edit text here, save, and every page updates. You never need to touch the
 * components to change what the site says.
 *
 * Privacy: do NOT add your phone number, home address or date of birth here.
 * Everything in this file is published on the internet.
 */

// ---------- Types (they make the editor warn you if you mistype a field) ----------

export interface Link {
  label: string;
  href: string;
}

/** One block of work inside a job, e.g. a project you did at that company. */
export interface WorkGroup {
  title?: string;
  /** Small tag next to the title, e.g. your role on that project. */
  badge?: string;
  stack?: string[];
  points: string[];
}

export interface Job {
  org: string;
  role: string;
  period: string;
  location: string;
  groups: WorkGroup[];
}

export interface Project {
  name: string;
  summary: string;
  stack: string[];
  /** The stages of the pipeline, shown in order with arrows between them. */
  pipeline: string[];
  points: string[];
  /** Optional: add a repo or live-demo URL and a link appears on the card. */
  links?: Link[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface School {
  name: string;
  /** Optional: a square logo in public/, e.g. '/sjec-logo.webp'. Without one, the first letter is shown. */
  logo?: string;
  degree: string;
  detail: string;
  period: string;
  location: string;
}

// ---------- Content ----------

export const person = {
  name: 'Reevon Emmanuel Dsouza',
  firstName: 'Reevon',
  middleName: 'Emmanuel',
  lastName: 'Dsouza',
  role: 'AI/ML Software Engineer',
  pitch: 'I build LLM apps that route, retrieve and stream: multi-agent systems, RAG pipelines and the APIs behind them.',
  location: 'India',
  email: 'reevon2004@gmail.com',
  /**
   * The downloadable resume (no phone number). Rebuild it from your LaTeX with:
   * npm run resume -- ../latest/reevon_dsouza.tex
   */
  resume: '/Reevon-Dsouza-Resume.pdf',
  /** Used for the page <title> and search-engine description. */
  seoTitle: 'Reevon Dsouza · AI/ML Software Engineer',
  seoDescription:
    'Reevon Dsouza, AI/ML software engineer and 2026 CS (AI & ML) graduate. Builds LLM apps, multi-agent systems, RAG pipelines and REST APIs with Python, TypeScript, LangGraph and FastAPI.',
};

/** The line above the email link in the Contact section. */
export const contactLead = 'Got a problem worth solving? Tell me what you’re working on.';

/** The pixel cat at the end of the page: the counter's label and the hint beside it. */
export const pixelArt = {
  pets: 'Pets',
  hint: 'Hover or tap the cat to pet it.',
};

export const socials: Link[] = [
  { label: 'GitHub', href: 'https://github.com/reevon-dsouza' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/reevon-dsouza-6993b4200/' },
];

export const about: string[] = [
  'Computer Science (AI & ML) graduate, class of 2026. I build LLM applications end to end: multi-agent systems, retrieval-augmented generation (RAG) pipelines and the REST APIs that serve them.',
  'Mostly Python and TypeScript, with LangGraph, LangChain, FastAPI, the Claude API, Model Context Protocol (MCP) and Docker.',
  'Right now I’m a Software Engineering Intern at Vyom-ni. Before that, I was a research intern at NITK Surathkal.',
];

export const experience: Job[] = [
  {
    org: 'Vyom-ni',
    role: 'Software Engineering Intern',
    period: 'Sep 2026 – Present',
    location: 'Remote',
    groups: [
      {
        title: 'AI property assistant',
        stack: ['Python', 'FastAPI', 'LangGraph', 'Gemini API', 'MongoDB'],
        points: [
          'Rebuilt a client’s chatbot backend as a LangGraph multi-agent system: property, site-visit, support and HR queries each go to a dedicated agent behind guardrail nodes.',
          'Put a regex fast path in front of the Gemini router, so common queries route in under 1 ms instead of about 1.2 s. The LLM only handles what the regex can’t.',
          'Folded the agents into modular graph nodes and cut the backend by 26% (8.9K → 6.6K lines).',
          'Shipped FastAPI REST and Server-Sent Events endpoints with token-level streaming for chat, appointment booking, ticketing and lead capture.',
          'Cut hallucinations with stricter grounding and heuristic fallbacks, backed by 43 pytest cases, and Dockerized the service.',
        ],
      },
      {
        title: 'AEO/SEO analytics platform',
        badge: 'Product Owner',
        stack: ['TypeScript', 'Cloudflare Workers', 'Claude API', 'MCP'],
        points: [
          'Turned an open-source SEO tool into a client-branded product in one month: 11K+ new lines, all 159 new tests passing.',
          'Added Index Coverage tracking on the Google Search Console API with weekly scheduled checks, plus an AI Visibility scorecard.',
          'Built an in-app Claude agent that writes and saves reports.',
          'Built a GitHub App integration with 5 MCP tools, so the agent and MCP clients can read and search a project’s website code.',
          'Migrated the product’s LLM calls to the Anthropic SDK.',
        ],
      },
    ],
  },
  {
    org: 'National Institute of Technology Karnataka (NITK)',
    role: 'Research Intern',
    period: 'Jan 2026 – Apr 2026',
    location: 'Surathkal, Karnataka',
    groups: [
      {
        title: 'Software-defined radio research',
        stack: ['HackRF', 'SDR', 'RF signal data'],
        points: [
          'Preprocessed RF signal data from HackRF-based software-defined radios and verified its integrity.',
          'Ran experiments across multiple frequency bands, logging conditions, results and anomalies.',
          'Validated modulation and demodulation output against benchmarks with systematic defect tracking.',
        ],
      },
    ],
  },
];

export const projects: Project[] = [
  {
    name: 'Multi-Agent Research System',
    summary: 'Four agents, one report. Give it a topic and it researches the web, writes it up and reviews its own draft.',
    stack: ['Python', 'LangChain', 'OpenAI API', 'Streamlit', 'Tavily'],
    pipeline: ['Search', 'Reader', 'Writer', 'Critic'],
    points: [
      'A four-stage pipeline built with LangChain, OpenAI and Tavily that automates web research, report writing and review.',
      'Wrapped in a Streamlit UI.',
    ],
  },
  {
    name: 'Offline AI PDF Chatbot',
    summary: 'Chat with your PDFs without them ever leaving your machine.',
    stack: ['Python', 'RAG', 'ChromaDB', 'Ollama', 'Gemma 2B'],
    pipeline: ['Ingest', 'Chunk', 'Embed', 'Retrieve', 'Re-rank', 'Answer'],
    points: [
      'An end-to-end RAG pipeline: ingestion, chunking, embedding and ChromaDB vector retrieval.',
      'Cross-Encoder re-ranking to sharpen which context reaches the model.',
      'Runs fully offline on Gemma 2B via Ollama, so private documents stay local.',
    ],
  },
];

export const skills: SkillGroup[] = [
  { name: 'Languages', items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'SQL'] },
  {
    name: 'Generative AI & LLMs',
    items: ['RAG', 'AI Agents', 'Multi-Agent Systems', 'LangGraph', 'LangChain', 'MCP', 'Claude API', 'OpenAI API', 'Gemini API', 'Ollama'],
  },
  { name: 'ML & Data Science', items: ['NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'OpenCV'] },
  { name: 'Backend & Web', items: ['FastAPI', 'REST APIs', 'React', 'Cloudflare Workers', 'Streamlit'] },
  { name: 'Databases', items: ['PostgreSQL', 'SQLite', 'MongoDB', 'ChromaDB'] },
  { name: 'Cloud & Tools', items: ['Azure', 'Azure AI Foundry', 'Docker', 'Git', 'GitHub'] },
];

export const education: School[] = [
  {
    name: 'St. Joseph Engineering College',
    logo: '/sjec-logo.webp',
    degree: 'B.E. in Computer Science (AI & ML)',
    detail: 'CGPA 8.01 / 10',
    period: '2022 – 2026',
    location: 'Mangalore, Karnataka',
  },
  {
    name: 'St. Mary’s Pre-University College',
    degree: 'Pre-University Education',
    detail: '80%',
    period: '2020 – 2022',
    location: 'Udupi, Karnataka',
  },
];

export const certifications: string[] = ['AWS Educate: Introduction to Cloud 101'];
