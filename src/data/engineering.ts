export interface PhilosophyPrinciple {
  number: string;
  title: string;
  summary: string;
  mechanismLabel: string;
  mechanismDetail: string;
  deterministicTask: string;
  probabilisticTask: string;
  badgeText: string;
}

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    number: '01',
    title: 'Deterministic First',
    summary:
      'Use conventional Python logic for arithmetic, validation, schema checks, and rules. Never delegate deterministic truth to next-token prediction.',
    mechanismLabel: 'Pandas + Python Rule Engine',
    mechanismDetail:
      'Exact duplicate detection, 0–100 bounds checking, and threshold comparisons execute before any API call.',
    deterministicTask: 'Row counts, duplicates, missing columns, <75% threshold flags',
    probabilisticTask: 'Executive narrative & remediation recommendations',
    badgeText: '01-workflow-automation-agent/processor.py',
  },
  {
    number: '02',
    title: 'Structured Intelligence',
    summary:
      'Constrain model responses using Pydantic schemas and validated structured outputs so downstream code consumes typed objects rather than fragile prose.',
    mechanismLabel: 'response_mime_type="application/json" + BaseModel',
    mechanismDetail:
      'shared/gemini_client.py validates every JSON payload with response_schema.model_validate().',
    deterministicTask: 'JSON parsing & Pydantic schema validation',
    probabilisticTask: 'Typed field population within Literal enums',
    badgeText: 'shared/gemini_client.py',
  },
  {
    number: '03',
    title: 'Grounded Generation',
    summary:
      'Retrieve relevant evidence before generating answers. Refuse unsupported questions before invoking the generation model.',
    mechanismLabel: 'ChromaDB Cosine Distance <= 0.55',
    mechanismDetail:
      'If zero chunks pass the cosine similarity threshold, the pipeline returns the refusal message directly.',
    deterministicTask: 'Top-k retrieval, distance filtering, short-circuit refusal',
    probabilisticTask: 'Low-temperature (0.1) cited synthesis over verified chunks',
    badgeText: '03-campus-faq-agent/rag_pipeline.py',
  },
  {
    number: '04',
    title: 'Human Governance',
    summary:
      'AI drafts and recommends. Humans retain control over consequential responses through explicit review states.',
    mechanismLabel: 'Mandatory Pending -> Approved / Rejected Gate',
    mechanismDetail:
      'Drafted customer responses prohibit refund/upgrade promises and cannot be exported as Approved without operator sign-off.',
    deterministicTask: 'State persistence (Pending / Edited / Approved / Rejected)',
    probabilisticTask: 'Sentiment-aware draft generation in 2–4 polite sentences',
    badgeText: '02-review-summariser/app.py',
  },
  {
    number: '05',
    title: 'Verifiable Research',
    summary:
      'Extract claims, match them against source material, and exclude unsupported facts before report synthesis.',
    mechanismLabel: 'Verbatim Excerpt + URL Substring Check',
    mechanismDetail:
      'Only ClaimVerification records matched against fetched source text enter ResearchBrief synthesis.',
    deterministicTask: 'URL lookup, verbatim excerpt matching, status assignment',
    probabilisticTask: 'Claim extraction & 7-section one-page brief drafting',
    badgeText: '04-research-brief-generator/fact_checker.py',
  },
];

export interface DeepDiveTopic {
  id: string;
  letter: string;
  title: string;
  subtitle: string;
  explanation: string;
  bullets: string[];
  filePath: string;
  code: string;
  contrast?: {
    leftTitle: string;
    leftItems: string[];
    rightTitle: string;
    rightItems: string[];
  };
}

export const ENGINEERING_DEEP_DIVE: DeepDiveTopic[] = [
  {
    id: 'det-vs-prob',
    letter: 'A',
    title: 'Deterministic vs Probabilistic Processing',
    subtitle: 'Drawing a strict architectural boundary between code and model inference',
    explanation:
      'Every application divides responsibilities into deterministic Python modules and bounded Gemini calls. Numbers, duplicates, file integrity, distance thresholds, and verbatim evidence checks are never entrusted to the LLM.',
    bullets: [
      'Python handles arithmetic, schema validation, deduplication, threshold checks, file integrity, and evidence matching.',
      'Gemini handles natural language synthesis, batch sentiment interpretation, structured recommendations, and research brief prose.',
      'Even when GEMINI_API_KEY is missing, deterministic validation, preprocessing, and exports remain operational.',
    ],
    contrast: {
      leftTitle: 'Python (Deterministic)',
      leftItems: [
        'Attendance counts & compliance percentages',
        'Employee ID & Review Text deduplication',
        'Cosine distance <= 0.55 threshold check',
        'Verbatim excerpt & URL substring matching',
        'Excel / CSV / PDF file integrity & exports',
      ],
      rightTitle: 'Gemini (Probabilistic)',
      rightItems: [
        'Attendance executive summary & HR next steps',
        'Sentiment classification & controlled theme tags',
        'Cited RAG answer at temperature=0.1',
        'Polite guest response drafting',
        'One-page market brief synthesis from verified stats',
      ],
    },
    filePath: '01-workflow-automation-agent/processor.py',
    code: `if _is_missing(emp_id):
    row_exceptions.append("Invalid Record (Missing Employee ID)")
elif dup_mask.loc[idx]:
    row_exceptions.append("Duplicate Record (Duplicate Employee ID)")

if _is_missing(emp_name):
    row_exceptions.append("Incomplete Record (Missing Employee Name)")

try:
    att_val = float(att_raw)
    if att_val < 0 or att_val > 100:
        row_exceptions.append("Invalid Attendance (Out of 0-100 Range)")
    elif att_val < attendance_threshold:
        row_exceptions.append(f"Low Attendance (< {attendance_threshold:.0f}%)")
except (ValueError, TypeError):
    row_exceptions.append("Invalid Attendance (Non-Numeric)")`,
  },
  {
    id: 'structured-contracts',
    letter: 'B',
    title: 'Structured Output Contracts',
    subtitle: 'Centralized Pydantic enforcement across all Gemini integrations',
    explanation:
      'All four applications route structured generation through a single shared client wrapper (shared/gemini_client.py). Gemini is configured with application/json MIME output and a Pydantic BaseModel schema, followed by runtime model_validate() verification.',
    bullets: [
      'AttendanceStatusReport, ReviewAnalysis, ExecutiveSummary, DraftResponse, ExtractedClaims, and ResearchBrief are typed contracts.',
      'Invalid JSON or schema mismatches raise GeminiClientError instead of silently corrupting UI tables.',
      'Temperature is pinned low (0.1 default for structured calls) to maximize consistency.',
    ],
    filePath: 'shared/gemini_client.py',
    code: `def generate_structured(
    self,
    prompt: str,
    response_schema: Type[BaseModel],
    temperature: float = 0.1,
) -> BaseModel:
    """Generate a structured response validated against a Pydantic model."""
    from google.genai import types
    response = self._client.models.generate_content(
        model=self.model,
        contents=prompt,
        config=types.GenerateContentConfig(
            temperature=temperature,
            response_mime_type="application/json",
            response_schema=response_schema,
        ),
    )
    if not response or not response.text:
        raise GeminiClientError("Gemini returned an empty structured response.")

    data: Any = json.loads(response.text)
    return response_schema.model_validate(data)`,
  },
  {
    id: 'retrieval-grounding',
    letter: 'C',
    title: 'Retrieval and Grounding',
    subtitle: 'Chunk provenance, cosine distance thresholds, and fail-closed refusal',
    explanation:
      'The Campus FAQ Agent extracts text page-by-page using PyMuPDF, rejects image-only PDFs lacking OCR text (< 20 total characters), and stores 600-character chunks (100-character overlap) in ChromaDB with cosine distance indexing.',
    bullets: [
      'Query vectors search top_k=4 chunks with hnsw:space="cosine".',
      'Hits exceeding max_cosine_distance=0.55 are discarded deterministically.',
      'If zero relevant hits survive filtering, answer_question() returns REFUSAL_MESSAGE without calling Gemini.',
    ],
    filePath: '03-campus-faq-agent/prompts.py',
    code: `def build_grounded_prompt(question: str, context_blocks: list[dict]) -> str:
    """Construct a strictly document-grounded prompt."""
    formatted_context = "\\n\\n".join(
        f"[Source: {b['document_name']}, Page {b['page_number']}]\\n{b['text']}"
        for b in context_blocks
    )
    return f"""
You are a strict Campus FAQ Assistant.
Answer the user's question ONLY using the provided context excerpts below.

RULES:
1. Never invent policies, numbers, dates, or citations.
2. Cite your sources inline as [Document Name, Page X].
3. If the provided context does not contain enough evidence to answer the question, respond with:
   "I don't know based on the available documents."
"""`,
  },
  {
    id: 'hitl-governance',
    letter: 'D',
    title: 'Human-in-the-Loop Governance',
    subtitle: 'Drafting as assistance, approval as human authority',
    explanation:
      'Customer-facing communications are high-consequence outputs. In Review Intelligence, Gemini classifies sentiment and drafts candidate replies, while session state enforces an explicit Pending → Edit / Approve / Reject workflow before export.',
    bullets: [
      'Every review starts without a draft and enters "Pending" once drafted.',
      'Operators can edit the generated text directly in the UI alongside the original review.',
      'Final CSV exports record both Response Draft and Approval Status for downstream auditability.',
    ],
    filePath: '02-review-summariser/review_processor.py',
    code: `# Remove rows with empty or whitespace-only Review Text
df["Review Text"] = df["Review Text"].fillna("").astype(str).str.strip()
non_empty_df = df[df["Review Text"] != ""].copy()
removed_empty = raw_count - len(non_empty_df)

# Deduplicate by Review ID first, then by exact Review Text
before_dedup = len(non_empty_df)
non_empty_df["Review ID"] = non_empty_df["Review ID"].astype(str).str.strip()
cleaned_df = non_empty_df.drop_duplicates(subset=["Review ID"], keep="first")
cleaned_df = cleaned_df.drop_duplicates(subset=["Review Text"], keep="first").reset_index(
    drop=True
)`,
  },
  {
    id: 'testing-reliability',
    letter: 'E',
    title: 'Testing and Reliability',
    subtitle: 'Deterministic unit test suites & defensive input validation',
    explanation:
      'All four projects isolate deterministic core modules from network-dependent LLM calls so unit tests execute fast, offline, and reproducibly in pytest without mocking away business logic.',
    bullets: [
      'Shared validate_uploaded_file() enforces extension allowlists, non-zero byte checks, and 10 MB upload limits.',
      '16 unit tests cover sample dataset loading, edge-case exceptions, deduplication, PDF chunking, ChromaDB vector ops, fact verification, and ReportLab PDF byte headers.',
      'Structured exception classes (SpreadsheetError, ReviewDataError, PDFExtractionError, GeminiClientError) surface actionable messages in the UI.',
    ],
    filePath: 'shared/validators.py',
    code: `def validate_uploaded_file(
    filename: str,
    file_size_bytes: int,
    allowed_extensions: Iterable[str],
    max_size_mb: int = 10,
) -> Tuple[bool, str]:
    if not filename:
        return False, "No filename provided."
    ext = Path(filename).suffix.lower()
    allowed = {e.lower() if e.startswith(".") else f".{e.lower()}" for e in allowed_extensions}
    if ext not in allowed:
        return False, f"Unsupported file format '{ext}'. Allowed: {', '.join(sorted(allowed))}."
    if file_size_bytes <= 0:
        return False, "The uploaded file is empty (0 bytes)."
    if file_size_bytes > max_size_mb * 1024 * 1024:
        return False, f"File size exceeds the {max_size_mb} MB limit."
    return True, ""`,
  },
];

export const VERIFIED_TEST_SUMMARY = {
  environment: 'Python 3.13.9 • pytest 9.2.0 (.venv)',
  totalRun: 16,
  totalPassed: 16,
  totalFailed: 0,
  validations: [
    'Python 3.13.9',
    'pytest 9.2.0',
    'Desktop browser validation',
    'Narrow viewport validation',
    'Live Gemini integration verification',
    'Interactive workflow validation',
    'PDF export verification',
  ],
  note: 'Documented historical execution results from documentation/evaluation/EVALUATION_SUMMARY.md. Live Gemini API calls require GEMINI_API_KEY in .env.',
};
