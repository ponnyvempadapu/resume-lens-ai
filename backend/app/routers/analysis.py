from fastapi import APIRouter, HTTPException
from app.models.schemas import ResumeAnalysisResponse, AnalyzeTextRequest
from app.routers.resume import RESUME_STORAGE
from app.services.analyzer import (
    detect_sections,
    extract_skills_and_signals,
    analyze_power_verbs,
    calculate_readability,
    classify_personality,
    generate_recruiter_view,
    generate_strengths_and_weaknesses,
    generate_readiness_checklist
)
from app.services.ats_checker import check_ats_risks
from app.services.scoring import compute_resume_scores
from app.services.sample_data import SAMPLE_SOFTWARE_ENGINEER_RESUME

router = APIRouter(prefix="/api/resume", tags=["Resume Analysis"])

def run_full_diagnostic(resume_id: str, file_name: str, text: str, word_count: int, page_count: int) -> ResumeAnalysisResponse:
    """Executes full Career Diagnostic Lab pipeline on resume text."""
    # 1. Section Detection
    sections = detect_sections(text)

    # 2. Skill Extraction & Signal Heatmap
    extracted_skills, skill_signals, category_counts = extract_skills_and_signals(text)

    # 3. Power Verbs & Weak Phrases
    power_words, power_word_ratio, weak_phrases = analyze_power_verbs(text)

    # 4. Readability Analysis
    readability_dict = calculate_readability(text)

    # 5. ATS Risk Scanning
    ats_risks = check_ats_risks(text, word_count, sections, len(extracted_skills), power_word_ratio)

    # 6. Personality Classification
    persona, persona_desc = classify_personality(text, category_counts, word_count)

    # 7. 30-Second Recruiter View
    recruiter_view = generate_recruiter_view(text, extracted_skills, power_word_ratio, word_count)

    # 8. Strengths & Weaknesses
    strengths, weaknesses = generate_strengths_and_weaknesses(text, sections, extracted_skills, power_word_ratio, weak_phrases)

    # 9. Readiness Checklist
    readiness_checklist = generate_readiness_checklist(text, sections, extracted_skills, power_word_ratio)

    # 10. Multi-dimensional Scoring
    scores = compute_resume_scores(text, word_count, sections, len(extracted_skills), power_word_ratio, readability_dict, ats_risks)

    return ResumeAnalysisResponse(
        resume_id=resume_id,
        file_name=file_name,
        word_count=word_count,
        page_count=page_count,
        personality=persona,
        personality_description=persona_desc,
        scores=scores,
        sections=sections,
        extracted_skills=extracted_skills,
        skill_signals=skill_signals,
        power_words=power_words,
        power_word_ratio=power_word_ratio,
        weak_phrases=weak_phrases,
        ats_risks=ats_risks,
        strengths=strengths,
        weaknesses=weaknesses,
        recruiter_view=recruiter_view,
        readiness_checklist=readiness_checklist,
        readability=readability_dict,
        extracted_text=text
    )

@router.post("/analyze", response_model=ResumeAnalysisResponse)
async def analyze_resume_endpoint(payload: AnalyzeTextRequest):
    """Performs comprehensive diagnostic analysis on a resume by text or resume_id."""
    text = payload.resume_text
    file_name = payload.file_name or "Resume_Analysis.txt"
    resume_id = "analysis-" + file_name
    
    if not text or len(text.strip()) < 20:
        # Fallback to demo resume if text empty
        text = SAMPLE_SOFTWARE_ENGINEER_RESUME
        file_name = "Alex_Morgan_Demo_Resume.pdf"
        resume_id = "demo-alex-morgan"

    words = text.split()
    word_count = len(words)
    page_count = max(1, round(word_count / 400.0))

    return run_full_diagnostic(resume_id, file_name, text, word_count, page_count)

@router.get("/{resume_id}/analysis", response_model=ResumeAnalysisResponse)
async def get_analysis_by_id(resume_id: str):
    """Retrieves or executes diagnostic analysis for stored resume ID."""
    if resume_id == "demo-alex-morgan":
        text = SAMPLE_SOFTWARE_ENGINEER_RESUME
        return run_full_diagnostic("demo-alex-morgan", "Alex_Morgan_Demo_Resume.pdf", text, len(text.split()), 1)

    if resume_id not in RESUME_STORAGE:
        raise HTTPException(status_code=404, detail="Resume ID not found for analysis.")

    item = RESUME_STORAGE[resume_id]
    return run_full_diagnostic(
        item["resume_id"],
        item["file_name"],
        item["extracted_text"],
        item["word_count"],
        item["page_count"]
    )
