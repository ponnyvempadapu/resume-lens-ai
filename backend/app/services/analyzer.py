import re
from typing import List, Dict, Any, Tuple
from app.services.skills_db import SKILL_TAXONOMY, ALL_SKILLS, POWER_VERBS, WEAK_PHRASES
from app.models.schemas import (
    SectionDetection, SkillSignal, StrengthWeaknessItem,
    RecruiterView30s, ReadinessChecklistItem
)

STANDARD_SECTIONS = {
    "Contact Information": [r"contact", r"email", r"phone", r"linkedin", r"github", r"location", r"address"],
    "Professional Summary": [r"summary", r"profile", r"objective", r"about me", r"professional summary"],
    "Work Experience": [r"experience", r"employment", r"work history", r"career history", r"professional experience"],
    "Education": [r"education", r"academic", r"qualification", r"university", r"degree", r"college"],
    "Technical Skills": [r"skills", r"technical skills", r"competencies", r"technologies", r"tools & technologies"],
    "Projects": [r"projects", r"personal projects", r"key projects", r"portfolio", r"capstone"],
    "Certifications & Awards": [r"certification", r"certifications", r"awards", r"achievements", r"honors", r"licenses"]
}

def detect_sections(text: str) -> List[SectionDetection]:
    """Identifies section headings in resume text."""
    lines = text.split('\n')
    sections_found = {}
    
    # Check lines for section keywords
    for idx, line in enumerate(lines):
        line_clean = line.strip().lower()
        if not line_clean or len(line_clean) > 50:
            continue
            
        for section_name, patterns in STANDARD_SECTIONS.items():
            if section_name in sections_found:
                continue
            for pat in patterns:
                # Match heading pattern (stand-alone line or ends with colon)
                if re.search(r'^\s*(' + pat + r')\s*:?$', line_clean) or re.search(r'^\s*\[?\s*(' + pat + r')\s*\]?\s*$', line_clean):
                    # Estimate section word count by scanning until next potential heading
                    next_lines = lines[idx+1:idx+35]
                    snippet = " ".join([l.strip() for l in next_lines if l.strip()])[:120]
                    word_cnt = len(" ".join(next_lines).split())
                    sections_found[section_name] = {
                        "detected": True,
                        "word_count": word_cnt,
                        "snippet": snippet
                    }
                    break

    # Also fallback search if not found as strict heading
    lower_text = text.lower()
    results = []
    for section_name, patterns in STANDARD_SECTIONS.items():
        if section_name in sections_found:
            results.append(SectionDetection(
                name=section_name,
                detected=True,
                status="OK" if sections_found[section_name]["word_count"] > 15 else "WARNING",
                word_count=sections_found[section_name]["word_count"],
                snippet=sections_found[section_name]["snippet"]
            ))
        else:
            # Check for loose presence
            loose_detected = any(re.search(r'\b' + pat + r'\b', lower_text) for pat in patterns)
            if loose_detected:
                results.append(SectionDetection(
                    name=section_name,
                    detected=True,
                    status="OK",
                    word_count=40,
                    snippet=f"Detected section content for {section_name}."
                ))
            else:
                results.append(SectionDetection(
                    name=section_name,
                    detected=False,
                    status="MISSING",
                    word_count=0,
                    snippet=None
                ))

    return results

def extract_skills_and_signals(text: str) -> Tuple[List[str], List[SkillSignal], Dict[str, int]]:
    """Extracts known skills, counts frequency, categories, and computes signal levels."""
    lower_text = text.lower()
    extracted = []
    signals = []
    category_counts = {}

    for cat_name, skill_list in SKILL_TAXONOMY.items():
        cat_count = 0
        for skill in skill_list:
            # Word boundary regex search for skill
            # Handle special characters like c++, c#, .net, react.js
            escaped_skill = re.escape(skill)
            pattern = r'(?<!\w)' + escaped_skill + r'(?!\w)'
            matches = re.findall(pattern, lower_text)
            freq = len(matches)
            
            if freq > 0:
                extracted.append(skill)
                cat_count += freq
                
                # Signal level based on frequency and prominence
                if freq >= 4:
                    level = "HIGH"
                elif freq >= 2:
                    level = "MEDIUM"
                else:
                    level = "LOW"

                placement = "Experience & Skills" if "experience" in lower_text else "Skills Section"
                
                # Display clean title case skill name
                display_skill = skill.upper() if len(skill) <= 4 and not skill.endswith('.js') else skill.title()
                if display_skill.lower() == "c++": display_skill = "C++"
                if display_skill.lower() == "c#": display_skill = "C#"
                if display_skill.lower() == "aws": display_skill = "AWS"
                if display_skill.lower() == "sql": display_skill = "SQL"
                if display_skill.lower() == "html": display_skill = "HTML"
                if display_skill.lower() == "css": display_skill = "CSS"
                
                signals.append(SkillSignal(
                    skill=display_skill,
                    frequency=freq,
                    level=level,
                    category=cat_name,
                    placement_found=placement
                ))
                
        if cat_count > 0:
            category_counts[cat_name] = cat_count

    # Sort signals by frequency
    signals.sort(key=lambda s: s.frequency, reverse=True)
    return list(set(extracted)), signals, category_counts

def analyze_power_verbs(text: str) -> Tuple[List[str], float, List[str]]:
    """Detects power verbs vs weak passive phrases."""
    words = re.findall(r'\b\w+\b', text.lower())
    found_power = []
    for verb in POWER_VERBS:
        count = len(re.findall(r'\b' + verb + r'\b', text.lower()))
        if count > 0:
            found_power.extend([verb.capitalize()] * count)

    found_weak = []
    for phrase in WEAK_PHRASES:
        if phrase in text.lower():
            found_weak.append(phrase.title())

    unique_power = list(set(found_power))
    total_verb_events = len(found_power) + len(found_weak)
    ratio = (len(found_power) / max(1, total_verb_events)) * 100.0 if total_verb_events > 0 else 70.0

    return unique_power, round(ratio, 1), list(set(found_weak))

def calculate_readability(text: str) -> Dict[str, Any]:
    """Calculates Flesch Reading Ease and basic statistics."""
    words = re.findall(r'\b\w+\b', text)
    sentences = [s for s in re.split(r'[.!?]+', text) if s.strip()]
    
    num_words = max(1, len(words))
    num_sentences = max(1, len(sentences))
    
    # Syllables estimation heuristic
    def count_syllables(word):
        word = word.lower()
        if len(word) <= 3: return 1
        word = re.sub(r'(?:[^laeiouy]es|ed|[^laeiouy]e)$', '', word)
        word = re.sub(r'^y', '', word)
        syllables = len(re.findall(r'[aeiouy]{1,2}', word))
        return max(1, syllables)

    total_syllables = sum(count_syllables(w) for w in words)
    avg_sentence_length = num_words / num_sentences
    avg_syllables_per_word = total_syllables / num_words

    # Flesch Reading Ease Formula
    flesch = 206.835 - (1.015 * avg_sentence_length) - (84.6 * avg_syllables_per_word)
    flesch_score = max(0, min(100, round(flesch)))

    if flesch_score >= 70:
        grade = "Very Clear / Easy to Read"
    elif flesch_score >= 50:
        grade = "Professional / Standard"
    else:
        grade = "Complex / Dense"

    return {
        "flesch_score": flesch_score,
        "grade_level": grade,
        "avg_sentence_length": round(avg_sentence_length, 1),
        "syllables_per_word": round(avg_syllables_per_word, 2),
        "sentence_count": num_sentences
    }

def classify_personality(text: str, category_counts: Dict[str, int], word_count: int) -> Tuple[str, str]:
    """Classifies career persona into one of four distinct diagnostic types."""
    has_projects = bool(re.search(r'\bprojects?\b', text.lower()))
    project_mentions = len(re.findall(r'\bproject\b', text.lower()))
    total_skills_found = sum(category_counts.values())

    if has_projects and project_mentions >= 3:
        return (
            "The Builder",
            "Strong focus on hands-on project creation, architecture, and end-to-end technical implementation."
        )

    if category_counts:
        max_cat_count = max(category_counts.values())
        if max_cat_count / max(1, total_skills_found) >= 0.55:
            top_cat = max(category_counts, key=category_counts.get)
            return (
                "The Specialist",
                f"Deep domain focus with high concentration in {top_cat} skills."
            )

    if len(category_counts.keys()) >= 4:
        return (
            "The Generalist",
            "Broad full-stack technology coverage with skills spanning multiple architecture layers."
        )

    if word_count < 450 or "university" in text.lower() or "gpa" in text.lower():
        return (
            "The Emerging Professional",
            "Solid academic and project foundation showcasing growth potential and foundational skills."
        )

    return (
        "The Builder",
        "Pragmatic software engineer with a balanced mix of technical delivery and practical project execution."
    )

def generate_recruiter_view(text: str, skills: List[str], power_word_ratio: float, word_count: int) -> RecruiterView30s:
    """Generates a concise 30-second recruiter impression summary."""
    top_skills_str = ", ".join([s.title() for s in skills[:4]]) if skills else "General technical skills"
    
    first_impression = f"Candidate presents a technical background with expertise highlighted in {top_skills_str}."
    
    standout_factors = []
    if len(skills) >= 8:
        standout_factors.append(f"Rich technical stack featuring {len(skills)} identified key technologies.")
    if power_word_ratio >= 75:
        standout_factors.append("Strong action-oriented language demonstrating proactive ownership.")
    if word_count >= 300 and word_count <= 800:
        standout_factors.append("Well-proportioned resume length suitable for quick 30-second parsing.")
    if not standout_factors:
        standout_factors.append("Clear structural organization with accessible section titles.")

    possible_concerns = []
    has_metrics = bool(re.search(r'\d+%', text) or re.search(r'\$\d+', text) or re.search(r'\b\d+x\b', text))
    if not has_metrics:
        possible_concerns.append("Limited quantified business metrics (e.g. %, $, numbers) in experience bullets.")
    if power_word_ratio < 60:
        possible_concerns.append("Contains passive phrasing ('worked on', 'responsible for') that dilutes impact.")
    if word_count < 300:
        possible_concerns.append("Resume is somewhat brief; consider elaborating on key technical contributions.")
    if not possible_concerns:
        possible_concerns.append("Ensure certifications and portfolio links are prominently updated.")

    summary_tag = "STRONG CANDIDATE" if (len(skills) >= 6 and has_metrics) else "MODERATE FIT - REQUIRES METRIC POLISH"

    return RecruiterView30s(
        first_impression=first_impression,
        standout_factors=standout_factors,
        possible_concerns=possible_concerns,
        summary_tag=summary_tag
    )

def generate_strengths_and_weaknesses(
    text: str,
    sections: List[SectionDetection],
    skills: List[str],
    power_word_ratio: float,
    weak_phrases: List[str]
) -> Tuple[List[StrengthWeaknessItem], List[StrengthWeaknessItem]]:
    """Generates detailed strength & weakness diagnostics."""
    strengths = []
    weaknesses = []

    # Strengths
    if len(skills) >= 8:
        strengths.append(StrengthWeaknessItem(
            type="STRENGTH",
            title="Comprehensive Technical Skill Coverage",
            description=f"Extracted {len(skills)} relevant technical skills across multiple categories.",
            why_it_matters="ATS systems and recruiters quickly scan for key technical matches in early filtering.",
            how_to_improve="Maintain skill categorizations (Languages, Frameworks, Cloud) for clean visual readability."
        ))

    has_metrics = bool(re.search(r'\d+%', text) or re.search(r'\$\d+', text) or re.search(r'\b\d+x\b', text))
    if has_metrics:
        strengths.append(StrengthWeaknessItem(
            type="STRENGTH",
            title="Quantified Experience & Metrics",
            description="Bullet points contain numerical indicators of performance and results.",
            why_it_matters="Data-backed achievements are 40% more memorable to hiring managers than generic task descriptions.",
            how_to_improve="Continue pairing technical tools with concrete impact metrics (e.g., 'reduced latency by 35%')."
        ))

    detected_section_names = [s.name for s in sections if s.detected]
    if len(detected_section_names) >= 5:
        strengths.append(StrengthWeaknessItem(
            type="STRENGTH",
            title="Robust Document Structure",
            description=f"Successfully identified {len(detected_section_names)} standard resume sections.",
            why_it_matters="Ensures automated ATS parsers accurately map your history without misfiling experience.",
            how_to_improve="Keep section titles simple and standard (e.g., 'Work Experience', 'Education')."
        ))

    # Weaknesses / Attention Needed
    if not has_metrics:
        weaknesses.append(StrengthWeaknessItem(
            type="WEAKNESS",
            title="Experience Bullet Points Lack Quantified Impact",
            description="Most experience descriptions outline daily responsibilities without measurable numbers.",
            why_it_matters="Recruiters cannot gauge scale, efficiency gains, or magnitude of business value added.",
            how_to_improve="Rewrite bullets to include numbers, percentages, user counts, or performance speedups."
        ))

    if weak_phrases:
        weaknesses.append(StrengthWeaknessItem(
            type="WEAKNESS",
            title="Presence of Passive Verb Phrases",
            description=f"Found passive phrases like: {', '.join(weak_phrases[:3])}.",
            why_it_matters="Passive phrasing makes your contributions sound indirect and low-ownership.",
            how_to_improve="Replace passive verbs with strong action verbs like 'Engineered', 'Optimized', or 'Spearheaded'."
        ))

    missing_sections = [s.name for s in sections if not s.detected]
    if missing_sections:
        weaknesses.append(StrengthWeaknessItem(
            type="WEAKNESS",
            title=f"Missing Standard Sections: {', '.join(missing_sections[:2])}",
            description="Certain expected sections could not be identified by structural scanner rules.",
            why_it_matters="ATS software may deduct structure points or fail to index your qualifications completely.",
            how_to_improve="Add explicit section headings using clean, standard typography."
        ))

    return strengths, weaknesses

def generate_readiness_checklist(
    text: str,
    sections: List[SectionDetection],
    skills: List[str],
    power_word_ratio: float
) -> List[ReadinessChecklistItem]:
    """Generates an interactive checklist tracking resume readiness."""
    has_contact = any(s.name == "Contact Information" and s.detected for s in sections) or ("@" in text)
    has_skills = len(skills) >= 5
    has_metrics = bool(re.search(r'\d+%', text) or re.search(r'\$\d+', text))
    has_linkedin = "linkedin.com" in text.lower() or "github.com" in text.lower()
    has_summary = any(s.name == "Professional Summary" and s.detected for s in sections)

    checklist = [
        ReadinessChecklistItem(
            id="chk_contact",
            label="Include Verified Contact Info & Email",
            category="Essentials",
            completed=has_contact,
            impact_score=15
        ),
        ReadinessChecklistItem(
            id="chk_skills",
            label="Add 5+ Standard Technical & Domain Skills",
            category="ATS Optimization",
            completed=has_skills,
            impact_score=20
        ),
        ReadinessChecklistItem(
            id="chk_metrics",
            label="Add Measurable Achievements (Percentages / Numbers)",
            category="Impact Polish",
            completed=has_metrics,
            impact_score=25
        ),
        ReadinessChecklistItem(
            id="chk_links",
            label="Include LinkedIn or GitHub Portfolio Links",
            category="Profile Identity",
            completed=has_linkedin,
            impact_score=15
        ),
        ReadinessChecklistItem(
            id="chk_verbs",
            label="Achieve >70% Action Power Verb Ratio",
            category="Language",
            completed=power_word_ratio >= 70,
            impact_score=15
        ),
        ReadinessChecklistItem(
            id="chk_summary",
            label="Add a Focused Professional Summary",
            category="Structure",
            completed=has_summary,
            impact_score=10
        )
    ]
    return checklist
