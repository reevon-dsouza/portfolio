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
  /** Small sticker next to the title, e.g. your role on that project. */
  badge?: string;
  stack?: string[];
  points: string[];
  /** Illustrative log shown beside the work; only facts from `points`. */
  log?: { title: string; lines: string[] };
  /** A real photograph shown above the log. Its file is wired up in index.astro; credit it in `credits`. */
  photo?: { alt: string; caption: string };
}

export interface Job {
  /** Used as the link target, e.g. #vyom-ni. Lowercase, no spaces. */
  id: string;
  org: string;
  role: string;
  period: string;
  location: string;
  groups: WorkGroup[];
}

export interface Project {
  id: string;
  name: string;
  summary: string;
  stack: string[];
  /** The stages of the pipeline, drawn as connected boxes. */
  pipeline: string[];
  points: string[];
  /** An example of what the project produces, drawn as a sheet under the pipeline. Sample content only. */
  output: { title: string; lines: string[]; footer: string };
  /** Optional: add a repo or live-demo URL and a button appears. */
  links?: Link[];
}

export interface Stat {
  value: string;
  /** Optional unit shown after the number, e.g. "ms" or "%". */
  unit?: string;
  label: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface School {
  name: string;
  degree: string;
  detail: string;
  period: string;
  location: string;
}

/** A keyword rule for the "route me" box: if the regex matches, jump to `target`. */
export interface Route {
  /** A JavaScript regular expression, written as a string (case-insensitive). */
  pattern: string;
  /** The id of the element to jump to (without the #). */
  target: string;
  /** What the box says it found. */
  label: string;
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
   * The downloadable resume (no phone number). Rebuild it and its preview image
   * from your LaTeX with:  npm run resume -- ../resume.tex
   */
  resume: { file: '/Reevon-Dsouza-Resume.pdf', updated: 'Nov 2026' },
  /**
   * The big hero headline. `highlight` is shown on a yellow block.
   * Keep the whole thing short: it should fit on two lines on a laptop.
   */
  headline: { before: 'I build agents that', highlight: 'route', after: '.' },
  /** The small facts in the bordered strip under the hero text. */
  heroFacts: [
    { value: '2026', label: 'CS (AI & ML) grad' },
    { value: '8.01', label: 'CGPA' },
  ],
  /** Big statement on the left of the About section. */
  aboutStatement: 'LLM apps, end to end: agents, retrieval and the APIs that serve them.',
  /** Used for the page <title> and search-engine description. */
  seoTitle: 'Reevon Dsouza · AI/ML Software Engineer',
  seoDescription:
    'Reevon Dsouza, AI/ML software engineer and 2026 CS (AI & ML) graduate. Builds LLM apps, multi-agent systems, RAG pipelines and REST APIs with Python, TypeScript, LangGraph and FastAPI.',
};

/** The contact prompt, the one-field mail form and the line about the terminal. */
export const contactPrompt = {
  lead: 'Got a problem worth solving?',
  ask: 'What are you working on?',
  placeholder: 'Tell me what you’re building',
  subject: 'From your site',
  terminalHint: 'Or open the terminal: press ` or tap >_ Terminal.',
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

/** Big numbers in the About section, all from real work at Vyom-ni. */
export const stats: Stat[] = [
  { value: '<1', unit: 'ms', label: 'Routing for common queries, down from ~1.2 s' },
  { value: '−26', unit: '%', label: 'Backend code after a multi-agent rebuild' },
  { value: '11K', unit: '+', label: 'Lines shipped on an SEO product in one month' },
  { value: '43', label: 'pytest cases guarding a client chatbot' },
];

/** The itinerary slip in the "Trace" section: one request through the Vyom-ni chatbot. */
export const requestTrace: { group: string; rows: { step: string; value: string }[] }[] = [
  { group: 'Entry', rows: [{ step: 'Guardrail nodes', value: 'before any agent' }] },
  {
    group: 'Routing',
    rows: [
      { step: 'Regex fast path', value: '< 1 ms' },
      { step: 'Gemini router (no match only)', value: '~1.2 s' },
    ],
  },
  { group: 'Agents', rows: [{ step: 'property · site-visit · support · HR', value: 'one per intent' }] },
  { group: 'Reply', rows: [{ step: 'FastAPI SSE stream', value: 'token by token' }] },
];

export const requestTraceResult: { label: string; value: string } = {
  label: 'Common queries routed',
  value: '< 1 ms, was about 1.2 s',
};

export const requestTraceIntro =
  'A regex sits in front of the LLM, so common questions never wait on a model call; only the odd ones do.';

export const experience: Job[] = [
  {
    id: 'vyom-ni',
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
        log: {
          title: 'Sample log · property-assistant · /chat',
          lines: [
            'POST /chat "can I book a site visit?"',
            'guardrail nodes: ok',
            'regex fast path: "site visit" < 1 ms',
            'router: site_visit_agent',
            'SSE: token by token',
            'tests: 43 pytest cases pass',
          ],
        },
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
        log: {
          title: 'Sample log · aeo-platform · cron',
          lines: [
            'cron: weekly index-coverage check',
            'source: Google Search Console API',
            'scorecard: AI Visibility',
            'claude agent: report saved',
            'mcp: 5 tools ready',
            'tests: 159 new tests passing',
          ],
        },
      },
    ],
  },
  {
    id: 'nitk',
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
        photo: {
          alt: 'A black HackRF One software-defined radio on a white surface, with three gold SMA antenna connectors.',
          caption: 'A HackRF One, the kind of SDR used in the research',
        },
        log: {
          title: 'Sample log · sdr-lab · bench',
          lines: [
            'hackrf: capture RF signal data',
            'preprocess: integrity verified',
            'run: multiple frequency bands',
            'log: conditions, results, anomalies',
            'modulation / demodulation vs benchmarks',
          ],
        },
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'research-agents',
    name: 'Multi-Agent Research System',
    summary: 'Four agents, one report. Give it a topic and it researches the web, writes it up and reviews its own draft.',
    stack: ['Python', 'LangChain', 'OpenAI API', 'Streamlit', 'Tavily'],
    pipeline: ['Search', 'Reader', 'Writer', 'Critic'],
    points: [
      'A four-stage pipeline built with LangChain, OpenAI and Tavily that automates web research, report writing and review.',
      'Wrapped in a Streamlit UI.',
    ],
    output: {
      title: 'report.md',
      lines: ['# Retrieval-augmented generation', '## What retrieval solves', '## Where it still fails'],
      footer: '4 agents · Search → Reader → Writer → Critic',
    },
  },
  {
    id: 'pdf-chatbot',
    name: 'Offline AI PDF Chatbot',
    summary: 'Chat with your PDFs without them ever leaving your machine.',
    stack: ['Python', 'RAG', 'ChromaDB', 'Ollama', 'Gemma 2B'],
    pipeline: ['Ingest', 'Chunk', 'Embed', 'Retrieve', 'Re-rank', 'Answer'],
    points: [
      'An end-to-end RAG pipeline: ingestion, chunking, embedding and ChromaDB vector retrieval.',
      'Cross-Encoder re-ranking to sharpen which context reaches the model.',
      'Runs fully offline on Gemma 2B via Ollama, so private documents stay local.',
    ],
    output: {
      title: 'chat',
      lines: [
        'you: what does clause 4 say?',
        'ChromaDB retrieval · cross-encoder re-ranked',
        'Clause 4 covers termination: either side may end it with written notice.',
      ],
      footer: 'Gemma 2B via Ollama · offline',
    },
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

/** The wide photograph between Education and Résumé. */
export const coastPhoto = {
  alt: 'The sun setting over a calm sea, with a small boat on the water beneath an orange sky.',
  caption: 'Mangalore coast',
};

export const sjecPhoto = {
  alt: 'The administrative block of St Joseph Engineering College: a low tiled-roof building with its name above the entrance, a statue of St Joseph on a lawn in front, and palms and trees around it.',
  caption: 'St Joseph Engineering College, Vamanjoor',
};

/** Who made each photograph on the page. Shown in the footer. */
export const credits: { title: string; by: string; licence: string; licenceHref?: string; note?: string; href: string }[] = [
  {
    title: 'Hackrf-one-img 0003',
    by: 'Alexander Neumann',
    licence: 'public domain',
    href: 'https://commons.wikimedia.org/wiki/File:Hackrf-one-img_0003.jpg',
  },
  {
    title: 'Mangalore Beach',
    by: 'Dattatreya N R',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/',
    note: 'cropped',
    href: 'https://commons.wikimedia.org/w/index.php?curid=49302422',
  },
  {
    title: 'ST. JOSEPH ENGINEERING COLLEGE MANGALURU',
    by: 'BHARATHESHA ALASANDEMAJALU',
    licence: 'CC BY-SA 4.0',
    licenceHref: 'https://creativecommons.org/licenses/by-sa/4.0/',
    href: 'https://commons.wikimedia.org/wiki/File:ST._JOSEPH_ENGINEERING_COLLEGE_MANGALURU.jpg',
  },
];

/**
 * The page's sections, in page order. The nav, the route box, the terminal and
 * the routing graph all read this list. `accent` is the section's colour.
 */
export const sections: { id: string; label: string; accent: 'yellow' | 'pink' | 'green' | 'blue' }[] = [
  { id: 'about', label: 'About', accent: 'yellow' },
  { id: 'trace', label: 'Trace', accent: 'pink' },
  { id: 'experience', label: 'Experience', accent: 'pink' },
  { id: 'projects', label: 'Projects', accent: 'blue' },
  { id: 'skills', label: 'Skills', accent: 'green' },
  { id: 'education', label: 'Education', accent: 'yellow' },
  { id: 'resume', label: 'Résumé', accent: 'pink' },
  { id: 'contact', label: 'Contact', accent: 'blue' },
];

/**
 * Keyword rules for the "route me" box in the hero. Checked top to bottom;
 * the first match wins. Like the chatbot I built: regex first, no LLM needed.
 */
export const routes: Route[] = [
  { pattern: 'rag|retriev|chroma|vector|ollama|gemma|pdf|offline|embed', target: 'pdf-chatbot', label: 'Projects → Offline AI PDF Chatbot' },
  { pattern: 'research|tavily|streamlit|critic|writer|openai', target: 'research-agents', label: 'Projects → Multi-Agent Research System' },
  { pattern: 'seo|aeo|mcp|claude|anthropic|cloudflare|worker|github app|product', target: 'vyom-ni', label: 'Experience → Vyom-ni (AEO/SEO platform)' },
  { pattern: 'agent|langgraph|langchain|router|routing|chatbot|fastapi|api|sse|stream|docker|pytest|test|gemini|mongo|backend|intern|job|work', target: 'vyom-ni', label: 'Experience → Vyom-ni' },
  { pattern: 'sdr|radio|\\brf\\b|hackrf|signal|nitk|frequen', target: 'nitk', label: 'Experience → NITK research' },
  { pattern: 'python|java|typescript|javascript|sql|skill|stack|tensorflow|numpy|pandas|scikit|opencv|react|azure|postgres|git', target: 'skills', label: 'Skills' },
  { pattern: 'college|degree|cgpa|gpa|educat|study|universit|aws|cert|school', target: 'education', label: 'Education' },
  { pattern: 'resume|résumé|\\bcv\\b|download|one.?pager', target: 'resume', label: 'Résumé' },
  { pattern: 'hire|email|mail|contact|reach|talk|linkedin|github', target: 'contact', label: 'Contact' },
  { pattern: 'about|who|bio', target: 'about', label: 'About' },
];
