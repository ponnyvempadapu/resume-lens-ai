from fastapi import APIRouter, HTTPException
from app.models.schemas import (
    CandidateScreenRequest, CandidateScreenResult,
    ShortlistRequest, ShortlistResponse
)
from app.services.llm_screener import screen_single_candidate
from app.services.sample_data import SAMPLE_SOFTWARE_ENGINEER_RESUME, SAMPLE_RESUME_V2

router = APIRouter(prefix="/api/screener", tags=["Smart Candidate Screener"])

# Pre-configured sample candidate pool for testing
SAMPLE_CANDIDATES = [
    {
        "candidate_name": "Alexander Morgan",
        "candidate_email": "alex.morgan@email.com",
        "resume_text": SAMPLE_SOFTWARE_ENGINEER_RESUME,
        "role_summary": "Senior Full-Stack Software Engineer (Python, React, FastAPI, AWS, PostgreSQL)"
    },
    {
        "candidate_name": "Jordan Taylor",
        "candidate_email": "jordan.t@email.com",
        "resume_text": SAMPLE_RESUME_V2,
        "role_summary": "Principal Cloud Systems Engineer (Python, Go, Terraform, Kubernetes, EKS)"
    },
    {
        "candidate_name": "Casey Bennett",
        "candidate_email": "casey.b@email.com",
        "resume_text": """CASEY BENNETT
San Jose, CA | casey@email.com

SUMMARY
Junior QA Tester & Frontend Developer with 1 year experience in HTML, CSS, JavaScript, and manual UI testing.

SKILLS
HTML, CSS, JavaScript, jQuery, Manual Testing, Bug Reporting, Jira

EXPERIENCE
Junior QA Tester | WebApps Inc | 2023 - Present
- Performed cross-browser testing for desktop web applications.
- Logged 50+ UI bug tickets in Jira and verified patch fixes.""",
        "role_summary": "Junior QA & Web Developer (HTML, CSS, JS, Manual Testing)"
    }
]

@router.post("/rate-candidate", response_model=CandidateScreenResult)
async def rate_candidate_endpoint(payload: CandidateScreenRequest):
    """Evaluates a single candidate resume against a job description on a 1-10 fit scale with justification."""
    if not payload.resume_text or len(payload.resume_text.strip()) < 15:
        raise HTTPException(status_code=400, detail="Candidate resume text is too short.")
    if not payload.job_description or len(payload.job_description.strip()) < 15:
        raise HTTPException(status_code=400, detail="Target job description is required.")

    return screen_single_candidate(payload)

@router.post("/shortlist", response_model=ShortlistResponse)
async def shortlist_candidates_endpoint(payload: ShortlistRequest):
    """Evaluates multiple candidates against a target job description and returns a Shortlist Leaderboard sorted by 1-10 fit rating."""
    if not payload.candidates:
        raise HTTPException(status_code=400, detail="Please provide at least 1 candidate to screen.")

    results = []
    for cand in payload.candidates:
        cand.job_description = payload.job_description
        cand.target_role = payload.target_role or "Software Engineer"
        res = screen_single_candidate(cand)
        results.append(res)

    # Sort candidates by fit_rating_10 descending
    results.sort(key=lambda c: (c.fit_rating_10, c.match_percentage), reverse=True)

    shortlisted_count = sum(1 for c in results if c.shortlist_status == "SHORTLISTED")

    return ShortlistResponse(
        job_title=payload.target_role or "Software Engineer",
        total_candidates_screened=len(results),
        shortlisted_count=shortlisted_count,
        candidates=results
    )

@router.get("/sample-candidates")
async def get_sample_candidates():
    """Returns sample candidate resumes for 1-click shortlist screening testing."""
    return {"sample_candidates": SAMPLE_CANDIDATES}
