import numpy as np
import cv2

CLASS_MAP = {
    0: "Pothole",
    1: "Road Crack",
    2: "Structural Damage",
    3: "Water Leak",
    4: "Surface Wear",
}

SEVERITY_RULES = {
    "Pothole":           lambda c: "Critical" if c > 0.92 else "High" if c > 0.78 else "Medium",
    "Road Crack":        lambda c: "High"     if c > 0.85 else "Medium",
    "Structural Damage": lambda c: "Critical",
    "Water Leak":        lambda c: "High",
    "Surface Wear":      lambda c: "Low",
}

URGENCY = {
    "Critical": "Immediate (within 2 hours)",
    "High":     "Within 48 hours",
    "Medium":   "Within 1 week",
    "Low":      "Within 1 month",
}

RECOMMENDATIONS = {
    "Pothole":           ["Apply cold-patch immediately", "Schedule hot-asphalt permanent repair", "Place safety cones"],
    "Road Crack":        ["Apply rubberized crack sealant", "Monitor weekly for widening", "Schedule resurfacing in next cycle"],
    "Structural Damage": ["CLOSE TO TRAFFIC IMMEDIATELY", "Emergency structural assessment required", "Notify Infrastructure Dept within 2 hours"],
    "Water Leak":        ["Isolate water supply to section", "Deploy emergency repair crew", "Notify Water Dept immediately"],
    "Surface Wear":      ["Schedule routine resurfacing", "Apply surface treatment", "Monitor for progression"],
}


class YOLODetector:
    def __init__(self, weights_path: str = "models/weights/best.pt"):
        self.model = None
        try:
            from ultralytics import YOLO
            self.model = YOLO(weights_path)
            print("YOLOv8 model loaded successfully")
        except Exception as e:
            print(f"YOLOv8 not loaded (running in simulation mode): {e}")

    def detect(self, image: np.ndarray) -> dict:
        if self.model is not None:
            return self._run_yolo(image)
        return self._simulate(image)

    def _run_yolo(self, image: np.ndarray) -> dict:
        results = self.model(image, verbose=False)[0]
        if len(results.boxes) == 0:
            return self._no_detection()

        box = results.boxes[0]
        class_id   = int(box.cls[0])
        confidence = float(box.conf[0])
        damage_type = CLASS_MAP.get(class_id, "Unknown")
        severity = SEVERITY_RULES.get(damage_type, lambda c: "Medium")(confidence)

        return self._build_result(damage_type, confidence, severity, box.xyxy[0].tolist())

    def _simulate(self, image: np.ndarray) -> dict:
        """Simulation when YOLO weights not available."""
        rng = np.random.default_rng(int(image.mean()) % 1000)
        damage_type = rng.choice(list(CLASS_MAP.values()))
        confidence  = float(rng.uniform(0.82, 0.97))
        severity = SEVERITY_RULES.get(damage_type, lambda c: "Medium")(confidence)
        h, w = image.shape[:2]
        bbox = [w*0.2, h*0.25, w*0.75, h*0.75]
        return self._build_result(damage_type, confidence, severity, bbox)

    def _build_result(self, damage_type, confidence, severity, bbox):
        return {
            "damage_type":    damage_type,
            "confidence":     round(confidence * 100, 1),
            "severity":       severity,
            "urgency":        URGENCY[severity],
            "bounding_box":   [round(v, 1) for v in bbox],
            "description":    f"{damage_type} detected with {round(confidence*100)}% confidence",
            "recommendations": RECOMMENDATIONS.get(damage_type, ["Inspect site and file report"]),
        }

    def _no_detection(self):
        return {
            "damage_type": "None", "confidence": 0, "severity": "Low",
            "urgency": "No action required", "bounding_box": [],
            "description": "No damage detected in image",
            "recommendations": ["No action required"],
        }
