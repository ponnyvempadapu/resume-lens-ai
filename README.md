# ResumeLens AI – Intelligent Smart Resume Scanner & Career Analyzer

> **"See what your resume is really saying."**

ResumeLens AI is a full-stack, end-to-end intelligent resume diagnostic application built around a **"Career Diagnostic Lab"** visual concept. Designed to break away from generic SaaS dashboard layouts, ResumeLens AI presents an interactive telemetry canvas that analyzes resume PDFs, DOCX files, and raw text across 14 multi-dimensional career insights.

---

## 🌟 Key Features

1. **Scanner Station**: Interactive document dropzone with animated laser scanning beam and real-time stage progression telemetry (`[ Document Detected ]` → `[ Extracting Content ]` → `[ Identifying Skills ]` → `[ Checking ATS Structure ]` → `[ Comparing Keywords ]` → `[ Generating Insights ]`).
2. **Overall Resume Score & Health Index**: Transparent multi-dimensional score ring combining ATS Alignment (25%), Technical Skills (25%), Readability (15%), Keyword Signal (15%), Structure (10%), and Impact Metrics (10%).
3. **Interactive Radar Score Decomposition**: Visual 6-axis radar graph rendering score metrics via Recharts.
4. **ATS Risk Scan Telemetry**: Identifies formatting, heading, symbol noise, and contact details risks with High / Medium / Low severity badges and actionable remediation steps.
5. **Keyword Signal Matrix**: Categorizes skills into High, Medium, and Low/Missing signal tiers based on frequency and document placement.
6. **Resume Structure Map**: Detects essential headings (Contact, Summary, Experience, Education, Skills, Projects, Certifications).
7. **Job Description Matcher**: TF-IDF cosine similarity vectorization matching resume against target job postings.
8. **Skill Gap Path Roadmap**: Generates step-by-step career learning paths (`Missing Skill` → `Suggested Learning` → `Portfolio Project`).
9. **Impact Rewriter (Bullet Point Optimizer)**: Evaluates 4 impact dimensions (Action Verb, Specificity, Technology, Metric Impact) and generates metric-quantified rewrites.
10. **Resume Personality Classifier**: Archetype profiling ("The Builder", "The Specialist", "The Generalist", "The Emerging Professional").
11. **30-Second Recruiter View**: Rapid summary of first impressions, standout factors, and possible hiring manager concerns.
12. **Action Power Word Detector**: Tracks active verbs vs passive phrases with verb ratio percentages.
13. **Interactive Resume Change Checklist**: Interactive completeness checklist with dynamic readiness score percentage calculation.
14. **Career Delta (Version Comparison)**: Side-by-side comparison of Resume V1 vs Resume V2 showing differential score gains and new skills added.
15. **1-Click Demo Mode**: Built-in sample software engineer resume and target job descriptions for instant testing without file upload.

---

## 🛠️ Tech Stack

### Frontend
- **React 18** with **Vite**
- **Tailwind CSS** with custom diagnostic HUD telemetry styling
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
│   │   │   └── schemas.py         # Pydantic API request/response models
│   │   ├── routers/
│   │   │   ├── resume.py          # Upload, text parse, & demo endpoints
│   │   │   ├── analysis.py        # Diagnostic pipeline endpoint
│   │   │   ├── job.py             # Job matching & skill gap roadmap endpoint
│   │   │   └── bullet.py          # Impact rewriter & version comparison router
│   │   └── services/
│   │       ├── parser.py          # PDF/DOCX file text extractor
│   │       ├── analyzer.py        # Section, skill, readability & persona engine
│   │       ├── ats_checker.py     # ATS risk rule engine
│   │       ├── scoring.py         # Transparent multi-axis score math
│   │       ├── keyword_matcher.py # TF-IDF + Cosine similarity matcher
│   │       ├── bullet_improver.py # 4-axis bullet impact analyzer
│   │       ├── skills_db.py       # Taxonomy of 300+ skills & power verbs
│   │       └── sample_data.py     # Bundled demo resume & JDs
│   ├── requirements.txt           # Python dependencies
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ScannerStation/    # Animated drag-and-drop dropzone & beam
│   │   │   ├── DiagnosticMap/     # Canvas nodes (Health Index, Structure, etc.)
│   │   │   ├── ScoreRing/         # Animated SVG score ring
│   │   │   ├── JobMatcher/        # TF-IDF Job Matcher & Skill Gap Path
│   │   │   ├── KeywordSignal/     # Signal matrix grid
│   │   │   ├── ATSRiskScan/       # Telemetry risk card
│   │   │   ├── ImpactRewriter/    # Interactive bullet optimizer
│   │   │   └── CareerDelta/       # Side-by-side V1/V2 version comparison
│   │   ├── context/
│   │   │   └── ResumeContext.jsx  # Global diagnostic state management
│   │   ├── services/
│   │   │   └── api.js             # Axios API client
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css              # Custom telemetry HUD CSS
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

Navigate to the `backend/` directory:

```bash
cd backend
```

Create a virtual environment (optional but recommended):

```bash
python -m venv venv
# On Windows PowerShell:
.\venv\Scripts\Activate.ps1
# On Linux/macOS:
source venv/bin/activate
```

Install requirements:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload --port 8000
```

The backend server will run at `http://127.0.0.1:8000` with interactive Swagger API docs at `http://127.0.0.1:8000/docs`.

---

### 3. Frontend Setup & Startup

Open a new terminal window and navigate to `frontend/`:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend application will launch at `http://localhost:5173`.

---

## 📡 API Reference Summary

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/resume/upload` | Upload PDF/DOCX file and extract raw text |
| `POST` | `/api/resume/analyze` | Execute complete Career Diagnostic Lab analysis |
| `GET` | `/api/resume/demo` | Fetch sample demo resume and preset target JDs |
| `POST` | `/api/job/match` | Compute TF-IDF match % and generate Skill Gap Roadmap |
| `POST` | `/api/bullet/improve` | Analyze bullet point on 4 impact axes and generate rewrites |
| `POST` | `/api/resume/compare` | Calculate differential score delta between Resume V1 and V2 |

---

## 🔬 Testing & Demo Mode

If you don't have a resume PDF/DOCX file on hand:
1. Click **"Try Demo Resume"** in the top navigation header or on the Scanner Station page.
2. The system will automatically run the animated telemetry scan on a sample Senior Full-Stack Engineer resume and populate all Diagnostic Map nodes, ATS risk scans, and Job Description matchers instantly!
