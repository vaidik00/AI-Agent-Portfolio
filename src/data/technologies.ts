export interface TechItem {
  name: string;
  role: string;
  detail: string;
  versionSpec?: string;
}

export interface TechGroup {
  id: string;
  label: string;
  description: string;
  items: TechItem[];
}

export const TECH_GROUPS: TechGroup[] = [
  {
    id: 'ai-llm',
    label: 'AI & LLM',
    description:
      'Schema-constrained generation and dense vector embeddings via the official GenAI SDK.',
    items: [
      {
        name: 'Google Gemini',
        role: 'Reasoning & Embeddings',
        detail:
          'Configured for gemini-3.5-flash-lite generation and gemini-embedding-001 indexing.',
      },
      {
        name: 'google-genai',
        role: 'Official Python SDK',
        versionSpec: '>= 1.0.0',
        detail:
          'Encapsulated inside shared/gemini_client.py with structured JSON schema enforcement.',
      },
      {
        name: 'Pydantic',
        role: 'Output Contracts',
        versionSpec: '>= 2.7.0',
        detail:
          'Enforces typed response models (AttendanceStatusReport, ReviewAnalysis, ResearchBrief).',
      },
    ],
  },
  {
    id: 'data-retrieval',
    label: 'Data & Retrieval',
    description: 'Deterministic data manipulation, document parsing, and cosine vector retrieval.',
    items: [
      {
        name: 'Pandas',
        role: 'Deterministic Dataframes',
        versionSpec: '>= 2.2.0',
        detail:
          'Powers CSV/XLSX ingestion, duplicate detection, rule evaluation, and openpyxl Excel exports.',
      },
      {
        name: 'ChromaDB',
        role: 'Vector Store',
        versionSpec: '>= 0.5.0',
        detail:
          'Stores chunk embeddings with hnsw:space set to cosine for distance-threshold retrieval.',
      },
      {
        name: 'PyMuPDF',
        role: 'PDF Extraction',
        versionSpec: '>= 1.24.0',
        detail:
          'Extracts per-page text via fitz, flags scanned PDFs (< 20 chars), and preserves page metadata.',
      },
    ],
  },
  {
    id: 'viz-ui',
    label: 'Visualization & Interface',
    description:
      'Interactive analytics, unified dark SaaS components, and print-ready PDF synthesis.',
    items: [
      {
        name: 'Plotly',
        role: 'Interactive Charts',
        versionSpec: '>= 5.22.0',
        detail:
          'Renders dark-themed exception distribution bars and sentiment donut charts in Streamlit.',
      },
      {
        name: 'Streamlit',
        role: 'Application Runtime',
        versionSpec: '>= 1.38.0',
        detail:
          'Powers all four interactive applications styled by a shared CSS & Lucide SVG design system.',
      },
      {
        name: 'ReportLab',
        role: 'PDF Generation',
        versionSpec: '>= 4.2.0',
        detail: 'Compiles verified research briefs into formatted one-page LETTER PDF documents.',
      },
    ],
  },
  {
    id: 'quality-runtime',
    label: 'Quality & Runtime',
    description: 'Deterministic unit test coverage and validated Python execution environment.',
    items: [
      {
        name: 'Pytest',
        role: 'Automated Test Suite',
        versionSpec: '9.2.0 (req >= 8.2.0)',
        detail: 'Runs 16 deterministic unit tests across all four project modules with 0 failures.',
      },
      {
        name: 'Python 3.13.9',
        role: 'Verified Runtime',
        detail:
          'Executed and tested in Python 3.13.9 virtual environment; compatible with Python 3.12+.',
      },
      {
        name: 'python-dotenv & requests',
        role: 'Config & HTTP Fetch',
        detail:
          'Centralized .env configuration loading and URL content extraction with access status tracking.',
      },
    ],
  },
];
