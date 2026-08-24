from typing import List, Dict, Any
from app.models.schemas import ScoreBreakdown, SectionDetection, ATSRiskItem

def compute_resume_scores(
    text: str,
    word_count: int,
    sections: List[SectionDetection],
    skills_count: int,
    power_word_ratio: float,
    readability_dict: Dict[str, Any],
    ats_risks: List[ATSRiskItem]
) -> ScoreBreakdown:
    """Computes transparent multi-dimensional resume scores based on documented logic."""
    
    # 1. Structure Score (100 max)
    detected_count = sum(1 for s in sections if s.detected)
    total_sections = len(sections)
    structure_score = min(100, round((detected_count / max(1, total_sections)) * 100))

    # 2. ATS Score (100 max)
    high_risks = sum(1 for r in ats_risks if r.severity == "HIGH")
    med_risks = sum(1 for r in ats_risks if r.severity == "MEDIUM")
    ats_penalty = (high_risks * 18) + (med_risks * 8)
    ats_score = max(30, min(100, 100 - ats_penalty))

    # 3. Skills Score (100 max)
    # 10+ skills = 100 score benchmark
    skills_score = max(25, min(100, round((skills_count / 10.0) * 100)))

    # 4. Readability Score (100 max)
    flesch = readability_dict.get("flesch_score", 65)
    # Ideal range for technical resume is 50-75 Flesch score
    if 50 <= flesch <= 75:
        readability_score = 90
    elif 40 <= flesch < 50 or 75 < flesch <= 85:
        readability_score = 80
    else:
        readability_score = max(40, flesch)

    # 5. Keyword Score (100 max)
    # Based on power word ratio and keyword density
    kw_base = (power_word_ratio * 0.6) + (min(1.0, skills_count / 8.0) * 40.0)
    keyword_score = max(30, min(100, round(kw_base)))

    # 6. Experience & Impact Score (100 max)
    import re
    has_metrics = len(re.findall(r'\d+%', text)) + len(re.findall(r'\$\d+', text)) + len(re.findall(r'\b\d+x\b', text))
    impact_score = min(100, 50 + (has_metrics * 12) + round(power_word_ratio * 0.3))

    # Overall Score Weighted Combination
    overall = (
        (ats_score * 0.25) +
        (skills_score * 0.25) +
        (readability_score * 0.15) +
        (keyword_score * 0.15) +
        (structure_score * 0.10) +
        (impact_score * 0.10)
    )
    overall_score = max(10, min(100, round(overall)))

    logic_breakdown = {
        "overall": "Weighted aggregate of ATS (25%), Skills (25%), Readability (15%), Keyword Signal (15%), Structure (10%), and Impact Metrics (10%).",
        "ats": f"Base 100 minus severity penalties (-18 per High risk, -8 per Medium risk). Current penalty: -{ats_penalty}.",
        "skills": f"Evaluates extracted skills against 10+ technology benchmark. Found: {skills_count} skills.",
        "readability": f"Flesch Reading Ease Index evaluated against professional standard (Target: 50-75). Current Flesch: {flesch}.",
        "keyword": f"Combines action verb density ({power_word_ratio}%) and tech keyword diversity.",
        "structure": f"Proportion of standard section headers detected ({detected_count}/{total_sections} sections).",
        "experience": f"Scored on action power verb ratio and presence of quantified numerical metrics."
    }

    return ScoreBreakdown(
        overall_score=overall_score,
        ats_score=ats_score,
        skills_score=skills_score,
        readability_score=readability_score,
        keyword_score=keyword_score,
        structure_score=structure_score,
        experience_score=impact_score,
        breakdown_logic=logic_breakdown
    )
