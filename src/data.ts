// All site content lives here. Edit this file, not the components.
// Optional `repo` / `caseStudy` / `demo` URLs render a button only when filled in.

export const links = {
  github: 'https://github.com/venkat1805',
  linkedin: 'https://www.linkedin.com/in/venkata-krishnan-592070223/',
  email: 'vishalkannan1947@gmail.com',
  resume: `${import.meta.env.BASE_URL}resume.pdf`, // drop your PDF in /public/resume.pdf
}

export const roles = ['AI Engineer', 'Machine Learning Engineer', 'Data Scientist', 'Computer Vision Engineer']

export const nav = [
  ['about', 'About'], ['method', 'Method'], ['projects', 'Projects'], ['questions', 'Questions'],
  ['experience', 'Experience'], ['skills', 'Skills'], ['contact', 'Contact'],
] as const

export const stages = [
  ['Understand the problem', 'What decision does this output feed, and what does a wrong answer cost?'],
  ['Inspect the data', 'Leakage, class balance, missing values, how it was collected. Most surprises start here.'],
  ['Build a baseline', 'The simplest model that works. Everything later has to beat it, or it was not worth building.'],
  ['Experiment', 'One change at a time, tracked, so a result can be reproduced and explained.'],
  ['Evaluate', 'Metrics, validation strategy, error analysis and calibration, not a single accuracy number.'],
  ['Analyze failure', 'Where does the model fail? Which segments, which data, which inputs?'],
  ['Improve reliability', 'Can the system tell when its own prediction may be unsafe or uncertain?'],
  ['Deploy / integrate', 'An API, tests, a UI someone else can use. A notebook is not the finish line.'],
]

export type Flagship = {
  id: string; title: string; subtitle: string; status: string; building?: boolean
  tags: string[]; summary: string; stack: string[]; why: string
  footLabel: string; foot: string
  repo?: string; caseStudy?: string; demo?: string
}

export const flagships: Flagship[] = [
  {
    id: 'neuroscan', title: 'NeuroScan AI', subtitle: 'Reliability-aware brain MRI analysis',
    status: 'Strongest existing project · rigorous evaluation in progress',
    tags: ['Computer vision', 'Medical AI', 'Explainable AI', 'Reliability'],
    summary: 'An end-to-end MRI decision-support system: scan-quality checks, a three-model classifier ensemble, tumor segmentation, Grad-CAM explanations, a Diagnostic Reliability Index, PDF reports and LLM-drafted radiology summaries.',
    stack: ['EfficientNetV2-S', 'MobileNetV3', 'ConvNeXt-Tiny', 'Adaptive fusion', 'U-Net segmentation', 'Grad-CAM', 'Streamlit', 'Groq / Llama'],
    why: 'How can a system give a useful prediction and also say whether that prediction should be trusted?',
    footLabel: 'What I learned', foot: 'A confident output and a trustworthy one are different things. I am now adding model comparison, ablations, segmentation metrics and reproducible evaluation so the system’s claims can be checked.',
  },
  {
    id: 'sentinelml', title: 'SentinelML', subtitle: 'ML reliability and decision-intelligence platform',
    status: 'Currently building', building: true,
    tags: ['Calibration', 'Drift', 'Reliability', 'Decision support'],
    summary: 'Most ML systems answer “what does the model predict?” SentinelML asks “can we trust this prediction?” and routes each one to trust, caution or human review.',
    stack: ['FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Calibration + ECE', 'Reliability diagrams', 'Drift detection', 'Model disagreement', 'Experiment tracking'],
    why: 'NeuroScan raised the question. This is where I try to answer it properly, on tabular data, with tests.',
    footLabel: 'Status', foot: 'Planned and in progress. No results are claimed yet; the simulator above is a toy to show the idea, not SentinelML’s real scoring.',
  },
  {
    id: 'agentic', title: 'Agentic Data Scientist', subtitle: 'An AI system that investigates data questions',
    status: 'Currently building', building: true,
    tags: ['LLM orchestration', 'Tool use', 'SQL', 'Statistics'],
    summary: 'Ask “why did European sales decline in Q3?” and the system plans an investigation, writes and validates SQL, runs statistical tests, tests hypotheses and returns an evidence-backed report.',
    stack: ['LLM planner', 'SQL tool', 'Python / stats tool', 'Visualization tool', 'Validation critic', 'Structured outputs', 'Backend APIs'],
    why: 'The LLM is the orchestrator, not the calculator. It chooses tools; SQL, Python and statistics do the computing.',
    footLabel: 'Status', foot: 'Early architecture work. No results are claimed yet.',
  },
]

export const agenticSteps = ['Question', 'Decompose', 'Find data', 'Generate SQL', 'Validate SQL', 'Run query', 'Statistics', 'Hypotheses', 'Test', 'Chart', 'Evidence report']

export const work = [
  { title: 'Resume Intelligence', kind: 'NLP · Transformers', body: 'Semantic resume-to-job matching with a tokenizer, multi-head self-attention, positional encoding and Transformer encoder written by hand, benchmarked against MiniLM. Next: skill extraction, skill-gap analysis, and precision / recall / F1 plus latency numbers.', stack: 'Flask · Flutter · PyTorch · Hugging Face' },
  { title: 'Flood Early Warning System', kind: 'Data system · Chennai', body: 'Weather data collection every 30 minutes, feature engineering, XGBoost prediction, anomaly detection, forecasting and a Leaflet map dashboard. I treat the architecture as the contribution; the original accuracy figure needs a proper validation before I would repeat it.', stack: 'FastAPI · PostgreSQL · SQLAlchemy · XGBoost · APScheduler' },
  { title: 'Quantum Watermarking', kind: 'Security · Quantum', body: 'LSB image steganography combined with threshold Shamir secret sharing, Qiskit-generated random bits, hash-backed signatures and QR-based share distribution.', stack: 'Flask · Qiskit · NumPy · SymPy · Pillow' },
  { title: 'NL → SQL Translator', kind: 'Earlier experiment', body: 'Natural-language questions turned into SQL, executed, and returned as tables. My first look at language interfaces to data, and the seed of the Agentic Data Scientist.', stack: 'Streamlit · Gemini API · SQLite' },
]

export const questions = [
  { q: 'Can a model know when it is likely to be wrong?', tags: ['calibration', 'uncertainty', 'drift'], a: 'NeuroScan’s Diagnostic Reliability Index was my first attempt at attaching a trust signal to a prediction. SentinelML is where I test the idea properly: calibration, model disagreement and distance from the training data.' },
  { q: 'What happens when LLMs become analysts rather than chatbots?', tags: ['tool use', 'SQL', 'validation'], a: 'The Agentic Data Scientist keeps the model out of the arithmetic. It plans and chooses tools; SQL and statistics produce the numbers, and a critic step checks the work before a report is written.' },
  { q: 'How do we make ML systems useful outside the notebook?', tags: ['APIs', 'testing', 'reproducibility'], a: 'My payroll ERP internship was my first system real people depended on. I want the same standard for ML: versioned experiments, tested APIs, and results someone else can reproduce.' },
  { q: 'Can explainability actually help evaluate model behavior?', tags: ['Grad-CAM', 'segmentation', 'failure analysis'], a: 'Grad-CAM shows where a classifier looked. NeuroScan also segments the lesion. Comparing the two is a way to ask whether the model looked at the right thing, which I am turning into a proper evaluation.' },
]

export const experience = [
  { org: 'Confido Technical Services LLC', role: 'Full Stack Software Engineering Intern', place: 'Dubai · Remote', when: 'Apr – Jun 2025',
    points: ['Built an HR and payroll ERP used as a real business system: 30+ screens with role-based access control.', 'Automated payroll covering pro-rated salaries, overtime, allowances, loan deductions and reimbursements, with UAE SIF file generation. Together with attendance tracking this cut manual processing by roughly 85%.', 'Designed a REST API of 16 route modules with JWT auth and configurable, hierarchical approval workflows; built the appraisal workflow on MongoDB aggregations.'] },
  { org: 'Bizcover India', role: 'Data Analyst Intern', place: 'Madurai · Remote', when: 'Aug – Oct 2024',
    points: ['Analyzed multi-source datasets in Python and SQL for trends and anomalies.', 'Built cleaning, preprocessing, feature-engineering and validation pipelines, plus Matplotlib KPI dashboards.'] },
  { org: 'Team Levitate Hyperloop', role: 'AI Software Engineer', place: 'VIT Vellore · Remote', when: 'Sep – Oct 2024',
    points: ['Contributed to ideation and app design, and to software problems around high-speed transport dynamics, control systems and real-time data processing.'] },
]

export const skills = [
  ['AI / Machine learning', ['PyTorch', 'Scikit-learn', 'XGBoost', 'Hugging Face', 'Sentence Transformers', 'Computer vision', 'Segmentation', 'Transfer learning', 'Ensembles', 'Grad-CAM', 'Anomaly detection', 'Time-series forecasting']],
  ['Data science', ['Python', 'Pandas', 'NumPy', 'SQL', 'Statistics', 'Data cleaning', 'Feature engineering', 'Data validation', 'EDA', 'Visualization']],
  ['AI engineering', ['FastAPI', 'Flask', 'REST APIs', 'Model serving', 'Experiment tracking', 'Evaluation pipelines', 'PostgreSQL', 'SQLAlchemy', 'Docker', 'Git']],
  ['NLP / LLM', ['Transformers', 'LLM APIs', 'Prompt engineering', 'Semantic search', 'NL2SQL', 'Tool use', 'Agentic workflows']],
  ['Software engineering', ['Python', 'Java', 'C', 'JavaScript', 'Django', 'JWT', 'RBAC', 'MongoDB', 'SQLite', 'Testing']],
  ['Interfaces', ['React', 'Flutter', 'Streamlit', 'HTML / CSS', 'Leaflet']],
] as const
