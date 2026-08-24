import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import resume, analysis, job, bullet, screener

app = FastAPI(
    title="ResumeLens AI - Smart Resume Screener & Career Diagnostic Engine",
    description="Intelligent Resume Scanner, ATS Analyzer, LLM 1-10 Candidate Screener & Shortlist Platform.",
    version="1.1.0"
)

# CORS configuration
env_origins = os.getenv("ALLOWED_ORIGINS", "")
if env_origins:
    allowed_origins = [origin.strip() for origin in env_origins.split(",") if origin.strip()]
else:
    allowed_origins = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "*"
    ]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount routers
app.include_router(resume.router)
app.include_router(analysis.router)
app.include_router(job.router)
app.include_router(bullet.router)
app.include_router(screener.router)

@app.get("/")
def root():
    return {
        "status": "online",
        "system": "ResumeLens AI Smart Screener Engine",
        "version": "1.1.0",
        "docs": "/docs"
    }

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "ResumeLens AI Engine"}

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)
