from fastapi import APIRouter, HTTPException
from app.models.schemas import (
    BulletImproveRequest, BulletImproveResponse,
    CompareRequest, CompareResponse
)
from app.services.bullet_improver import analyze_and_improve_bullet
from app.services.analyzer import extract_skills_and_signals, analyze_power_verbs
from app.services.scoring import compute_resume_scores
from app.services.analyzer import detect_sections, calculate_readability
from app.services.ats_checker import check_ats_risks
from app.services.sample_data import SAMPLE_SOFTWARE_ENGINEER_RESUME, SAMPLE_RESUME_V2
from app.routers.resume import RESUME_STORAGE

router = APIRouter(prefix="/api", tags=["Impact Rewriter & Resume Comparison"])

@router.post("/bullet/improve", response_model=BulletImproveResponse)
async def improve_bullet_point(payload: BulletImproveRequest):
    """Analyzes a sentence or bullet point on 4 impact axes and suggests metric-backed improvements."""
    if not payload.bullet_point or len(payload.bullet_point.strip()) < 5:
        raise HTTPException(status_code=400, detail="Please enter a valid bullet point to analyze.")
        
    return analyze_and_improve_bullet(payload.bullet_point, payload.target_role)

@router.post("/resume/compare", response_model=CompareResponse)
async def compare_resume_versions(payload: CompareRequest):
    """Compares two resume versions (Resume V1 vs Resume V2) and outputs differential 'Career Delta' metrics."""
    # Resolve Text V1
    text_v1 = payload.resume_v1_text
    if not text_v1 and payload.resume_v1_id:
        if payload.resume_v1_id in RESUME_STORAGE:
            text_v1 = RESUME_STORAGE[payload.resume_v1_id]["extracted_text"]
        elif payload.resume_v1_id == "demo-alex-morgan":
            text_v1 = SAMPLE_SOFTWARE_ENGINEER_RESUME

    if not text_v1 or len(text_v1.strip()) < 20:
        text_v1 = SAMPLE_SOFTWARE_ENGINEER_RESUME

    # Resolve Text V2
    text_v2 = payload.resume_v2_text
    if not text_v2 and payload.resume_v2_id:
        if payload.resume_v2_id in RESUME_STORAGE:
            text_v2 = RESUME_STORAGE[payload.resume_v2_id]["extracted_text"]

    if not text_v2 or len(text_v2.strip()) < 20:
        text_v2 = SAMPLE_RESUME_V2

    # Extract metrics for V1
    skills_v1, _, _ = extract_skills_and_signals(text_v1)
    verbs_v1, power_ratio_v1, _ = analyze_power_verbs(text_v1)
    read_v1 = calculate_readability(text_v1)
    sec_v1 = detect_sections(text_v1)
    ats_r_v1 = check_ats_risks(text_v1, len(text_v1.split()), sec_v1, len(skills_v1), power_ratio_v1)
    scores_v1 = compute_resume_scores(text_v1, len(text_v1.split()), sec_v1, len(skills_v1), power_ratio_v1, read_v1, ats_r_v1)

    # Extract metrics for V2
    skills_v2, _, _ = extract_skills_and_signals(text_v2)
    verbs_v2, power_ratio_v2, _ = analyze_power_verbs(text_v2)
    read_v2 = calculate_readability(text_v2)
    sec_v2 = detect_sections(text_v2)
    ats_r_v2 = check_ats_risks(text_v2, len(text_v2.split()), sec_v2, len(skills_v2), power_ratio_v2)
    scores_v2 = compute_resume_scores(text_v2, len(text_v2.split()), sec_v2, len(skills_v2), power_ratio_v2, read_v2, ats_r_v2)

    # Compute deltas
    set_v1 = set(skills_v1)
    set_v2 = set(skills_v2)
    new_added = list(set_v2.difference(set_v1))
    removed = list(set_v1.difference(set_v2))

    overall_delta = scores_v2.overall_score - scores_v1.overall_score
    ats_delta = scores_v2.ats_score - scores_v1.ats_score
    skills_delta = scores_v2.skills_score - scores_v1.skills_score
    kw_delta_pct = scores_v2.keyword_score - scores_v1.keyword_score
    wc_delta = len(text_v2.split()) - len(text_v1.split())

    format_skill = lambda s: s.upper() if len(s) <= 4 else s.title()

    key_improvements = []
    if overall_delta > 0:
        key_improvements.append(f"Overall Resume Health Score increased by +{overall_delta} points ({scores_v1.overall_score} -> {scores_v2.overall_score}).")
    if ats_delta > 0:
        key_improvements.append(f"ATS Compatibility Score improved by +{ats_delta} points.")
    if new_added:
        key_improvements.append(f"Added {len(new_added)} new technical skills: {', '.join([format_skill(s) for s in new_added[:4]])}.")
    if power_ratio_v2 > power_ratio_v1:
        key_improvements.append(f"Action power verb density increased from {power_ratio_v1}% to {power_ratio_v2}%.")

    regressions = []
    if overall_delta < 0:
        regressions.append(f"Overall score decreased by {overall_delta} points.")
    if removed:
        regressions.append(f"Removed skills from V1: {', '.join([format_skill(s) for s in removed[:3]])}.")

    summary = (
        f"Version V2 exhibits a {overall_delta:+d} point overall health score shift compared to Version V1. "
        f"ATS compatibility moved by {ats_delta:+d} points with {len(new_added)} newly detected skills."
    )

    return CompareResponse(
        v1_score=scores_v1.overall_score,
        v2_score=scores_v2.overall_score,
        overall_delta=overall_delta,
        ats_delta=ats_delta,
        skills_delta=skills_delta,
        keyword_delta_pct=kw_delta_pct,
        word_count_delta=wc_delta,
        new_skills_added=[format_skill(s) for s in new_added],
        skills_removed=[format_skill(s) for s in removed],
        delta_summary=summary,
        key_improvements=key_improvements,
        regressions=regressions
    )
