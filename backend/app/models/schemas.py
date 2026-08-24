from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class ResumeUploadResponse(BaseModel):
    resume_id: str
    file_name: str
    file_type: str
    word_count: int
    page_count: int
    extracted_text: str
    created_at: str

class SectionDetection(BaseModel):
    name: str
    detected: bool
    status: str  # "OK", "WARNING", "MISSING"
    word_count: int
    snippet: Optional[str] = None

class ScoreBreakdown(BaseModel):
    overall_score: int
    ats_score: int
    skills_score: int
    readability_score: int
    keyword_score: int
    structure_score: int
    experience_score: int
    breakdown_logic: Dict[str, str]

class SkillSignal(BaseModel):
    skill: str
    frequency: int
    level: str  # "HIGH", "MEDIUM", "LOW"
    category: str
    placement_found: str

class ATSRiskItem(BaseModel):
    title: str
    severity: str  # "HIGH", "MEDIUM", "LOW"
    description: str
    remediation: str

class StrengthWeaknessItem(BaseModel):
    type: str  # "STRENGTH" or "WEAKNESS"
    title: str
    description: str
    why_it_matters: str
    how_to_improve: Optional[str] = None

class RecruiterView30s(BaseModel):
    first_impression: str
    standout_factors: List[str]
    possible_concerns: List[str]
    summary_tag: str

class ReadinessChecklistItem(BaseModel):
    id: str
    label: str
    category: str
    completed: bool
    impact_score: int

class ResumeAnalysisResponse(BaseModel):
    resume_id: str
    file_name: str
    word_count: int
    page_count: int
    personality: str
    personality_description: str
    scores: ScoreBreakdown
    sections: List[SectionDetection]
    extracted_skills: List[str]
    skill_signals: List[SkillSignal]
    power_words: List[str]
    power_word_ratio: float
    weak_phrases: List[str]
    ats_risks: List[ATSRiskItem]
    strengths: List[StrengthWeaknessItem]
    weaknesses: List[StrengthWeaknessItem]
    recruiter_view: RecruiterView30s
    readiness_checklist: List[ReadinessChecklistItem]
    readability: Dict[str, Any]
    extracted_text: str

class AnalyzeTextRequest(BaseModel):
    resume_text: str
    file_name: Optional[str] = "Pasted_Resume.txt"

class JobMatchRequest(BaseModel):
    resume_id: Optional[str] = None
    resume_text: Optional[str] = None
    job_description: str
    target_role: Optional[str] = "Software Engineer"

class SkillGapStep(BaseModel):
    missing_skill: str
    category: str
    suggested_learning: str
    portfolio_project: str

class JobMatchResponse(BaseModel):
    similarity_score: float
    match_percentage: int
    matched_skills: List[str]
    missing_skills: List[str]
    key_job_keywords: List[str]
    skill_signals: List[SkillSignal]
    skill_gap_roadmap: List[SkillGapStep]

class BulletImproveRequest(BaseModel):
    bullet_point: str
    target_role: Optional[str] = None

class BulletImproveResponse(BaseModel):
    original: str
    action_verb_level: str
    specificity_level: str
    impact_level: str
    technology_level: str
    overall_impact_score: int
    suggested_improvements: List[str]
    explanation: str

class CompareRequest(BaseModel):
    resume_v1_text: Optional[str] = None
    resume_v1_id: Optional[str] = None
    resume_v2_text: Optional[str] = None
    resume_v2_id: Optional[str] = None

class CompareResponse(BaseModel):
    v1_score: int
    v2_score: int
    overall_delta: int
    ats_delta: int
    skills_delta: int
    keyword_delta_pct: int
    word_count_delta: int
    new_skills_added: List[str]
    skills_removed: List[str]
    delta_summary: str
    key_improvements: List[str]
    regressions: List[str]

# --- SMART CANDIDATE SCREENER & 1-10 LLM RATING SCHEMAS ---

class CandidateScreenRequest(BaseModel):
    candidate_name: str
    candidate_email: Optional[str] = None
    resume_text: str
    job_description: str
    target_role: Optional[str] = "Software Engineer"

class CandidateScreenResult(BaseModel):
    candidate_name: str
    candidate_email: Optional[str] = None
    fit_rating_10: int  # 1 to 10 scale
    shortlist_status: str  # "SHORTLISTED", "POTENTIAL FIT", "NOT SHORTLISTED"
    justification: str
    key_strengths: List[str]
    red_flags: List[str]
    recommendation: str
    matched_skills: List[str]
    missing_skills: List[str]
    match_percentage: int

class ShortlistRequest(BaseModel):
    job_description: str
    target_role: Optional[str] = "Software Engineer"
    candidates: List[CandidateScreenRequest]

class ShortlistResponse(BaseModel):
    job_title: str
    total_candidates_screened: int
    shortlisted_count: int
    candidates: List[CandidateScreenResult]
