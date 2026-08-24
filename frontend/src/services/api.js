import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

const client = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 35000,
});

export const uploadResumeFile = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await client.post('/api/resume/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const fetchDemoData = async () => {
  const response = await client.get('/api/resume/demo');
  return response.data;
};

export const analyzeResume = async (resumeText, fileName = "Uploaded_Resume.pdf") => {
  const response = await client.post('/api/resume/analyze', {
    resume_text: resumeText,
    file_name: fileName,
  });
  return response.data;
};

export const matchJobDescription = async (resumeText, jobDescription, targetRole = "Software Engineer") => {
  const response = await client.post('/api/job/match', {
    resume_text: resumeText,
    job_description: jobDescription,
    target_role: targetRole,
  });
  return response.data;
};

export const improveBulletPoint = async (bulletPoint, targetRole = null) => {
  const response = await client.post('/api/bullet/improve', {
    bullet_point: bulletPoint,
    target_role: targetRole,
  });
  return response.data;
};

export const compareResumes = async (v1Text, v2Text) => {
  const response = await client.post('/api/resume/compare', {
    resume_v1_text: v1Text,
    resume_v2_text: v2Text,
  });
  return response.data;
};

// Smart Candidate Screener API Endpoints
export const rateCandidate = async (candidateName, resumeText, jobDescription, targetRole = "Software Engineer") => {
  const response = await client.post('/api/screener/rate-candidate', {
    candidate_name: candidateName,
    resume_text: resumeText,
    job_description: jobDescription,
    target_role: targetRole,
  });
  return response.data;
};

export const shortlistCandidates = async (jobDescription, candidates, targetRole = "Software Engineer") => {
  const response = await client.post('/api/screener/shortlist', {
    job_description: jobDescription,
    target_role: targetRole,
    candidates: candidates,
  });
  return response.data;
};

export const fetchSampleCandidates = async () => {
  const response = await client.get('/api/screener/sample-candidates');
  return response.data;
};
