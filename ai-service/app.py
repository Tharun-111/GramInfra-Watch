from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import numpy as np
import io
from PIL import Image
from models.yolo_detector import YOLODetector
from models.predictive_model import PredictiveModel

app = FastAPI(
    title="GramInfra Watch experimental rural model service",
    description="Experimental vision and synthetic maintenance model; not validated for real-world decisions",
    version="1.0.0"
)

app.add_middleware(CORSMiddleware, allow_origins=["*"],
    allow_methods=["*"], allow_headers=["*"])

detector  = YOLODetector()
predictor = PredictiveModel()


@app.post("/detect", summary="Analyze image for infrastructure damage")
async def detect_damage(file: UploadFile = File(...)):
    """
    Upload an infrastructure image to detect damage using YOLOv8 + OpenCV.
    Returns damage type, severity, confidence, urgency, and recommendations.
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(400, "Only image files accepted")

    contents = await file.read()
    img_array = np.frombuffer(contents, np.uint8)

    import cv2
    img = cv2.imdecode(img_array, cv2.IMREAD_COLOR)
    if img is None:
        raise HTTPException(400, "Could not decode image")

    result = detector.detect(img)
    return result


@app.post("/predict-failure", summary="Predict infrastructure failure probability")
async def predict_failure(asset_data: dict):
    """
    Predict failure probability using RandomForest ML model.
    Input: condition, type, age, lastMaintenance, issueCount
    """
    probability = predictor.predict(asset_data)
    return {
        "failure_probability": probability,
        "mode": "synthetic-demo-not-calibrated",
        "risk_level": "High" if probability > 0.7 else "Medium" if probability > 0.4 else "Low",
        "suggested_maintenance_date": predictor.suggest_date(asset_data, probability),
        "feature_importance": predictor.get_feature_importance(),
    }


@app.get("/health", summary="Service health check")
def health():
    return {"status": "ok", "model": "YOLOv8" if detector.model is not None else "unavailable", "ml": "RandomForest"}


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True)
