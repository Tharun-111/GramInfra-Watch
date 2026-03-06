"""
YOLOv8 Training Script for Infrastructure Damage Detection

Dataset structure required:
  dataset/
    images/
      train/    *.jpg
      val/      *.jpg
    labels/
      train/    *.txt  (YOLO format)
      val/      *.txt
    data.yaml

Classes:
  0: pothole
  1: road_crack
  2: structural_damage
  3: water_leak
  4: surface_wear
"""

from ultralytics import YOLO


def train():
    # Load pretrained YOLOv8 base model
    model = YOLO("yolov8n.pt")

    results = model.train(
        data="dataset/data.yaml",
        epochs=100,
        imgsz=640,
        batch=16,
        name="infrawatch_v1",
        patience=20,
        save=True,
        project="runs/detect",
        device=0,           # GPU; use 'cpu' if no GPU
        workers=4,
        lr0=0.01,
        augment=True,
    )

    print(f"Training complete. Best weights: {results.save_dir}/weights/best.pt")
    print("Copy best.pt to ai-service/models/weights/best.pt")


if __name__ == "__main__":
    train()
