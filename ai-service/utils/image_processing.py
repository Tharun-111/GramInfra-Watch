import cv2
import numpy as np


def preprocess_image(image: np.ndarray, target_size: tuple = (640, 640)) -> np.ndarray:
    """Resize and normalize image for YOLO input."""
    resized = cv2.resize(image, target_size)
    return resized


def draw_detections(image: np.ndarray, bbox: list, label: str, color=(0, 255, 120)) -> np.ndarray:
    """Draw bounding box and label on image."""
    if len(bbox) < 4:
        return image
    x1, y1, x2, y2 = [int(v) for v in bbox]
    cv2.rectangle(image, (x1, y1), (x2, y2), color, 2)
    cv2.putText(image, label, (x1, y1 - 8),
                cv2.FONT_HERSHEY_SIMPLEX, 0.6, color, 2)
    return image


def encode_image_base64(image: np.ndarray) -> str:
    """Encode OpenCV image to base64 string."""
    import base64
    _, buffer = cv2.imencode('.jpg', image)
    return base64.b64encode(buffer).decode('utf-8')
