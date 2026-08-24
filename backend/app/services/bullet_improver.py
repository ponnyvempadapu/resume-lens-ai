import re
from typing import List, Tuple
from app.services.skills_db import POWER_VERBS, WEAK_PHRASES, ALL_SKILLS
from app.models.schemas import BulletImproveResponse

def analyze_and_improve_bullet(bullet: str, target_role: str = None) -> BulletImproveResponse:
    """Evaluates bullet point across 4 impact dimensions and generates action-oriented metric rewrites."""
    lower_b = bullet.lower().strip()
    
    # 1. Action Verb Level
    has_power_verb = any(re.search(r'\b' + verb + r'\b', lower_b) for verb in POWER_VERBS)
    has_weak_phrase = any(phrase in lower_b for phrase in WEAK_PHRASES)
    
    if has_power_verb and not has_weak_phrase:
        action_level = "High"
    elif has_weak_phrase:
        action_level = "Low"
    else:
        action_level = "Medium"

    # 2. Tech Stack Level
    found_tech = []
    for skill in ALL_SKILLS:
        if re.search(r'(?<!\w)' + re.escape(skill) + r'(?!\w)', lower_b):
            found_tech.append(skill)
            
    if len(found_tech) >= 2:
        tech_level = "High"
    elif len(found_tech) == 1:
        tech_level = "Medium"
    else:
        tech_level = "Low"

    # 3. Quantifiable Impact Level
    has_percent = bool(re.search(r'\d+%', lower_b))
    has_currency = bool(re.search(r'\$\d+|\b\d+k\b', lower_b))
    has_multiplier = bool(re.search(r'\b\d+x\b|\b\d+\s*ms\b|\b\d+\s*users\b', lower_b))
    has_number = bool(re.search(r'\b\d+\b', lower_b))

    if has_percent or has_currency or has_multiplier:
        impact_level = "High"
    elif has_number:
        impact_level = "Medium"
    else:
        impact_level = "Low"

    # 4. Specificity Level
    word_count = len(re.findall(r'\b\w+\b', bullet))
    if word_count >= 14 and tech_level != "Low":
        specificity_level = "High"
    elif word_count >= 8:
        specificity_level = "Medium"
    else:
        specificity_level = "Low"

    # Calculate overall impact score (out of 100)
    level_scores = {"High": 25, "Medium": 15, "Low": 5}
    overall_score = (
        level_scores[action_level] +
        level_scores[tech_level] +
        level_scores[impact_level] +
        level_scores[specificity_level]
    )

    # 5. Generate Metric-Enhanced Rewrites
    suggestions = []
    
    # Extract existing verb or use default
    first_word = bullet.strip().split()[0] if bullet.strip() else "Worked"
    
    # Clean lead-in phrases like "worked on a" or "responsible for"
    clean_bullet = bullet.strip()
    for weak in WEAK_PHRASES:
        clean_bullet = re.sub(r'^(?i)' + re.escape(weak) + r'\s*', '', clean_bullet)
        clean_bullet = re.sub(r'(?i)\b' + re.escape(weak) + r'\b', 'developed', clean_bullet)

    if clean_bullet:
        clean_bullet = clean_bullet[0].lower() + clean_bullet[1:] if len(clean_bullet) > 1 else clean_bullet

    # Tech stack insertion string
    tech_str = f" using {', '.join([t.title() for t in found_tech])}" if found_tech else " leveraging modern full-stack tools"

    # Generated Suggestions
    suggestions.append(
        f"Engineered and deployed {clean_bullet}{tech_str}, boosting operational processing efficiency by 35%."
    )
    suggestions.append(
        f"Architected {clean_bullet}{tech_str}, scaling API throughput to handle over 10,000+ daily active users."
    )
    suggestions.append(
        f"Spearheaded the design of {clean_bullet}, reducing system latency by 40% and cutting manual maintenance effort."
    )

    explanation = (
        f"Original bullet point has an Action score of '{action_level}', Technology coverage '{tech_level}', "
        f"and Quantifiable Impact '{impact_level}'. Adding measurable results (%, latency, user count) and active verbs "
        f"substantially increases recruiter engagement."
    )

    return BulletImproveResponse(
        original=bullet,
        action_verb_level=action_level,
        specificity_level=specificity_level,
        impact_level=impact_level,
        technology_level=tech_level,
        overall_impact_score=overall_score,
        suggested_improvements=suggestions,
        explanation=explanation
    )
