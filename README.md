# ResumeLens AI – Smart Resume Screener & Career Diagnostic Platform

> **"See what your resume is really saying."**

ResumeLens AI is a full-stack, end-to-end smart resume scanner, candidate screener, and career diagnostic platform built with **FastAPI (Python)** and **React 18 (Vite)** around an editorial GenZ B&W Noir aesthetic with **1-click Light/Dark Mode**.

---

## 🎯 Smart Resume Screener & LLM Evaluation Model

ResumeLens AI includes an explicit **Smart Candidate Screener** module that parses candidate resumes, extracts structured technical profiles, and evaluates role fit against job descriptions on a **1–10 scale with clear technical justifications**.

### 🤖 LLM Prompt Usage Guidance & Prompt Architecture

When screening candidate resumes against a target job posting, the backend applies the following structured semantic evaluation prompt:

```text
SYSTEM PROMPT:
You are a Senior Technical Recruiter and Hiring Manager.

PROMPT:
"Compare the following candidate resume with this job description and rate fit on a 1–10 scale with clear technical justification."

EVALUATION CRITERIA:
1. Core Technical Skill Alignment (Languages, Frameworks, Cloud, Databases)
2. Experience Level & Quantified Impact Metrics (%, $, numbers)
3. Missing Critical Role Requirements & Red Flags
4. Shortlist Decision Classification:
   - 8 to 10: SHORTLISTED (Outstanding candidate fit for immediate interview)
   - 5 to 7: POTENTIAL FIT (Moderate fit; missing 1-2 secondary requirements)
   - 1 to 4: NOT SHORTLISTED (Low direct alignment with core job requirements)
```

---

## 🌟 Key Features

1. **Smart Resume Screener & Shortlist Leaderboard**: Evaluates multiple candidates against a target job posting, ranks them on a 1–10 fit rating scale, and outputs detailed justifications, key strengths, red flags, and executive hiring recommendations.
2. **Scanner Station**: Interactive document dropzone with animated laser scanning beam and real-time stage progression telemetry (`[ Document Detected ]` → `[ Extracting Content ]` → `[ Identifying Skills ]` → `[ Checking ATS Structure ]` → `[ Comparing Keywords ]` → `[ Generating Insights ]`).
3. **Overall Resume Score & Health Index**: Transparent multi-dimensional score ring combining ATS Alignment (25%), Technical Skills (25%), Readability (15%), Keyword Signal (15%), Structure (10%), and Impact Metrics (10%).
4. **Interactive Radar Score Decomposition**: Visual 6-axis radar graph rendering score metrics.
5. **ATS Risk Scan Telemetry**: Identifies formatting, heading, symbol noise, and contact details risks with High / Medium / Low severity badges and actionable remediation steps.
6. **Keyword Signal Matrix**: Categorizes skills into High, Medium, and Low/Missing signal tiers based on frequency and document placement.
7. **Resume Structure Map**: Detects essential headings (Contact, Summary, Experience, Education, Skills, Projects, Certifications).
8. **Job Description Matcher**: TF-IDF cosine similarity vectorization matching resume against target job postings.
9. **Skill Gap Path Roadmap**: Generates step-by-step career learning paths (`Missing Skill` → `Suggested Learning` → `Portfolio Project`).
10. **Impact Rewriter (Bullet Point Optimizer)**: Evaluates 4 impact dimensions (Action Verb, Specificity, Technology, Metric Impact) and generates metric-quantified rewrites.
11. **Resume Personality Classifier**: Archetype profiling ("The Builder", "The Specialist", "The Generalist", "The Emerging Professional").
12. **30-Second Recruiter View**: Rapid summary of first impressions, standout factors, and possible hiring manager concerns.
13. **Action Power Word Detector**: Tracks active verbs vs passive phrases with verb ratio percentages.
14. **Interactive Resume Change Checklist**: Interactive completeness checklist with dynamic readiness score percentage calculation.
15. **Career Delta (Version Comparison)**: Side-by-side comparison of Resume V1 vs Resume V2 showing differential score gains and new skills added.
16. **Light / Dark Mode Switcher**: 1-click theme toggle with persistent preference state.
17. **1-Click Demo Mode**: Built-in sample software engineer resume, candidate stack, and target job descriptions for instant testing without file upload.

---

## 🛠️ Tech Stack

### Frontend
- **React 18** with **Vite**
- **Tailwind CSS** with custom GenZ Noir B&W Marbled theme
- **Framer Motion** for animated laser beam and stage progression
- **Recharts** for radar charts and metric visuals
- **Lucide React** icons

### Backend
- **Python 3.10+** & **FastAPI**
- **PyPDF2** & **pdfplumber** for PDF text extraction
- **python-docx** for DOCX parsing
- **scikit-learn** (TF-IDF Vectorizer & Cosine Similarity)
- **Rule-based NLP & Heuristics** for offline API-free operation

---

## 📁 Project Structure

```
resume-lens-ai/
├── backend/
│   ├── app/
│   │   ├── main.py                # FastAPI entry point & CORS
│   │   ├── models/
│   │   │   └── schemas.py         # Pydantic API schemas (Screener, Upload, Job Match, etc.)
│   │   ├── routers/
│   │   │   ├── screener.py        # 1-10 LLM screener & shortlist leaderboard router
│   │   │   ├── resume.py          # Upload, text parse, & demo endpoints
│   │   │   ├── analysis.py        # Diagnostic pipeline endpoint
│   │   │   ├── job.py             # Job matching & skill gap roadmap endpoint
│   │   │   └── bullet.py          # Impact rewriter & version comparison router
│   │   └── services/
│   │       ├── llm_screener.py    # 1-10 Fit rating & justification engine
│   │       ├── parser.py          # PDF/DOCX file text extractor
│   │       ├── analyzer.py        # Section, skill, readability & persona engine
│   │       ├── ats_checker.py     # ATS risk rule engine
│   │       ├── scoring.py         # Transparent multi-axis score math
│   │       ├── keyword_matcher.py # TF-IDF + Cosine similarity matcher
│   │       ├── bullet_improver.py # 4-axis bullet impact analyzer
│   │       ├── skills_db.py       # Taxonomy of 300+ skills & power verbs
│   │       └── sample_data.py     # Bundled demo resumes & JDs
│   ├── requirements.txt           # Python dependencies
│   ├── Procfile                   # Web worker config
│   ├── render.yaml                # Render IaC deployment config
│   └── Dockerfile                 # Production Docker build
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CandidateScreener/ # 1-10 LLM Shortlist Leaderboard
│   │   │   ├── ScannerStation/    # Animated drag-and-drop dropzone & beam
│   │   │   ├── DiagnosticMap/     # Canvas nodes (Health Index, Structure, etc.)
│   │   │   ├── ScoreRing/         # Animated SVG score ring
│   │   │   ├── JobMatcher/        # TF-IDF Job Matcher & Skill Gap Path
│   │   │   ├── KeywordSignal/     # Signal matrix grid
│   │   │   ├── ATSRiskScan/       # Telemetry risk card
│   │   │   ├── ImpactRewriter/    # Interactive bullet optimizer
│   │   │   └── CareerDelta/       # Side-by-side V1/V2 version comparison
│   │   ├── context/
│   │   │   └── ResumeContext.jsx  # Global state & Light/Dark theme manager
│   │   ├── services/
│   │   │   └── api.js             # Axios API client
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css              # GenZ Marbled noise CSS
│   ├── vercel.json                # Vercel SPA routing
│   ├── netlify.toml               # Netlify SPA routing
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
└── README.md
```

---

## 🚀 Quick Start & Installation Instructions

### 1. Prerequisites
- **Node.js**: v18+ and `npm`
- **Python**: v3.10+ and `pip`

---

### 2. Backend Setup & Startup

Navigate to `backend/`:

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

FastAPI server: `http://127.0.0.1:8000` with Swagger API docs at `http://127.0.0.1:8000/docs`.

---

### 3. Frontend Setup & Startup

Navigate to `frontend/`:

```bash
cd frontend
npm install
npm run dev
```

Vite app: `http://localhost:5173`.

---

## 📡 API Reference Summary

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/screener/rate-candidate` | Rate 1 candidate resume on 1–10 scale with justification |
| `POST` | `/api/screener/shortlist` | Screen candidate stack & return ranked Shortlist Leaderboard |
| `GET` | `/api/screener/sample-candidates` | Fetch sample candidate resumes for 1-click testing |
| `POST` | `/api/resume/upload` | Upload PDF/DOCX file and extract raw text |
| `POST` | `/api/resume/analyze` | Execute complete Career Diagnostic Lab analysis |
| `POST` | `/api/job/match` | Compute TF-IDF match % and generate Skill Gap Roadmap |
| `POST` | `/api/bullet/improve` | Analyze bullet point on 4 impact axes and generate rewrites |
| `POST` | `/api/resume/compare` | Calculate differential score delta between Resume V1 and V2 |
