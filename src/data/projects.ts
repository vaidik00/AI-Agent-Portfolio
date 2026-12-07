export interface ArchitectureNodeSpec {
  id: string;
  label: string;
  sublabel: string;
  kind: 'input' | 'deterministic' | 'retrieval' | 'llm' | 'governance' | 'output' | 'refusal';
  modulePath: string;
  description: string;
  failureHandling: string;
  position: { x: number; y: number };
}

export interface ArchitectureEdgeSpec {
  id: string;
  source: string;
  target: string;
  label?: string;
  animated?: boolean;
  variant?: 'default' | 'accent' | 'success' | 'error';
}

export interface ProjectTestCase {
  name: string;
  verifies: string;
  outcome: 'PASSED';
}

export interface EngineeringDecision {
  title: string;
  rationale: string;
  boundary: string;
}

export interface ProjectSpec {
  id: string;
  number: string;
  slug: string;
  repoDir: string;
  title: string;
  uiTitle: string;
  identifier: string;
  tagline: string;
  problemStatement: string;
  engineeringApproach: string;
  criticalBoundaryTitle: string;
  criticalBoundaryNote: string;
  capabilities: string[];
  stack: string[];
  datasetSummary: {
    name: string;
    recordsLabel: string;
    highlights: string[];
  };
  pipelineSummary: string[];
  nodes: ArchitectureNodeSpec[];
  edges: ArchitectureEdgeSpec[];
  decisions: EngineeringDecision[];
  testing: {
    file: string;
    passed: number;
    total: number;
    cases: ProjectTestCase[];
  };
  codeSnippet: {
    filePath: string;
    title: string;
    language: 'python';
    code: string;
  };
  githubUrl: string;
  liveUrl: string;
}

export const PROJECTS: ProjectSpec[] = [
  {
    id: 'workflow',
    number: '01',
    slug: 'workflow-automation',
    repoDir: '01-workflow-automation-agent',
    title: 'Workflow Automation Agent',
    uiTitle: 'Workflow Automation',
    identifier: '01 / DATA VALIDATION / AUTOMATION',
    tagline:
      'Deterministic spreadsheet auditing paired with Gemini structured JSON management reporting.',
    problemStatement:
      'Asking an LLM to audit raw spreadsheets directly causes silent arithmetic errors, missed duplicate rows, and inconsistent threshold enforcement across runs.',
    engineeringApproach:
      'All CSV/XLSX ingestion, schema validation, duplicate Employee ID detection, and attendance threshold checks run deterministically in Python and Pandas. Gemini only receives pre-computed exception metrics and a capped 25-row exception preview to synthesize a Pydantic-validated AttendanceStatusReport.',
    criticalBoundaryTitle: 'Deterministic Validation vs. Probabilistic Reporting',
    criticalBoundaryNote:
      'The LLM never performs arithmetic or validation. Prompt instructions explicitly forbid recalculation, and all counts come strictly from ProcessingResult.',
    capabilities: [
      'CSV / XLSX ingestion with schema column validation',
      'Duplicate Employee ID detection (keep=False flagging)',
      'Configurable attendance threshold slider (50%–95%, default 75%)',
      'Multi-category rule engine (missing ID, missing name, out-of-range, non-numeric)',
      'Pydantic AttendanceStatusReport structured JSON output',
      'Plotly exception distribution & compliance rate charts',
      'Multi-sheet Excel (.xlsx) and UTF-8 CSV exports',
    ],
    stack: [
      'Python 3.13',
      'Pandas',
      'OpenPyXL',
      'Pydantic',
      'Google Gemini',
      'Plotly',
      'Streamlit',
    ],
    datasetSummary: {
      name: 'sample_data/employee_attendance.csv',
      recordsLabel: '35 employee records (19 valid, 16 exceptions at 75% threshold)',
      highlights: [
        'Duplicate Employee ID: EMP002 appears twice (rows 2 & 22)',
        'Invalid / Incomplete: missing Employee ID (Kavita Menon) & missing Name (EMP013)',
        'Invalid Attendance: 105.0 (EMP014), -4.0 (EMP016), and non-numeric "abc" (EMP029)',
        'Low Attendance (< 75%): 9 records ranging from 55.0% to 74.9%',
      ],
    },
    pipelineSummary: [
      'CSV / XLSX',
      'Pandas Processor',
      'Deterministic Validation',
      'Exception Summary',
      'Gemini Structured Analysis',
      'Management Report',
    ],
    nodes: [
      {
        id: 'wf-upload',
        label: 'CSV / XLSX Ingestion',
        sublabel: 'load_spreadsheet()',
        kind: 'input',
        modulePath: '01-workflow-automation-agent/processor.py',
        description:
          'Reads .csv or .xlsx files up to MAX_UPLOAD_SIZE_MB (10 MB) and verifies all four REQUIRED_COLUMNS exist.',
        failureHandling:
          'Raises SpreadsheetError on unsupported extension, empty file, or missing headers.',
        position: { x: 0, y: 90 },
      },
      {
        id: 'wf-pandas',
        label: 'Deterministic Rule Engine',
        sublabel: 'process_attendance()',
        kind: 'deterministic',
        modulePath: '01-workflow-automation-agent/processor.py',
        description:
          'Evaluates duplicates (duplicated(keep=False)), missing ID/name, numeric parseability, 0–100 bounds, and < threshold checks.',
        failureHandling:
          'Non-numeric or out-of-bounds values are deterministically classified into Exceptions without crashing.',
        position: { x: 250, y: 90 },
      },
      {
        id: 'wf-metrics',
        label: 'Exception & Metrics Bundle',
        sublabel: 'ProcessingResult',
        kind: 'deterministic',
        modulePath: '01-workflow-automation-agent/processor.py',
        description:
          'Produces exact total_records, valid_records, invalid_records, exception_distribution, and filtered DataFrames.',
        failureHandling:
          'Zero-exception datasets bypass error tables and still export clean audit workbooks.',
        position: { x: 500, y: 20 },
      },
      {
        id: 'wf-gemini',
        label: 'Gemini Structured Analysis',
        sublabel: 'AttendanceStatusReport',
        kind: 'llm',
        modulePath: '01-workflow-automation-agent/ai_analyser.py',
        description:
          'Sends deterministic counts + top 25 exception rows to Gemini with response_schema=AttendanceStatusReport.',
        failureHandling:
          'Raises GeminiClientError on missing key or invalid JSON; deterministic audit & exports stay functional.',
        position: { x: 500, y: 175 },
      },
      {
        id: 'wf-export',
        label: 'Dashboard & Workbook Export',
        sublabel: '.xlsx (2 sheets) / .csv',
        kind: 'output',
        modulePath: '01-workflow-automation-agent/app.py',
        description:
          'Renders KPI cards, Plotly charts, paginated Exception Monitor, Copy Summary widget, and multi-sheet Excel download.',
        failureHandling: 'Downloads remain available even when GEMINI_API_KEY is absent.',
        position: { x: 770, y: 90 },
      },
    ],
    edges: [
      { id: 'wf-e1', source: 'wf-upload', target: 'wf-pandas', animated: true, variant: 'default' },
      {
        id: 'wf-e2',
        source: 'wf-pandas',
        target: 'wf-metrics',
        animated: true,
        variant: 'success',
      },
      {
        id: 'wf-e3',
        source: 'wf-pandas',
        target: 'wf-gemini',
        animated: true,
        variant: 'accent',
        label: 'Top 25 exceptions',
      },
      {
        id: 'wf-e4',
        source: 'wf-metrics',
        target: 'wf-export',
        animated: true,
        variant: 'success',
      },
      { id: 'wf-e5', source: 'wf-gemini', target: 'wf-export', animated: true, variant: 'accent' },
    ],
    decisions: [
      {
        title: 'Strict separation of math and language synthesis',
        rationale:
          'LLMs frequently miscount rows or misclassify boundary percentages like 74.9% vs 75.0%. Offloading all calculations to Pandas guarantees reproducible audit totals.',
        boundary:
          'process_attendance() computes all counts before generate_ai_status_report() is invoked.',
      },
      {
        title: 'Privacy-conscious bounded prompt payload',
        rationale:
          'Instead of streaming an entire HR workbook into a prompt, only 4 columns of at most 25 exception rows plus aggregate counts are transmitted.',
        boundary:
          'exceptions_df[["Employee ID", "Department", "Status", "Exception Details"]].head(25)',
      },
      {
        title: 'Graceful degradation without API credentials',
        rationale:
          'Spreadsheet validation, Plotly analytics, filtering, and Excel/CSV exports operate completely offline if GEMINI_API_KEY is unconfigured.',
        boundary: 'Config.has_valid_api_key() gates only the AI Insights Panel.',
      },
    ],
    testing: {
      file: '01-workflow-automation-agent/tests/test_processor.py',
      passed: 6,
      total: 6,
      cases: [
        {
          name: 'test_load_sample_dataset',
          verifies: 'Loads 35-record CSV and verifies valid + invalid == total',
          outcome: 'PASSED',
        },
        {
          name: 'test_deterministic_exception_rules',
          verifies: 'Checks duplicate IDs, missing fields, <0, >100, non-numeric, and <75%',
          outcome: 'PASSED',
        },
        {
          name: 'test_missing_columns_raises',
          verifies: 'Raises SpreadsheetError when required columns are absent',
          outcome: 'PASSED',
        },
        {
          name: 'test_empty_file_raises',
          verifies: 'Rejects empty byte streams cleanly',
          outcome: 'PASSED',
        },
        {
          name: 'test_unsupported_extension_raises',
          verifies: 'Rejects .txt and non-spreadsheet formats',
          outcome: 'PASSED',
        },
        {
          name: 'test_exports',
          verifies: 'Verifies UTF-8 CSV and multi-sheet openpyxl XLSX generation',
          outcome: 'PASSED',
        },
      ],
    },
    codeSnippet: {
      filePath: '01-workflow-automation-agent/ai_analyser.py',
      title: 'Pydantic contract & strict anti-recalculation prompt',
      language: 'python',
      code: `class AttendanceStatusReport(BaseModel):
    """Structured AI status report generated from deterministic exceptions."""

    overall_summary: str = Field(
        description="Concise executive summary of the attendance audit."
    )
    exception_descriptions: List[str] = Field(
        description="Clear descriptions of the key exception patterns found."
    )
    recommended_actions: List[str] = Field(
        description="Actionable next steps for HR or operations teams."
    )
    status_notes: str = Field(
        description="Human-readable status note suitable for sharing with management."
    )

def generate_ai_status_report(result: ProcessingResult) -> AttendanceStatusReport:
    client = GeminiClient()
    exceptions_preview = result.exceptions_df[
        ["Employee ID", "Department", "Status", "Exception Details"]
    ].head(25)
    prompt = f"""
    Analyze the following deterministic employee attendance audit results.
    Do NOT recalculate numbers; rely strictly on the provided counts.
    """
    return client.generate_structured(prompt=prompt, response_schema=AttendanceStatusReport)`,
    },
    githubUrl:
      'https://github.com/Vaidik00/AI-Agent-Internship-Portfolio/tree/main/01-workflow-automation-agent',
    liveUrl: 'https://ai-agent-internship-portfolio.streamlit.app/',
  },
  {
    id: 'reviews',
    number: '02',
    slug: 'review-intelligence',
    repoDir: '02-review-summariser',
    title: 'Review Summariser & HITL Responder',
    uiTitle: 'Review Intelligence',
    identifier: '02 / SENTIMENT / HUMAN GOVERNANCE',
    tagline:
      'Controlled-taxonomy review intelligence with a mandatory Human-in-the-Loop response approval gate.',
    problemStatement:
      'Unconstrained sentiment pipelines invent arbitrary topic labels across batches and risk auto-publishing hallucinated apologies, refunds, or policy promises directly to customers.',
    engineeringApproach:
      'Deterministic preprocessing strips empty reviews and deduplicates by Review ID and exact Review Text. Gemini classifies batches of 20 reviews into an 8-item controlled theme taxonomy, drafts non-promissory replies, and routes every reply through a mandatory Pending → Edit / Approve / Reject human gate before CSV export.',
    criticalBoundaryTitle: 'Mandatory Human-in-the-Loop (HITL) Governance',
    criticalBoundaryNote:
      'AI-generated customer responses are never automatically published. Every response remains Pending until explicitly Approved, Edited, or Rejected by a human operator.',
    capabilities: [
      'Deterministic empty-text removal & two-stage deduplication (ID + exact text)',
      'Batch sentiment classification (Positive, Negative, Neutral, Mixed) in chunks of 20',
      '8-category controlled theme taxonomy preventing label drift',
      'Structured ExecutiveSummary across strengths, complaints, expectations & actions',
      'Strict anti-fabrication response drafting (no invented refunds or upgrades)',
      'Interactive HITL queue: Draft, Edit inline, Approve, or Reject per review',
      'Combined CSV export with Approval Status and Response Draft columns',
    ],
    stack: ['Python 3.13', 'Pandas', 'Pydantic', 'Google Gemini', 'Plotly', 'Streamlit'],
    datasetSummary: {
      name: 'sample_data/hotel_reviews.csv',
      recordsLabel: '100 hospitality guest reviews (Ratings 1–5 with Review ID & Date)',
      highlights: [
        'Controlled ALLOWED_THEMES: Food Quality, Customer Service, Pricing, Cleanliness, Location, Staff Behaviour, Delivery Speed, Room Quality',
        'Includes positive, negative, mixed, and neutral stays across recurring operational themes',
        'Adjustable batch scope slider (10–100 reviews, default 30) for cost-controlled analysis',
      ],
    },
    pipelineSummary: [
      'Review CSV',
      'Preprocessing',
      'Sentiment & Theme Analysis',
      'Executive Insights',
      'AI Response Draft',
      'Human Edit / Approve / Reject',
      'Export',
    ],
    nodes: [
      {
        id: 'rv-ingest',
        label: 'CSV Ingestion & Cleaning',
        sublabel: 'load_reviews()',
        kind: 'input',
        modulePath: '02-review-summariser/review_processor.py',
        description:
          'Validates Review ID & Review Text columns, trims whitespace, drops empty reviews, and deduplicates by ID then exact text.',
        failureHandling:
          'Raises ReviewDataError if format is non-CSV, columns are missing, or zero valid reviews remain.',
        position: { x: 0, y: 95 },
      },
      {
        id: 'rv-batch',
        label: 'Batch Sentiment & Themes',
        sublabel: 'analyse_reviews_batch(20)',
        kind: 'llm',
        modulePath: '02-review-summariser/sentiment_analyser.py',
        description:
          'Processes 20 reviews per call against Literal sentiment values and the strict 8-theme ALLOWED_THEMES list.',
        failureHandling:
          'Pydantic BatchReviewAnalysis rejects malformed sentiment labels or invalid JSON.',
        position: { x: 250, y: 30 },
      },
      {
        id: 'rv-exec',
        label: 'Executive Summary Engine',
        sublabel: 'ExecutiveSummary',
        kind: 'llm',
        modulePath: '02-review-summariser/sentiment_analyser.py',
        description:
          'Synthesizes overall summary, positive/negative feedback, frequent complaints, expectations, and operational actions.',
        failureHandling: 'Grounded in classified review reasoning up to 50 analysed samples.',
        position: { x: 250, y: 165 },
      },
      {
        id: 'rv-draft',
        label: 'Response Drafter',
        sublabel: 'generate_review_response()',
        kind: 'llm',
        modulePath: '02-review-summariser/response_generator.py',
        description:
          'Generates 2–4 sentence DraftResponse tailored to sentiment while prohibiting fabricated facts or refund promises.',
        failureHandling: 'Draft starts in "Pending" status; never auto-sent.',
        position: { x: 520, y: 95 },
      },
      {
        id: 'rv-hitl',
        label: 'Human Approval Gate',
        sublabel: 'Edit / Approve / Reject',
        kind: 'governance',
        modulePath: '02-review-summariser/app.py',
        description:
          'Operator inspects original review alongside draft, edits text inline, and marks status Approved or Rejected.',
        failureHandling:
          'Unreviewed items remain explicitly marked "Pending" in session state and exports.',
        position: { x: 780, y: 95 },
      },
      {
        id: 'rv-export',
        label: 'Audited CSV Export',
        sublabel: 'review_analysis_hitl_report.csv',
        kind: 'output',
        modulePath: '02-review-summariser/app.py',
        description:
          'Exports merged sentiment, themes, drafted text, and human Approval Status for downstream CRM publishing.',
        failureHandling: 'Preserves full audit trail of unapproved vs approved responses.',
        position: { x: 1090, y: 95 },
      },
    ],
    edges: [
      { id: 'rv-e1', source: 'rv-ingest', target: 'rv-batch', animated: true, variant: 'default' },
      { id: 'rv-e2', source: 'rv-batch', target: 'rv-exec', animated: true, variant: 'accent' },
      { id: 'rv-e3', source: 'rv-batch', target: 'rv-draft', animated: true, variant: 'accent' },
      {
        id: 'rv-e4',
        source: 'rv-draft',
        target: 'rv-hitl',
        animated: true,
        variant: 'default',
        label: 'Pending',
      },
      {
        id: 'rv-e5',
        source: 'rv-hitl',
        target: 'rv-export',
        animated: true,
        variant: 'success',
        label: 'Human sign-off',
      },
    ],
    decisions: [
      {
        title: 'Controlled 8-theme taxonomy',
        rationale:
          'Allowing free-form topic extraction fragments "Food" vs "Breakfast" vs "Dining". Constraining output to ALLOWED_THEMES enables reliable frequency aggregation.',
        boundary: 'Prompt injects ALLOWED_THEMES explicitly and forbids inventing themes.',
      },
      {
        title: 'Two-stage deterministic deduplication',
        rationale:
          'Duplicate Review IDs and copy-pasted spam reviews skew theme counts and waste LLM tokens.',
        boundary:
          'load_reviews() drops duplicate Review IDs first, then duplicate Review Text before any Gemini call.',
      },
      {
        title: 'Non-autonomous response lifecycle',
        rationale:
          'Customer-facing replies carry reputational and legal risk if an LLM promises unapproved compensation.',
        boundary:
          'DraftResponse prompt forbids promises/refunds, and app.py requires explicit human state transitions.',
      },
    ],
    testing: {
      file: '02-review-summariser/tests/test_review_processor.py',
      passed: 4,
      total: 4,
      cases: [
        {
          name: 'test_load_sample_reviews',
          verifies: 'Loads all 100 rows of hotel_reviews.csv with 0 drops',
          outcome: 'PASSED',
        },
        {
          name: 'test_empty_and_duplicate_removal',
          verifies: 'Removes 1 whitespace-only row and 2 duplicate rows (ID + text)',
          outcome: 'PASSED',
        },
        {
          name: 'test_missing_columns_raises',
          verifies: 'Raises ReviewDataError when Review ID or Review Text is missing',
          outcome: 'PASSED',
        },
        {
          name: 'test_invalid_extension_raises',
          verifies: 'Rejects non-CSV files such as .xlsx with clear error message',
          outcome: 'PASSED',
        },
      ],
    },
    codeSnippet: {
      filePath: '02-review-summariser/response_generator.py',
      title: 'Non-promissory HITL response drafting contract',
      language: 'python',
      code: `class DraftResponse(BaseModel):
    """Structured response draft for a single customer review."""

    response_text: str = Field(
        description="Polite, professional response grounded strictly in the review."
    )

def generate_review_response(review_id: str, review_text: str, sentiment: str) -> str:
    client = GeminiClient()
    prompt = f"""
    You are a Guest Relations Manager drafting a response to a customer review.
    Review ID: {review_id} | Sentiment: {sentiment}
    Review Text: "{review_text}"
    - STRICT RULE: Do NOT invent facts, do NOT make unsupported promises
      (e.g., free upgrades/refunds), and do NOT claim an issue has already been resolved.
    - Keep the response concise (2-4 sentences).
    """
    result = client.generate_structured(prompt=prompt, response_schema=DraftResponse)
    return result.response_text.strip()`,
    },
    githubUrl:
      'https://github.com/Vaidik00/AI-Agent-Internship-Portfolio/tree/main/02-review-summariser',
    liveUrl: 'https://ai-agent-review-summariser.streamlit.app/',
  },
  {
    id: 'campus',
    number: '03',
    slug: 'campus-knowledge-assistant',
    repoDir: '03-campus-faq-agent',
    title: 'Campus FAQ Agent (RAG)',
    uiTitle: 'Campus Knowledge Assistant',
    identifier: '03 / RAG / GROUNDED GENERATION',
    tagline:
      'Document-grounded institutional RAG with cosine-distance gating and pre-generation refusal.',
    problemStatement:
      'Standard chatbots fall back on pre-trained parametric memory when retrieval returns weak matches, fabricating campus attendance rules, exam thresholds, or placement policies.',
    engineeringApproach:
      'PyMuPDF extracts text per page into overlapping 600-character chunks (100-char overlap) tagged with document name and page number, rejecting scanned PDFs (< 20 chars). ChromaDB queries top_k=4 chunks using cosine distance; if no chunk meets max_cosine_distance <= 0.55, the pipeline refuses immediately without invoking Gemini generation.',
    criticalBoundaryTitle: 'Pre-Generation Cosine Threshold Gate',
    criticalBoundaryNote:
      'If retrieval confidence fails (all hits have cosine distance > 0.55), Gemini generation is never called. The system short-circuits directly to "I don\'t know based on the available documents."',
    capabilities: [
      'PyMuPDF per-page text extraction with scanned/image PDF detection (< 20 chars)',
      'Metadata-preserving sliding-window chunking (600 chars, 100 overlap)',
      'Google gemini-embedding-001 dense vector generation',
      'ChromaDB vector store configured with hnsw:space = cosine',
      'Deterministic distance filter (max_cosine_distance = 0.55, top_k = 4)',
      'Immediate pre-LLM refusal when relevant_hits is empty',
      'Inline [Document Name, Page X] citations + collapsible source distance cards',
    ],
    stack: [
      'Python 3.13',
      'PyMuPDF',
      'ChromaDB',
      'Gemini Embeddings',
      'Google Gemini',
      'Streamlit',
    ],
    datasetSummary: {
      name: 'documents/campus_handbook.pdf',
      recordsLabel: '3-page institutional policy handbook (Attendance, Exams, Placements)',
      highlights: [
        'Page 1: 75% min attendance, 65%–74% medical condonation (5 working days), <65% detention',
        'Page 2: 30% mid-sem / 50% end-sem / 20% internal; 40% overall & 35% end-sem pass',
        'Page 3: 6.5 min CGPA, 0 active backlogs, max 2 offers, mandatory Pre-Placement Talks',
      ],
    },
    pipelineSummary: [
      'PDF',
      'PyMuPDF Extraction',
      'Chunking (600/100)',
      'Embeddings',
      'ChromaDB',
      'Cosine <= 0.55?',
      'Grounded Answer / Refusal',
    ],
    nodes: [
      {
        id: 'rag-pdf',
        label: 'PyMuPDF Extraction & Chunking',
        sublabel: 'extract_and_chunk_pdf()',
        kind: 'input',
        modulePath: '03-campus-faq-agent/document_processor.py',
        description:
          'Extracts page text via fitz and creates DocumentChunk records (chunk_size=600, overlap=100) with page_number metadata.',
        failureHandling:
          'Raises PDFExtractionError on 0-page, corrupt, or scanned/image-only PDFs (< 20 chars).',
        position: { x: 0, y: 100 },
      },
      {
        id: 'rag-embed',
        label: 'Gemini Embeddings',
        sublabel: 'gemini-embedding-001',
        kind: 'retrieval',
        modulePath: '03-campus-faq-agent/embeddings.py',
        description:
          'Embeds document chunks during indexing and user queries at ask time via google-genai embed_content.',
        failureHandling: 'Raises GeminiClientError immediately if API key is missing.',
        position: { x: 250, y: 100 },
      },
      {
        id: 'rag-chroma',
        label: 'ChromaDB Cosine Search',
        sublabel: 'CampusVectorStore.search(k=4)',
        kind: 'retrieval',
        modulePath: '03-campus-faq-agent/vector_store.py',
        description:
          'Queries hnsw:space="cosine" collection returning top_k=4 chunks with document_name, page_number, and distance.',
        failureHandling: 'Returns empty list cleanly if collection count == 0.',
        position: { x: 500, y: 100 },
      },
      {
        id: 'rag-gate',
        label: 'Threshold Gate',
        sublabel: 'distance <= 0.55',
        kind: 'deterministic',
        modulePath: '03-campus-faq-agent/rag_pipeline.py',
        description:
          'Filters hits deterministically by max_cosine_distance=0.55 (lower cosine distance = higher similarity).',
        failureHandling: 'Short-circuits before LLM invocation when relevant_hits is empty.',
        position: { x: 740, y: 100 },
      },
      {
        id: 'rag-refuse',
        label: 'Pre-LLM Refusal',
        sublabel: 'refused = True',
        kind: 'refusal',
        modulePath: '03-campus-faq-agent/rag_pipeline.py',
        description:
          'Returns "I don\'t know based on the available documents." immediately without spending a generation call.',
        failureHandling: 'Prevents parametric hallucination on out-of-scope questions.',
        position: { x: 1080, y: 0 },
      },
      {
        id: 'rag-answer',
        label: 'Grounded Answer + Citations',
        sublabel: 'temperature=0.1',
        kind: 'output',
        modulePath: '03-campus-faq-agent/prompts.py',
        description:
          'Calls Gemini at low temperature (0.1) with inline [Document Name, Page X] rules and displays source distance cards.',
        failureHandling: 'Prompt also instructs model to refuse if context still lacks evidence.',
        position: { x: 1080, y: 195 },
      },
    ],
    edges: [
      { id: 'rag-e1', source: 'rag-pdf', target: 'rag-embed', animated: true, variant: 'default' },
      {
        id: 'rag-e2',
        source: 'rag-embed',
        target: 'rag-chroma',
        animated: true,
        variant: 'accent',
      },
      {
        id: 'rag-e3',
        source: 'rag-chroma',
        target: 'rag-gate',
        animated: true,
        variant: 'default',
      },
      {
        id: 'rag-e4',
        source: 'rag-gate',
        target: 'rag-refuse',
        animated: true,
        variant: 'error',
        label: 'No hits <= 0.55',
      },
      {
        id: 'rag-e5',
        source: 'rag-gate',
        target: 'rag-answer',
        animated: true,
        variant: 'success',
        label: 'Hits found',
      },
    ],
    decisions: [
      {
        title: 'Fail-closed cosine threshold before generation',
        rationale:
          'Relying solely on prompt instructions to refuse is brittle. Filtering out hits with distance > 0.55 in Python stops ungrounded questions before Gemini is even called.',
        boundary: 'relevant_hits = [h for h in hits if h["distance"] <= max_cosine_distance]',
      },
      {
        title: 'Scanned PDF rejection over silent empty indexing',
        rationale:
          'Indexing an image-only PDF produces 0 chunks or garbage whitespace, leading users to believe a handbook is searchable when it is not.',
        boundary: 'total_chars < 20 triggers PDFExtractionError demanding OCR preprocessing.',
      },
      {
        title: 'Page-level metadata preservation',
        rationale:
          'Institutional answers are unverifiable without page provenance. Chunk IDs encode document_name::p{page}::c{part}.',
        boundary: 'Every vector record stores document_name and page_number in ChromaDB metadata.',
      },
    ],
    testing: {
      file: '03-campus-faq-agent/tests/test_rag_pipeline.py',
      passed: 3,
      total: 3,
      cases: [
        {
          name: 'test_extract_and_chunk_sample_pdf',
          verifies: 'Extracts campus_handbook.pdf across pages {1, 2, 3} preserving metadata',
          outcome: 'PASSED',
        },
        {
          name: 'test_corrupt_pdf_raises',
          verifies: 'Raises PDFExtractionError on invalid/corrupt byte payloads',
          outcome: 'PASSED',
        },
        {
          name: 'test_vector_store_add_search_delete',
          verifies: 'Upserts chunks, queries cosine top-1 hit, and deletes by document_name',
          outcome: 'PASSED',
        },
      ],
    },
    codeSnippet: {
      filePath: '03-campus-faq-agent/rag_pipeline.py',
      title: 'Cosine threshold gate & pre-generation refusal',
      language: 'python',
      code: `REFUSAL_MESSAGE = "I don't know based on the available documents."

def answer_question(
    question: str,
    store: CampusVectorStore,
    top_k: int = 4,
    max_cosine_distance: float = 0.55,
) -> RAGResponse:
    if not question or not question.strip():
        return RAGResponse(answer="Please enter a valid question.", sources=[], refused=True)

    q_emb = generate_embeddings([question.strip()])[0]
    hits = store.search(q_emb, top_k=top_k)

    # Filter by cosine distance threshold (lower = more similar)
    relevant_hits = [h for h in hits if h["distance"] <= max_cosine_distance]

    if not relevant_hits:
        return RAGResponse(answer=REFUSAL_MESSAGE, sources=[], refused=True)

    prompt = build_grounded_prompt(question.strip(), relevant_hits)
    answer = GeminiClient().generate_text(prompt, temperature=0.1)
    return RAGResponse(answer=answer, sources=relevant_hits, refused=REFUSAL_MESSAGE.lower() in answer.lower())`,
    },
    githubUrl:
      'https://github.com/Vaidik00/AI-Agent-Internship-Portfolio/tree/main/03-campus-faq-agent',
    liveUrl: 'https://ai-agent-campus-faq-agent.streamlit.app/',
  },
  {
    id: 'research',
    number: '04',
    slug: 'research-intelligence',
    repoDir: '04-research-brief-generator',
    title: 'Research Brief Generator',
    uiTitle: 'Research Intelligence',
    identifier: '04 / FACT VERIFICATION / RESEARCH',
    tagline:
      'Claim-to-source verification pipeline that strips unverified statistics before PDF brief synthesis.',
    problemStatement:
      'LLM-generated market research reports routinely blend real statistics with plausible-sounding fabricated numbers and broken URLs.',
    engineeringApproach:
      'Sources are collected via curated JSON or live HTTP fetch with access status logging. Gemini extracts candidate ClaimVerification items, then Python deterministically verifies both exact source URL presence and verbatim supporting_excerpt + figure substring matching. Only Verified claims are passed to the ResearchBrief synthesizer and ReportLab PDF compiler.',
    criticalBoundaryTitle: 'Deterministic Verbatim Excerpt & URL Verification',
    criticalBoundaryNote:
      'A statistic never enters the final brief simply because an LLM extracted it. Only claims whose exact URL, figure, and verbatim excerpt match the collected source text receive "Verified" status.',
    capabilities: [
      'Structured research parameter workspace (Topic, Industry, Scope, Focus)',
      'Curated JSON loader + live HTTP URL text extractor with access_status tracking',
      'Structured ClaimVerification extraction with verbatim excerpt requirement',
      'Deterministic URL + case-insensitive verbatim excerpt & figure matching',
      '4-state status taxonomy (Verified, Pending Verification, Unsupported, Conflicting Sources)',
      'Exclusion of unverified claims from ResearchBrief synthesis input',
      'One-page LETTER PDF compilation with ReportLab Platypus',
    ],
    stack: ['Python 3.13', 'Pydantic', 'Requests', 'Google Gemini', 'ReportLab', 'Streamlit'],
    datasetSummary: {
      name: 'sample_data/ev_india_sources.json',
      recordsLabel: '3 curated EV India market sources (NITI Aayog, SMEV, IESA)',
      highlights: [
        'NITI Aayog Brief: 1.67M EV units FY2024, 42% YoY growth, INR 10,900 crore PM E-DRIVE',
        'SMEV Report: Tata Motors 68%, MG Motor India 14%, Mahindra 8% passenger EV share',
        'IESA Survey: 18% Li-ion battery price decline, 72% running cost driver, 50 GWh ACC PLI target',
      ],
    },
    pipelineSummary: [
      'Research Topic',
      'Source Collection',
      'Claim Extraction',
      'URL & Excerpt Verification',
      'Verified Claims',
      'Research Brief',
      'PDF Export',
    ],
    nodes: [
      {
        id: 'rs-sources',
        label: 'Source Collector',
        sublabel: 'load_sample_sources / fetch_url',
        kind: 'input',
        modulePath: '04-research-brief-generator/source_collector.py',
        description:
          'Loads curated JSON sources or fetches public URLs (10s timeout), strips scripts/styles/HTML, and logs HTTP status.',
        failureHandling:
          'Failed URLs are recorded with empty extracted_text and excluded from verification map.',
        position: { x: 0, y: 95 },
      },
      {
        id: 'rs-extract',
        label: 'Claim Extraction',
        sublabel: 'ExtractedClaims',
        kind: 'llm',
        modulePath: '04-research-brief-generator/research_engine.py',
        description:
          'Prompts Gemini to extract figure, description, source_url, source_title, and verbatim supporting_excerpt.',
        failureHandling: 'Returns [] immediately if zero usable sources have extracted_text.',
        position: { x: 250, y: 95 },
      },
      {
        id: 'rs-verify',
        label: 'Deterministic Fact Checker',
        sublabel: 'verify_claims_against_sources()',
        kind: 'deterministic',
        modulePath: '04-research-brief-generator/fact_checker.py',
        description:
          'Checks URL in source_map, verbatim excerpt in extracted_text, and figure match. Assigns Verified, Pending Verification, or Unsupported.',
        failureHandling:
          'Fake URLs or mismatched figures are flagged Unsupported and withheld from synthesis.',
        position: { x: 520, y: 95 },
      },
      {
        id: 'rs-filter',
        label: 'Verified-Only Filter',
        sublabel: 'status == "Verified"',
        kind: 'refusal',
        modulePath: '04-research-brief-generator/research_engine.py',
        description:
          'Filters out Pending Verification and Unsupported claims so unverified numbers cannot enter the brief.',
        failureHandling:
          'Passes "No verified statistics available." if zero claims pass verification.',
        position: { x: 770, y: 20 },
      },
      {
        id: 'rs-brief',
        label: 'Brief Synthesizer',
        sublabel: 'ResearchBrief (7 sections)',
        kind: 'llm',
        modulePath: '04-research-brief-generator/research_engine.py',
        description:
          'Synthesizes 7 concise sections + references strictly from verified statistics and accessible sources.',
        failureHandling: 'Enforces 2–4 sentence section conciseness for single-page PDF layout.',
        position: { x: 770, y: 175 },
      },
      {
        id: 'rs-pdf',
        label: 'ReportLab PDF Export',
        sublabel: 'generate_pdf_bytes()',
        kind: 'output',
        modulePath: '04-research-brief-generator/report_generator.py',
        description:
          'Renders formatted LETTER-size one-page PDF brief with styled section headings and reference bullets.',
        failureHandling: 'Outputs in-memory BytesIO PDF buffer verified to start with %PDF header.',
        position: { x: 1020, y: 95 },
      },
    ],
    edges: [
      {
        id: 'rs-e1',
        source: 'rs-sources',
        target: 'rs-extract',
        animated: true,
        variant: 'default',
      },
      { id: 'rs-e2', source: 'rs-extract', target: 'rs-verify', animated: true, variant: 'accent' },
      {
        id: 'rs-e3',
        source: 'rs-verify',
        target: 'rs-filter',
        animated: true,
        variant: 'success',
        label: 'Verified only',
      },
      { id: 'rs-e4', source: 'rs-filter', target: 'rs-brief', animated: true, variant: 'accent' },
      { id: 'rs-e5', source: 'rs-brief', target: 'rs-pdf', animated: true, variant: 'success' },
    ],
    decisions: [
      {
        title: 'Verbatim substring verification in Python',
        rationale:
          'Asking an LLM to "fact-check itself" is circular. Verifying that both the figure and verbatim excerpt exist inside the raw fetched text provides an objective check.',
        boundary:
          'if excerpt and excerpt.lower() in text_lower and claim.figure.lower() in text_lower -> "Verified"',
      },
      {
        title: 'Strict Verified-only gate before brief synthesis',
        rationale:
          'Pending Verification (figure present without matching excerpt) and Unsupported claims are displayed in the UI audit table for transparency, but excluded from the final brief.',
        boundary: 'verified_only = [c for c in verified_claims if c.status == "Verified"]',
      },
      {
        title: 'Status taxonomy readiness',
        rationale:
          'VerificationStatus includes "Conflicting Sources" alongside UI badge rendering, while the automated matcher currently outputs Verified, Pending Verification, and Unsupported.',
        boundary:
          'Explicitly documented to preserve factual accuracy between schema design and runtime rules.',
      },
    ],
    testing: {
      file: '04-research-brief-generator/tests/test_research_brief.py',
      passed: 3,
      total: 3,
      cases: [
        {
          name: 'test_load_sample_sources',
          verifies: 'Loads 3 curated EV India JSON sources with non-empty text',
          outcome: 'PASSED',
        },
        {
          name: 'test_fact_verification_rules',
          verifies: 'Marks 42% NITI Aayog claim Verified and fake 99% claim Unsupported',
          outcome: 'PASSED',
        },
        {
          name: 'test_pdf_generation',
          verifies: 'Compiles ResearchBrief into valid %PDF bytes (> 500 bytes)',
          outcome: 'PASSED',
        },
      ],
    },
    codeSnippet: {
      filePath: '04-research-brief-generator/fact_checker.py',
      title: 'Deterministic claim-to-source verification',
      language: 'python',
      code: `def verify_claims_against_sources(
    claims: List[ClaimVerification],
    sources: List[SourceRecord],
) -> List[ClaimVerification]:
    """Verify each claim's URL and verbatim excerpt against collected sources."""
    source_map = {s.url.strip(): s for s in sources if s.extracted_text}
    verified_list: List[ClaimVerification] = []

    for claim in claims:
        src = source_map.get(claim.source_url.strip())
        if not src:
            claim.status = "Unsupported"
            verified_list.append(claim)
            continue

        excerpt = claim.supporting_excerpt.strip()
        text_lower = src.extracted_text.lower()
        if excerpt and excerpt.lower() in text_lower and claim.figure.lower() in text_lower:
            claim.status = "Verified"
        elif claim.figure.lower() in text_lower:
            claim.status = "Pending Verification"
        else:
            claim.status = "Unsupported"
        verified_list.append(claim)
    return verified_list`,
    },
    githubUrl:
      'https://github.com/Vaidik00/AI-Agent-Internship-Portfolio/tree/main/04-research-brief-generator',
    liveUrl: 'https://ai-agent-research-brief-generator.streamlit.app/',
  },
];
