import uuid
from datetime import datetime
from fastapi import APIRouter, UploadFile, File, HTTPException, status
from app.models.schemas import ResumeUploadResponse, AnalyzeTextRequest
from app.services.parser import parse_resume_file
from app.services.sample_data import (
    SAMPLE_SOFTWARE_ENGINEER_RESUME,
    SAMPLE_SOFTWARE_ENGINEER_JD,
    SAMPLE_DATA_ANALYST_JD,
    SAMPLE_RESUME_V2
)

router = APIRouter(prefix="/api/resume", tags=["Resume Upload & Demo"])

# In-memory storage for uploaded resumes
RESUME_STORAGE = {}

@router.post("/upload", response_model=ResumeUploadResponse)
async def upload_resume(file: UploadFile = File(...)):
    """Uploads a PDF, DOCX, or TXT resume file, extracts text, and returns parsing metadata."""
    if not file.filename:
        raise HTTPException(status_code=400, detail="Filename missing in upload request.")

    try:
        contents = await file.read()
        parsed_data = parse_resume_file(contents, file.filename)
        
        resume_id = str(uuid.uuid4())
        created_at = datetime.utcnow().isoformat()
        
        stored_item = {
            "resume_id": resume_id,
            "file_name": file.filename,
            "file_type": parsed_data["file_type"],
            "word_count": parsed_data["word_count"],
            "page_count": parsed_data["page_count"],
            "extracted_text": parsed_data["extracted_text"],
            "created_at": created_at
        }
        
        RESUME_STORAGE[resume_id] = stored_item
        
        return ResumeUploadResponse(**stored_item)
    except ValueError as ve:
        raise HTTPException(status_code=400, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to process uploaded file: {str(e)}")

@router.post("/analyze-text")
async def create_text_resume(payload: AnalyzeTextRequest):
    """Creates a resume entry directly from pasted raw text."""
    if not payload.resume_text or len(payload.resume_text.strip()) < 20:
        raise HTTPException(status_code=400, detail="Pasted resume text is too short.")
        
    resume_id = str(uuid.uuid4())
    text = payload.resume_text.strip()
    words = text.split()
    word_count = len(words)
    page_count = max(1, round(word_count / 400.0))
    created_at = datetime.utcnow().isoformat()
    
    stored_item = {
        "resume_id": resume_id,
        "file_name": payload.file_name or "Pasted_Resume.txt",
        "file_type": "TXT",
        "word_count": word_count,
        "page_count": page_count,
        "extracted_text": text,
        "created_at": created_at
    }
    RESUME_STORAGE[resume_id] = stored_item
    return stored_item

@router.get("/demo")
async def get_demo_resume():
    """Returns sample demo resume and preset job descriptions for 1-click testing."""
    resume_id = "demo-alex-morgan"
    stored_item = {
        "resume_id": resume_id,
        "file_name": "Alex_Morgan_Senior_FullStack_Resume.pdf",
        "file_type": "PDF",
        "word_count": len(SAMPLE_SOFTWARE_ENGINEER_RESUME.split()),
        "page_count": 1,
        "extracted_text": SAMPLE_SOFTWARE_ENGINEER_RESUME,
        "created_at": datetime.utcnow().isoformat()
    }
    RESUME_STORAGE[resume_id] = stored_item
    
    return {
        "demo_resume": stored_item,
        "sample_jds": {
            "software_engineer": SAMPLE_SOFTWARE_ENGINEER_JD,
            "data_analyst": SAMPLE_DATA_ANALYST_JD
        },
        "sample_resume_v2": SAMPLE_RESUME_V2
    }

@router.get("/{resume_id}")
async def get_resume_by_id(resume_id: str):
    """Retrieves stored raw resume by ID."""
    if resume_id == "demo-alex-morgan":
        return await get_demo_resume()
    if resume_id not in RESUME_STORAGE:
        raise HTTPException(status_code=404, detail="Resume ID not found.")
    return RESUME_STORAGE[resume_id]
