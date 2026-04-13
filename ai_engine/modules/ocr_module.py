import cv2
import pytesseract
import numpy as np

# If error occurs, uncomment below line
# pytesseract.pytesseract.tesseract_cmd = "/usr/bin/tesseract"


def crop_center(image):
    h, w = image.shape

    # Crop center region (focus on time circle)
    cropped = image[int(h*0.3):int(h*0.7), int(w*0.2):int(w*0.8)]

    return cropped


def preprocess_image(uploaded_file):
    file_bytes = np.asarray(bytearray(uploaded_file.read()), dtype=np.uint8)
    img = cv2.imdecode(file_bytes, 1)

    # Resize for better OCR
    img = cv2.resize(img, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # Crop only important part
    cropped = crop_center(gray)

    # Threshold for clarity
    _, thresh = cv2.threshold(cropped, 150, 255, cv2.THRESH_BINARY)

    return thresh


def extract_text(image):
    custom_config = r'--oem 3 --psm 11'
    text = pytesseract.image_to_string(image, config=custom_config)
    return text