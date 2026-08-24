from fastapi import APIRouter, HTTPException
from app.models.schemas import JobMatchRequest, JobMatchResponse
from app.routers.resume import RESUME_STORAGE
from app.services.keyword_matcher import match_resume_to_job
from app.services.sample_data import SAMPLE_SOFTWARE_ENGINEER_RESUME

router = APIRouter(prefix="/api/job", tags=["Job Description Matching"])

@router.post("/match", response_model=JobMatchResponse)
async def match_job_description(payload: JobMatchRequest):
    """Compares a resume against a target job description and generates TF-IDF similarity and skill gap roadmaps."""
    resume_text = payload.resume_text
    
    if not resume_text and payload.resume_id:
        if payload.resume_id == "demo-alex-morgan":
            resume_text = SAMPLE_SOFTWARE_ENGINEER_RESUME
        elif payload.resume_id in RESUME_STORAGE:
            resume_text = RESUME_STORAGE[payload.resume_id]["extracted_text"]
            
    if not resume_text or len(resume_text.strip()) < 20:
        resume_text = SAMPLE_SOFTWARE_ENGINEER_RESUME

    if not payload.job_description or len(payload.job_description.strip()) < 15:
        raise HTTPException(status_code=400, detail="Please provide a valid target job description.")

    return match_resume_to_job(resume_text, payload.job_description)
