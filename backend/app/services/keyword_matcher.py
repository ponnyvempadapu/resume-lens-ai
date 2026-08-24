import re
from typing import List, Dict, Any, Tuple
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from app.services.skills_db import SKILL_TAXONOMY, ALL_SKILLS, SKILL_LEARNING_PATHS, DEFAULT_GAP_TEMPLATE
from app.models.schemas import SkillSignal, SkillGapStep, JobMatchResponse

def extract_job_skills(jd_text: str) -> List[str]:
    """Extracts known skills present in the job description."""
    lower_jd = jd_text.lower()
    found = []
    for cat_name, skill_list in SKILL_TAXONOMY.items():
        for skill in skill_list:
            escaped = re.escape(skill)
            if re.search(r'(?<!\w)' + escaped + r'(?!\w)', lower_jd):
                found.append(skill)
    return list(set(found))

def match_resume_to_job(resume_text: str, jd_text: str) -> JobMatchResponse:
    """Calculates TF-IDF cosine similarity, matched vs missing skills, and skill gap roadmaps."""
    
    # Clean text inputs
    clean_resume = re.sub(r'[^\w\s]', ' ', resume_text.lower())
    clean_jd = re.sub(r'[^\w\s]', ' ', jd_text.lower())

    # 1. TF-IDF Cosine Similarity calculation
    vectorizer = TfidfVectorizer(stop_words='english', ngram_range=(1, 2))
    try:
        tfidf_matrix = vectorizer.fit_transform([clean_resume, clean_jd])
        similarity_val = float(cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0])
    except Exception:
        similarity_val = 0.55

    match_pct = max(15, min(98, round(similarity_val * 100)))

    # 2. Skill extraction comparison
    resume_skills = set()
    lower_res = resume_text.lower()
    for cat_name, skill_list in SKILL_TAXONOMY.items():
        for skill in skill_list:
            if re.search(r'(?<!\w)' + re.escape(skill) + r'(?!\w)', lower_res):
                resume_skills.add(skill)

    jd_skills = set(extract_job_skills(jd_text))
    if not jd_skills:
        # Fallback keyword extraction from JD
        words = re.findall(r'\b[a-zA-Z]{3,}\b', clean_jd)
        from collections import Counter
        common = [w for w, c in Counter(words).most_common(12) if w not in ['and','for','the','with','that','this','will','have']]
        jd_skills = set(common[:6])

    matched = list(resume_skills.intersection(jd_skills))
    missing = list(jd_skills.difference(resume_skills))

    # Format skill display titles
    def format_skill(s):
        if len(s) <= 4 and not s.endswith('.js'): return s.upper()
        if s == "c++": return "C++"
        if s == "c#": return "C#"
        if s == "aws": return "AWS"
        if s == "sql": return "SQL"
        return s.title()

    matched_formatted = [format_skill(s) for s in matched]
    missing_formatted = [format_skill(s) for s in missing]

    # 3. Keyword Signals Generation
    skill_signals = []

    # High signal = Matched skills with high frequency in JD & Resume
    for s in matched:
        freq_res = len(re.findall(r'(?<!\w)' + re.escape(s) + r'(?!\w)', lower_res))
        skill_signals.append(SkillSignal(
            skill=format_skill(s),
            frequency=freq_res,
            level="HIGH" if freq_res >= 2 else "MEDIUM",
            category="Matched Target Skill",
            placement_found="Present in Resume"
        ))

    # Low / Missing signal = Skills required by JD but missing in Resume
    for s in missing:
        skill_signals.append(SkillSignal(
            skill=format_skill(s),
            frequency=0,
            level="LOW",
            category="Missing Job Requirement",
            placement_found="Not Found in Resume"
        ))

    # 4. Skill Gap Roadmap Generation
    roadmap = []
    for miss_skill in missing[:5]:
        key_lookup = miss_skill.lower()
        if key_lookup in SKILL_LEARNING_PATHS:
            info = SKILL_LEARNING_PATHS[key_lookup]
            roadmap.append(SkillGapStep(
                missing_skill=format_skill(miss_skill),
                category=info["category"],
                suggested_learning=info["suggested_learning"],
                portfolio_project=info["portfolio_project"]
            ))
        else:
            roadmap.append(SkillGapStep(
                missing_skill=format_skill(miss_skill),
                category=DEFAULT_GAP_TEMPLATE["category"],
                suggested_learning=f"Study core fundamentals, syntax, and architectural patterns of {format_skill(miss_skill)}.",
                portfolio_project=f"Build a target project or microservice incorporating {format_skill(miss_skill)} with unit tests."
            ))

    return JobMatchResponse(
        similarity_score=round(similarity_val, 2),
        match_percentage=match_pct,
        matched_skills=matched_formatted,
        missing_skills=missing_formatted,
        key_job_keywords=[format_skill(s) for s in list(jd_skills)[:10]],
        skill_signals=skill_signals,
        skill_gap_roadmap=roadmap
    )
