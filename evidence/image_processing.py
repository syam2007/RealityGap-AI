from pathlib import Path
from PIL import Image
import cv2

# Configuration
ALLOWED_FORMATS = ["JPEG", "PNG"]
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB


# Function 1: Validate uploaded images
def validate_image(file_path):

    path = Path(file_path)

    # Check whether file exists
    if not path.is_file():
        return {
            "success": False,
            "error": "File not found"
        }

    try:
        # Check file size
        if path.stat().st_size > MAX_FILE_SIZE:
            return {
                "success": False,
                "error": "Image size exceeds 5 MB"
            }

        # Check image validity and format
        with Image.open(path) as img:

            image_format = img.format

            if image_format not in ALLOWED_FORMATS:
                return {
                    "success": False,
                    "error": "Only JPG and PNG images are supported"
                }

            img.verify()

        return {
            "success": True,
            "format": image_format,
            "message": "Image is valid"
        }

    except Exception:
        return {
            "success": False,
            "error": "Invalid or corrupted image"
        }


# Function 2: Resize uploaded images
def resize_image(file_path, max_width=1024, max_height=1024):

    path = Path(file_path)

    if not path.is_file():
        return {
            "success": False,
            "error": "File not found"
        }

    try:
        with Image.open(path) as img:

            original_size = img.size

            # Resize while maintaining aspect ratio
            img.thumbnail((max_width, max_height))

            # Create a separate output file
            output_path = path.with_name(
                path.stem + "_resized" + path.suffix
            )

            # Convert unsupported modes when saving JPEG
            if img.mode not in ("RGB", "L") and img.format == "JPEG":
                img = img.convert("RGB")

            img.save(output_path)

            return {
                "success": True,
                "original_size": original_size,
                "new_size": img.size,
                "output_path": str(output_path),
                "message": "Image resized successfully"
            }

    except Exception as error:
        return {
            "success": False,
            "error": str(error)
        }


# Function 3: Extract image metadata
def extract_image_metadata(file_path):

    path = Path(file_path)

    if not path.is_file():
        return {
            "success": False,
            "error": "File not found"
        }

    try:
        with Image.open(path) as img:

            metadata = {
                "format": img.format,
                "width": img.width,
                "height": img.height,
                "mode": img.mode
            }

            # Extract available EXIF information
            exif_data = img.getexif()

            metadata["has_exif"] = bool(exif_data)

            # Capture date, if available
            metadata["capture_date"] = exif_data.get(36867)

            return {
                "success": True,
                "metadata": metadata,
                "message": "Image metadata extracted successfully"
            }

    except Exception as error:
        return {
            "success": False,
            "error": str(error)
        }


# Function 4: Perform basic image analysis
def analyze_image(file_path):

    path = Path(file_path)

    if not path.is_file():
        return {
            "success": False,
            "error": "File not found"
        }

    try:
        # Read image using OpenCV
        image = cv2.imread(str(path))

        if image is None:
            return {
                "success": False,
                "error": "Unable to read image"
            }

        # Get image dimensions
        height, width = image.shape[:2]

        # Convert image to grayscale
        gray_image = cv2.cvtColor(
            image,
            cv2.COLOR_BGR2GRAY
        )

        # Calculate average brightness
        brightness = cv2.mean(gray_image)[0]

        # Classify brightness
        if brightness < 50:
            condition = "Dark"
        elif brightness > 200:
            condition = "Bright"
        else:
            condition = "Normal"

        return {
            "success": True,
            "width": width,
            "height": height,
            "brightness": round(brightness, 2),
            "condition": condition,
            "message": "Image analysis completed successfully"
        }

    except Exception as error:
        return {
            "success": False,
            "error": str(error)
        }
    