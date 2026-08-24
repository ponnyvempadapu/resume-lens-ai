import io
import re
from typing import Tuple, Dict, Any
from PyPDF2 import PdfReader
import docx

def clean_extracted_text(text: str) -> str:
    """Removes excessive whitespace and standardizes newlines."""
    if not text:
        return ""
    # Normalize newline sequences
    text = re.sub(r'\r\n|\r', '\n', text)
    # Remove unprintable control characters except line feeds and tabs
    text = re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f]', '', text)
    # Collapse 3+ newlines to double newline
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()

def extract_text_from_pdf(file_bytes: bytes) -> Tuple[str, int]:
    """Extracts text and page count from a PDF file using PyPDF2 with pdfplumber fallback."""
    text = ""
    page_count = 1
    
    try:
        reader = PdfReader(io.BytesIO(file_bytes))
        page_count = len(reader.pages)
        page_texts = []
        for page in reader.pages:
            t = page.extract_text()
            if t:
                page_texts.append(t)
        text = "\n".join(page_texts)
    except Exception:
        pass
    
    # Fallback to pdfplumber if text is empty or very short
    if len(text.strip()) < 50:
        try:
            import pdfplumber
            with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
                page_count = len(pdf.pages)
                plumber_texts = [p.extract_text() or "" for p in pdf.pages]
                text = "\n".join(plumber_texts)
        except Exception:
            pass
            
    cleaned_text = clean_extracted_text(text)
    return cleaned_text, max(page_count, 1)

def extract_text_from_docx(file_bytes: bytes) -> Tuple[str, int]:
    """Extracts text from a DOCX file using python-docx."""
    text = ""
    page_count = 1
    try:
        doc = docx.Document(io.BytesIO(file_bytes))
        paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
        # Also extract table text
        for table in doc.tables:
            for row in table.rows:
                row_text = " | ".join([cell.text.strip() for cell in row.cells if cell.text.strip()])
                if row_text:
                    paragraphs.append(row_text)
        text = "\n".join(paragraphs)
        # Approximate page count (~400 words per page)
        word_count = len(re.findall(r'\w+', text))
        page_count = max(1, round(word_count / 400.0))
    except Exception as e:
        raise ValueError(f"Could not parse DOCX file: {str(e)}")
        
    cleaned_text = clean_extracted_text(text)
    return cleaned_text, page_count

def parse_resume_file(file_bytes: bytes, filename: str) -> Dict[str, Any]:
    """Routes file parsing based on extension and returns metadata."""
    filename_lower = filename.lower()
    
    if filename_lower.endswith('.pdf'):
        extracted_text, page_count = extract_text_from_pdf(file_bytes)
        file_type = "PDF"
    elif filename_lower.endswith('.docx') or filename_lower.endswith('.doc'):
        extracted_text, page_count = extract_text_from_docx(file_bytes)
        file_type = "DOCX"
    elif filename_lower.endswith('.txt'):
        extracted_text = clean_extracted_text(file_bytes.decode('utf-8', errors='ignore'))
        page_count = max(1, round(len(extracted_text.split()) / 400.0))
        file_type = "TXT"
    else:
        raise ValueError("Unsupported file format. Please upload PDF, DOCX, or TXT files.")
        
    words = re.findall(r'\b\w+\b', extracted_text)
    word_count = len(words)
    
    if word_count < 20:
        raise ValueError("The uploaded document contains too little readable text. Please check if it is a scanned image or empty file.")
        
    return {
        "extracted_text": extracted_text,
        "word_count": word_count,
        "page_count": page_count,
        "file_type": file_type
    }
