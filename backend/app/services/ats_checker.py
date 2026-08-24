import re
from typing import List
from app.models.schemas import ATSRiskItem, SectionDetection

def check_ats_risks(
    text: str,
    word_count: int,
    sections: List[SectionDetection],
    skills_count: int,
    power_word_ratio: float
) -> List[ATSRiskItem]:
    """Scans document for ATS formatting, structure, and keyword risks."""
    risks = []
    lower_text = text.lower()

    # 1. Contact Information Check
    has_email = bool(re.search(r'[\w\.-]+@[\w\.-]+\.\w+', text))
    has_phone = bool(re.search(r'\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', text))
    if not has_email:
        risks.append(ATSRiskItem(
            title="Missing Clear Email Address",
            severity="HIGH",
            description="Automated ATS parsers could not detect a valid email address in the extracted text.",
            remediation="Ensure your email is in plain text near the top of your resume, not embedded inside a header image or graphic shape."
        ))
    if not has_phone:
        risks.append(ATSRiskItem(
            title="Phone Number Not Recognized",
            severity="MEDIUM",
            description="No standard phone number format was identified.",
            remediation="Add a standard formatted phone number (e.g. +1 (555) 019-2834) in your contact header."
        ))

    # 2. Section Heading Risks
    missing_critical = [s.name for s in sections if s.status == "MISSING" and s.name in ["Work Experience", "Education", "Technical Skills"]]
    if missing_critical:
        risks.append(ATSRiskItem(
            title=f"Missing Critical Section Headings: {', '.join(missing_critical)}",
            severity="HIGH",
            description="Essential ATS headings were not recognized with standard titles.",
            remediation="Use standard section titles like 'Work Experience', 'Education', and 'Skills' rather than creative aliases."
        ))

    # 3. Document Length Anomaly
    if word_count < 250:
        risks.append(ATSRiskItem(
            title="Resume Word Count Is Exceptionally Low",
            severity="HIGH",
            description=f"Total extracted word count is only {word_count} words. ATS systems may flag this as incomplete.",
            remediation="Elaborate on technical projects, key responsibilities, and relevant achievements to reach 400-800 words."
        ))
    elif word_count > 1100:
        risks.append(ATSRiskItem(
            title="Resume Word Count Exceeds Standard Length",
            severity="MEDIUM",
            description=f"Total word count is {word_count} words. Multi-page dense resumes increase recruiter fatigue.",
            remediation="Trim outdated experience and condense bullet points to keep page count focused."
        ))

    # 4. Low Keyword Density
    if skills_count < 4:
        risks.append(ATSRiskItem(
            title="Very Low Technical Keyword Density",
            severity="HIGH",
            description="Extracted fewer than 4 industry-standard technical skills.",
            remediation="Add a dedicated 'Technical Skills' section categorizing your languages, frameworks, databases, and tools."
        ))

    # 5. Excessive Special Character Noise
    special_char_count = len(re.findall(r'[^\w\s.,;:()\/\-\+\@]', text))
    if (special_char_count / max(1, len(text))) > 0.05:
        risks.append(ATSRiskItem(
            title="High Density of Non-Standard Symbols or Tables",
            severity="MEDIUM",
            description="Found custom graphics, unprintable glyphs, or heavy table formatting that can disrupt ATS text flows.",
            remediation="Replace complex multi-column tables, icon bullet points, and custom visual fonts with clean UTF-8 text."
        ))

    # 6. Low Action Verb Density
    if power_word_ratio < 50.0:
        risks.append(ATSRiskItem(
            title="High Proportion of Weak or Passive Language",
            severity="LOW",
            description=f"Action verb ratio is only {power_word_ratio}%. Passive language reduces ATS keyword weighting.",
            remediation="Begin bullet points with strong past-tense action verbs (e.g. Developed, Engineered, Optimized)."
        ))

    # Fallback clean signal if no high/medium risks found
    if not risks:
        risks.append(ATSRiskItem(
            title="No High ATS Structure Risks Detected",
            severity="LOW",
            description="Your document follows standard section hierarchy and readable text formatting.",
            remediation="Keep maintaining clean font choices and standard section headers."
        ))

    return risks
