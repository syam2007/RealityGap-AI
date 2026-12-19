from pathlib import Path
import pymupdf

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB


def extract_text_from_pdf(file_path):
    path = Path(file_path)

    # Check whether the file exists
    if not path.is_file():
        return {
            "success": False,
            "error": "File not found"
        }

    # Check whether the file is a PDF
    if path.suffix.lower() != ".pdf":
        return {
            "success": False,
            "error": "Only PDF files are supported"
        }

    # Check PDF file size
    file_size = path.stat().st_size

    if file_size > MAX_FILE_SIZE:
        return {
            "success": False,
            "error": "PDF file size exceeds the 10 MB limit"
        }

    # Extract text from the PDF
    try:
        with pymupdf.open(path) as doc:
            pages_text = []

            for page in doc:
                text = page.get_text("text")
                pages_text.append(text)

            full_text = "\n".join(pages_text).strip()

            return {
                "success": True,
                "text": " ".join(full_text.split()),
                "total_pages": len(doc),
                "needs_ocr": not bool(full_text)
            }

    except Exception as error:
        return {
            "success": False,
            "error": f"Could not read PDF: {error}"
        }