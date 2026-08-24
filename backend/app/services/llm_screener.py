import re
from typing import List
from app.services.keyword_matcher import match_resume_to_job
from app.services.analyzer import extract_skills_and_signals, analyze_power_verbs
from app.models.schemas import CandidateScreenResult, CandidateScreenRequest

# System Prompt Template for LLM Usage Guidance documentation
SYSTEM_LLM_SCREENING_PROMPT = """
You are a Senior Technical Recruiter and Hiring Manager.
Prompt: "Compare the following candidate resume with this target job description and rate fit on a 1–10 scale with clear technical justification."

Evaluation Criteria:
1. Core Technical Skill Alignment (Languages, Frameworks, Cloud, Databases)
2. Experience Level & Quantified Impact Metrics
3. Missing Critical Role Requirements & Red Flags
4. Shortlist Decision:
   - 8 to 10: SHORTLISTED (Strong candidate fit for immediate interview)
   - 5 to 7: POTENTIAL FIT (Moderate fit; missing 1-2 secondary requirements)
   - 1 to 4: NOT SHORTLISTED (Low alignment with required skills)
"""

def screen_single_candidate(payload: CandidateScreenRequest) -> CandidateScreenResult:
    """Evaluates a candidate resume against a job description on a 1-10 scale with detailed justification."""
    resume_text = payload.resume_text
    jd_text = payload.job_description
    name = payload.candidate_name or "Candidate"
    email = payload.candidate_email

    # Match analysis via TF-IDF + Skill extraction
    match_res = match_resume_to_job(resume_text, jd_text)
    matched_skills = match_res.matched_skills
    missing_skills = match_res.missing_skills
    match_pct = match_res.match_percentage

    # Convert match % into 1-10 fit rating
    # Base rating math: 100% = 10, 80% = 8, 50% = 5, 20% = 2
    raw_rating = round((match_pct / 100.0) * 9.0 + 1.0)
    fit_rating = max(1, min(10, raw_rating))

    # Determine shortlist status
    if fit_rating >= 8:
        shortlist_status = "SHORTLISTED"
    elif fit_rating >= 5:
        shortlist_status = "POTENTIAL FIT"
    else:
        shortlist_status = "NOT SHORTLISTED"

    # Format Key Strengths
    key_strengths = []
    if matched_skills:
        key_strengths.append(f"Demonstrates proven expertise in {len(matched_skills)} key role technologies: {', '.join(matched_skills[:4])}.")
    if match_pct >= 70:
        key_strengths.append(f"High overall job description keyword alignment ({match_pct}% match score).")
    
    has_metrics = bool(re.search(r'\d+%', resume_text) or re.search(r'\$\d+', resume_text))
    if has_metrics:
        key_strengths.append("Experience bullets contain quantifiable impact metrics and numerical results.")

    if not key_strengths:
        key_strengths.append("Possesses foundational technical background relevant to software development.")

    # Format Red Flags / Missing Requirements
    red_flags = []
    if missing_skills:
        red_flags.append(f"Lacks explicit mentions of required technologies: {', '.join(missing_skills[:4])}.")
    if match_pct < 50:
        red_flags.append("Low direct semantic alignment with target job qualifications.")
    if not has_metrics:
        red_flags.append("Work history lacks quantified business achievements or metric-backed outcomes.")

    if not red_flags:
        red_flags.append("No critical disqualifying technical gaps identified.")

    # Format Detailed Justification
    matched_str = ", ".join(matched_skills[:3]) if matched_skills else "general tech concepts"
    missing_str = ", ".join(missing_skills[:3]) if missing_skills else "none"

    if fit_rating >= 8:
        justification = (
            f"Candidate '{name}' receives a {fit_rating}/10 fit rating. The resume demonstrates strong alignment with "
            f"target requirements, highlighting core competencies in {matched_str}. The candidate's background "
            f"closely satisfies the job profile with minimal missing requirements."
        )
        recommendation = "RECOMMEND FOR IMMEDIATE INTERVIEW: Outstanding technical alignment."
    elif fit_rating >= 5:
        justification = (
            f"Candidate '{name}' receives a {fit_rating}/10 fit rating. Demonstrates moderate compatibility with "
            f"relevant skills in {matched_str}, but lacks key required technologies ({missing_str}). Suitable for secondary screening."
        )
        recommendation = "POTENTIAL INTERVIEW CANDIDATE: Conduct screening call to verify missing skills."
    else:
        justification = (
            f"Candidate '{name}' receives a {fit_rating}/10 fit rating. Significant skill gaps identified ({missing_str}). "
            f"The candidate's profile does not meet the core prerequisites outlined in the job description."
        )
        recommendation = "DO NOT SHORTLIST: Insufficient technical alignment for target role."

    return CandidateScreenResult(
        candidate_name=name,
        candidate_email=email,
        fit_rating_10=fit_rating,
        shortlist_status=shortlist_status,
        justification=justification,
        key_strengths=key_strengths,
        red_flags=red_flags,
        recommendation=recommendation,
        matched_skills=matched_skills,
        missing_skills=missing_skills,
        match_percentage=match_pct
    )
