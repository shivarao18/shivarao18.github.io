/**
 * Portfolio content. Edit this file to change copy, metrics, and links.
 *
 * The SLM repository stays as the TODO constant below. Do not replace
 * it with a guessed URL. Do not add a phone number or a second email.
 */

export const SITE_URL = "https://shivarao18.github.io";

export const EMAIL = "shiva.thummanapalli@gmail.com";

export const GITHUB_URL = "https://github.com/shivarao18";

export const LINKEDIN_URL = "https://www.linkedin.com/in/shivathummanapalli";

export const RESUME_PATH = "/Shiva_Thummanapalli_Resume.pdf";

export const CODING_AGENT_REPO_URL = "https://github.com/shivarao18/actix_autoGPT";

export const SMARTSPEND_REPO_URL = "https://github.com/shivarao18/SmartSpend";

/** Private repository. TODO: replace with the public URL when it can be shared. */
export const SLM_REPO_URL = "TODO" as const;

export type TodoHref = typeof SLM_REPO_URL;

export type Result = {
  label: string;
  value: string;
  detail?: string;
};

export type ProjectLink =
  | { label: string; href: string; external?: boolean }
  | { label: string; href: TodoHref; todo: true };

export type Project = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  problem: string;
  approach: string[];
  stack: string[];
  results: Result[];
  links: ProjectLink[];
};

export type Role = {
  company: string;
  title: string;
  dates: string;
  location?: string;
  bullets: string[];
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type Degree = {
  school: string;
  credential: string;
  detail: string;
  date?: string;
};

export const person = {
  name: "Shiva Thummanapalli",
  headline: "Software Engineer with an AI/ML focus",
  pitch:
    "I build production services, ML pipelines, and RAG systems. The measurements are on this page.",
  audience: "Software Engineer, Scholarship Auditions",
} as const;

export const proof = [
  { value: "0.95 Hit@5", detail: "SmartSpend retrieval" },
  { value: "0.938 MRR", detail: "SmartSpend retrieval" },
  { value: "25.9 ms to 3.5 ms", detail: "SmartSpend summary p95, about 7x" },
  {
    value: "86.4% BFCL AST",
    detail: "QLoRA 3B on 1,000 held-out rows. 4.5 points above the 7B baseline, about 2x lower p50",
  },
] as const;

export const roles: Role[] = [
  {
    company: "Scholarship Auditions",
    title: "Software Engineer",
    dates: "Oct 2026 – Present",
    bullets: [
      "Built Python/Django services and REST APIs for internal and third-party integrations, reducing integration failures by 35%.",
      "Designed SQL and Python data workflows for high-volume applicant and evaluation data, cutting retrieval latency by 40%.",
      "Automated manual engineering and ops tasks with scripts and internal tools, saving ~12 hours per week.",
      "Hardened AWS deployments and background jobs; resolved production defects via log analysis, restoring service within SLA.",
    ],
  },
  {
    company: "UnitedHealth Group",
    title: "AI/ML Engineer",
    dates: "May 2025 – Mar 2026",
    bullets: [
      "Delivered end-to-end ML pipelines (Scikit-learn, PyTorch, TensorFlow) on claims, provider, and member data, improving model accuracy by 18% over baseline.",
      "Built enterprise LLM apps (LangChain, RAG, vector DBs), cutting manual query-handling time by 89%.",
      "Built a two-stage hybrid retrieval engine in PostgreSQL (BM25 + pgvector HNSW) with calibrated Reciprocal Rank Fusion.",
      "Orchestrated Airflow workflows and built Power BI/Tableau dashboards, cutting reporting from 8 hours to under 30 minutes; supported 50+ Agile releases, raising on-time delivery from 85% to 95%.",
    ],
  },
  {
    company: "Worksmart Technologies",
    title: "Machine Learning Engineer",
    dates: "Jul 2023 – Jun 2024",
    bullets: [
      "Deployed an X-Learner uplift model (LightGBM + CausalML) that lifted cart-recovery conversion by 16% and saved $110K in promotional margin.",
      "Engineered an event-driven serverless pipeline (S3, SQS, Lambda) that classified 30,000+ multi-vendor records weekly.",
      "Cut MTTR from 7 hours to under 2 across 500+ incidents via automated retries, orphan cleanup, and 90%+ test coverage (pytest, Moto, Hypothesis).",
      "Built LLM review agents (Qwen-3, GPT-OSS) and an RL-driven dynamic pricing system that improved CTR by 8–10%.",
    ],
  },
  {
    company: "Coincent.ai",
    title: "Full-Stack Developer (Intern)",
    dates: "Jul 2022 – Oct 2022",
    bullets: [
      "Built React.js/Python e-commerce features, incl. JWT auth that cut auth-related support tickets by ~25%; added async processing (~30% faster at peak).",
      "Integrated MongoDB and Redis caching (~40% fewer redundant queries); containerized services with Docker; wrote Cypress end-to-end tests.",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "smartspend",
    index: "01",
    title: "SmartSpend",
    summary:
      "AI-powered financial agent. Retrieval over 100 queries, a Redis write-through summary cache, and 104 unit tests plus 5 Testcontainers tests.",
    problem:
      "A financial agent is only useful when the right transactions come back for a natural-language question, personal data stays out of the answer, and the tail stays fast.",
    approach: [
      "A RAG pipeline with a TinyBERT reranker scores 100 natural-language queries: Hit@5 0.95, Hit@1 0.93, and MRR 0.938.",
      "Hard-paraphrase Hit@5 moves from 0.30 to 0.70. Reranked retrieval p95 is 14.4 ms.",
      "The suite is 104 unit tests and 5 Testcontainers tests, including an AOP-based PII-redaction interceptor.",
      "k6, 20 VUs for 20 seconds and 0 failures, measures summary p95 at 25.9 ms with the cache bypassed and 3.5 ms with the Redis write-through cache, about 7x. Medians are 14.8 ms and 1.7 ms.",
    ],
    stack: ["Java", "Spring Boot", "React", "Spring AI", "PostgreSQL (pgvector)", "Redis"],
    results: [
      { label: "Hit@5", value: "0.95", detail: "100 queries with the TinyBERT reranker" },
      { label: "Hit@1", value: "0.93", detail: "Same 100 queries" },
      { label: "MRR", value: "0.938" },
      {
        label: "Hard-paraphrase Hit@5",
        value: "0.30 to 0.70",
        detail: "Reranked p95 14.4 ms",
      },
      {
        label: "Summary p95",
        value: "25.9 ms to 3.5 ms",
        detail: "k6, 20 VUs for 20 s, 0 failures. Postgres with the cache bypassed, then Redis. About 7x.",
      },
      { label: "Summary median", value: "14.8 ms to 1.7 ms" },
      { label: "Tests", value: "104 unit, 5 Testcontainers" },
    ],
    links: [
      {
        label: "GitHub",
        href: SMARTSPEND_REPO_URL,
        external: true,
      },
    ],
  },
  {
    slug: "autonomous-coding-agent",
    index: "02",
    title: "Autonomous coding agent",
    summary:
      "Rust multi-agent system that turns natural-language specs into verified Actix-web services, with an eval and regression framework.",
    problem:
      "A coding agent is hard to trust unless a run can be scored, traced, and replayed when the model or the prompt changes.",
    approach: [
      "A Rust multi-agent system (Manager, Architect, Backend Developer) turns a natural-language spec into a verified Actix-web service.",
      "An LLM-as-a-judge eval framework records runs with OpenTelemetry tracing.",
      "A trajectory-replay regression harness clusters failure modes across model and prompt versions.",
    ],
    stack: ["Python", "Rust", "Tokio", "LangChain", "DeepEval", "OpenTelemetry", "Actix-web"],
    results: [
      {
        label: "What is measured",
        value: "Eval and regression framework",
        detail:
          "LLM-as-a-judge, OpenTelemetry tracing, and trajectory replay. No extra score is claimed on this page.",
      },
    ],
    links: [
      {
        label: "GitHub",
        href: CODING_AGENT_REPO_URL,
        external: true,
      },
    ],
  },
  {
    slug: "slm-tool-calling",
    index: "03",
    title: "SLM tool-calling fine-tune and vLLM serving",
    summary:
      "QLoRA fine-tune of Qwen2.5-3B-Instruct on Salesforce/xlam-function-calling-60k (15k train / 1k val / 1k test), served with vLLM 0.10.2 and xgrammar behind FastAPI and Redis. 86.4% BFCL AST on 1,000 held-out rows, 4.5 points above Qwen2.5-7B-Instruct at about 2x lower p50 latency.",
    problem:
      "A 3B tool-calling model has to select the right call and arguments, not only emit valid JSON, and it has to do that faster than a larger model. Identical requests arriving together should not stampede the GPU.",
    approach: [
      "QLoRA fine-tune of Qwen2.5-3B-Instruct on Salesforce/xlam-function-calling-60k: 15k train, 1k validation, and 1k test.",
      "Six setups are scored on the 1,000 held-out test rows with greedy decoding and batch size 1. The base 3B, the fine-tune, and Qwen2.5-7B-Instruct each run prompt-only and with xgrammar EBNF guided decoding.",
      "vLLM 0.10.2 serves the fine-tuned model behind a FastAPI gateway on an RTX PRO 4500 Blackwell (Dec 10, 2026). Gateway overhead is about 3–5 ms.",
      "A Redis single-flight lock collapses identical in-flight calls. 32 identical concurrent requests become one model call, and a warm cache repeat returns in about 90 ms.",
    ],
    stack: ["Python", "PyTorch", "PEFT/QLoRA", "vLLM", "xgrammar", "FastAPI", "Redis"],
    results: [
      {
        label: "BFCL AST accuracy",
        value: "86.4%",
        detail:
          "QLoRA 3B, prompt-only, on 1,000 held-out rows with greedy decoding and batch size 1. It beats Qwen2.5-7B-Instruct (81.9%) by 4.5 points at about 2x lower p50 latency (0.596s vs 1.033s). xgrammar EBNF guided decoding reaches 99.9% JSON valid and adds about 2.5x latency without improving AST over this prompt-only run.",
      },
      {
        label: "Base 3B, prompt",
        value: "79.9% BFCL AST",
        detail:
          "Qwen2.5-3B-Instruct. 98.7% JSON valid, 96.3% exact tool selection, 76.8% strict AST. 0.520s p50, 1.155s p95, 96.7 tok/s, about 34 ms TTFT p50.",
      },
      {
        label: "Base 3B, EBNF",
        value: "79.6% BFCL AST",
        detail:
          "Base 3B with xgrammar. 99.8% JSON valid, 96.0% tool selection, 76.2% strict AST. 1.409s p50, 3.723s p95, 32.4 tok/s.",
      },
      {
        label: "QLoRA 3B, prompt",
        value: "86.4% BFCL AST",
        detail:
          "Fine-tuned 3B. 99.7% JSON valid, 98.7% exact tool selection, 84.6% strict AST. 0.596s p50, 1.263s p95, 83.3 tok/s, about 52 ms TTFT p50.",
      },
      {
        label: "QLoRA 3B, EBNF",
        value: "85.9% BFCL AST",
        detail:
          "Fine-tuned 3B with xgrammar. 99.9% JSON valid, 98.7% tool selection, 83.7% strict AST. 1.477s p50, 3.683s p95, 31.4 tok/s.",
      },
      {
        label: "7B, prompt",
        value: "81.9% BFCL AST",
        detail:
          "Qwen2.5-7B-Instruct. 99.6% JSON valid, 97.5% tool selection, 80.2% strict AST. 1.033s p50, 2.246s p95, 48.4 tok/s, about 70 ms TTFT p50.",
      },
      {
        label: "7B, EBNF",
        value: "82.1% BFCL AST",
        detail: "7B with xgrammar. 99.7% JSON valid, 97.8% tool selection, 80.2% strict AST. 1.960s p50, 4.643s p95, 23.9 tok/s.",
      },
      {
        label: "Execution-equivalent AST",
        value: "89.4%",
        detail:
          "Default arguments filled on both sides before comparing. Base 3B was 83.4%. The fine-tune is 6.0 points higher: a 36% error reduction, and a 32% error reduction under strict scoring.",
      },
      {
        label: "Concurrency 1",
        value: "1.50 req/s",
        detail:
          "FastAPI gateway to vLLM 0.10.2, QLoRA prompt-only, unique real prompts. 82 tok/s, 599 ms p50, 1.32s p95, 1.73s p99, $0.133 per 1,000 requests.",
      },
      {
        label: "Concurrency 8",
        value: "9.34 req/s",
        detail: "508 tok/s, 769 ms p50, 1.61s p95, 2.12s p99, $0.021 per 1,000 requests.",
      },
      {
        label: "Concurrency 32",
        value: "19.7 req/s",
        detail: "1,073 tok/s, 1.40s p50, 2.99s p95, 3.81s p99, 0 errors, $0.010 per 1,000 requests.",
      },
      {
        label: "Single-flight",
        value: "32 calls to 1",
        detail: "Redis collapses 32 identical concurrent requests into one model call. A warm cache repeat returns in about 90 ms.",
      },
      {
        label: "Error buckets",
        value: "136 vs 201 base",
        detail:
          "QLoRA failures against the base 3B. Fixed 89, regressed 24. Semantic wrong values 47, extra default args 21, extra non-default args 19, gold label noise 14, missing default args 9, format-only 9, wrong tool 7, wrong call count 3, other missing args 4, invalid JSON 2, token cap 1.",
      },
      {
        label: "Parallel calls",
        value: "83.2%",
        detail:
          "QLoRA AST on parallel tool calls, against 90.2% on single calls. The 7B baseline is 78.3% on parallel calls. This remains the hardest slice.",
      },
    ],
    links: [
      {
        label: "Repository",
        href: SLM_REPO_URL,
        todo: true,
      },
    ],
  },
  {
    slug: "train-delay-forecasting",
    index: "04",
    title: "Uncertainty-aware train-delay forecasting",
    summary:
      "Accepted ASEE paper. Conformalized quantile regression on the RIDE benchmark, with TreeSHAP on interval width.",
    problem:
      "A single delay number does not say whether the forecast is reliable enough to use. The work treats uncertainty as part of the prediction.",
    approach: [
      "A conformalized quantile regression pipeline (XGBoost, MAPIE) trains on the ~7.3 GB RIDE benchmark and produces adaptive 80% and 90% prediction intervals.",
      "Conditional coverage is audited under congestion and cascading delays.",
      "TreeSHAP explains why an interval widens.",
    ],
    stack: ["Python", "XGBoost", "MAPIE", "SHAP", "TreeSHAP"],
    results: [
      { label: "Publication", value: "ASEE (Accepted)" },
      {
        label: "Prediction intervals",
        value: "Adaptive 80% and 90%",
        detail: "Conformalized quantile regression on the ~7.3 GB RIDE benchmark",
      },
    ],
    links: [],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    items: ["Python", "Java", "Rust", "SQL", "JavaScript"],
  },
  {
    name: "ML / AI",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "LightGBM",
      "XGBoost",
      "CausalML",
      "SHAP",
      "LangChain",
      "Spring AI",
      "RAG",
      "pgvector",
      "DeepEval",
    ],
  },
  {
    name: "Backend & Data",
    items: [
      "Django",
      "Spring Boot",
      "Actix-web",
      "REST APIs",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Apache Airflow",
    ],
  },
  {
    name: "Cloud & Testing",
    items: [
      "AWS (Lambda, S3, SQS)",
      "Docker",
      "OpenTelemetry",
      "pytest",
      "Hypothesis",
      "Cypress",
      "Power BI",
      "Tableau",
    ],
  },
];

export const education: Degree[] = [
  {
    school: "University of Florida",
    credential: "M.S. in Computer Science",
    detail: "GPA 3.9",
    date: "Aug 2024 – May 2026",
  },
  {
    school: "Guru Ghasidas Vishwavidyalaya",
    credential: "B.Tech in Computer Science & Engineering",
    detail: "GPA 3.8",
    date: "Jul 2020 – May 2024",
  },
];

export function projectHref(slug: string): string {
  return `/projects/${slug}/`;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function isTodoLink(link: ProjectLink): link is Extract<ProjectLink, { todo: true }> {
  return "todo" in link && link.todo;
}
