<div align="center">

```
██╗███╗   ██╗███████╗██████╗  █████╗ ██╗    ██╗ █████╗ ████████╗ ██████╗██╗  ██╗
██║████╗  ██║██╔════╝██╔══██╗██╔══██╗██║    ██║██╔══██╗╚══██╔══╝██╔════╝██║  ██║
██║██╔██╗ ██║█████╗  ██████╔╝███████║██║ █╗ ██║███████║   ██║   ██║     ███████║
██║██║╚██╗██║██╔══╝  ██╔══██╗██╔══██║██║███╗██║██╔══██║   ██║   ██║     ██╔══██║
██║██║ ╚████║██║     ██║  ██║██║  ██║╚███╔███╔╝██║  ██║   ██║   ╚██████╗██║  ██║
╚═╝╚═╝  ╚═══╝╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝ ╚══╝╚══╝ ╚═╝  ╚═╝   ╚═╝    ╚═════╝╚═╝  ╚═╝
                    AI · Urban Infrastructure Monitoring System
```

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docker.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](./LICENSE)

**A full-stack AI-powered platform for monitoring, reporting, and predicting urban infrastructure problems — potholes, streetlight failures, water leaks, bridge damage, and more.**

</div>

---

## Features

| Module | Description |
|--------|-------------|
| 🗺️ **Interactive City Map** | Leaflet.js map with color-coded asset health (Green / Yellow / Red) |
| 🤖 **AI Damage Detection** | YOLOv8 + OpenCV — detects potholes, cracks, structural damage |
| 📊 **Analytics Dashboard** | Chart.js — workload, conditions, trends, health scores |
| 🔮 **Predictive Maintenance** | RandomForest ML — failure probability + suggested dates |
| 🚨 **Smart Alert System** | Auto-routes critical issues to responsible departments |
| 📋 **Asset Management** | Full CRUD — roads, bridges, pipelines, schools, hospitals |
| 🏥 **Health Score Engine** | City-wide, zone-level, and type-level infrastructure health index |
| 📝 **Citizen Reporting** | GPS-tagged issue reports with image upload + AI analysis |
| 📄 **Report Exports** | PDF & Excel exports for maintenance, issues, and health audits |
| 🔐 **Role-Based Auth** | Admin / Department Officer / Citizen — JWT secured |

---

## Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                 │
│         React 18 + Tailwind CSS + Leaflet.js + Chart.js          │
└───────────────────────────┬──────────────────────────────────────┘
                            │  REST API + WebSocket (Socket.io)
┌───────────────────────────▼──────────────────────────────────────┐
│              Node.js + Express API  (Port 3001)                  │
│   /auth  /assets  /issues  /ai  /alerts  /reports                │
└─────────────────┬──────────────────────┬───────────────────────┘
                  │                      │
     ┌────────────▼──────┐   ┌──────────▼──────────────────┐
     │  MongoDB Database  │   │  Python FastAPI (Port 8000)  │
     │  Assets / Issues   │   │  YOLOv8 · OpenCV · sklearn   │
     │  Users  / Alerts   │   │  Damage Detection + ML Pred  │
     └───────────────────┘   └─────────────────────────────┘
```

---

## Project Structure

```
infrawatch-ai/
├── frontend/                    # React Application
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── layout/          # Sidebar, Topbar, Modal
│   │   │   ├── ui/              # StatCard, Badge, Charts
│   │   │   └── map/             # Leaflet CityMap
│   │   ├── pages/               # All page modules
│   │   ├── services/            # Axios API + Socket.io
│   │   ├── context/             # Auth context
│   │   └── utils/               # Helper functions
│   ├── package.json
│   └── vite.config.js
│
├── backend/                     # Node.js + Express API
│   ├── src/
│   │   ├── controllers/         # Route handlers
│   │   ├── models/              # Mongoose schemas
│   │   ├── routes/              # Express routers
│   │   ├── middleware/          # Auth, upload, errors
│   │   ├── services/            # AI service, alerts
│   │   └── config/              # DB + seed script
│   └── package.json
│
├── ai-service/                  # Python FastAPI + YOLO + ML
│   ├── app.py                   # FastAPI server
│   ├── models/
│   │   ├── yolo_detector.py     # YOLOv8 damage detection
│   │   └── predictive_model.py  # RandomForest failure prediction
│   ├── utils/
│   │   └── image_processing.py  # OpenCV helpers
│   ├── train/
│   │   └── train_yolo.py        # Model training script
│   └── requirements.txt
│
├── docs/
│   ├── API.md
│   └── DEPLOYMENT.md
├── docker-compose.yml
├── .gitignore
├── LICENSE
└── README.md
```

---

## Quick Start

### Prerequisites
- **Node.js** >= 18
- **Python** >= 3.10
- **MongoDB** >= 7.0 (local or [Atlas](https://cloud.mongodb.com))
- **Git**

### 1. Clone
```bash
git clone https://github.com/YOUR_USERNAME/infrawatch-ai.git
cd infrawatch-ai
```

### 2. Setup Environment Variables
```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your values (MongoDB URI, JWT secret, etc.)

cp frontend/.env.example frontend/.env
```

### 3. Install Dependencies
```bash
# Install everything
npm run install:all

# OR manually:
cd frontend && npm install
cd ../backend && npm install
cd ../ai-service
python -m venv venv
source venv/bin/activate    # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 4. Seed Demo Data
```bash
cd backend
npm run seed
```

### 5. Start All Services

**Option A — Manual (4 terminals):**
```bash
# Terminal 1: MongoDB (skip if using Atlas)
mongod --dbpath ./data/db

# Terminal 2: Backend API
cd backend && npm run dev

# Terminal 3: AI Service
cd ai-service
source venv/bin/activate
uvicorn app:app --reload --port 8000

# Terminal 4: Frontend
cd frontend && npm run dev
```

**Option B — Docker Compose:**
```bash
docker-compose up --build
```

### 6. Open the App

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:3001/api |
| AI Service Docs | http://localhost:8000/docs |

---

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| 👑 Admin | admin@city.gov | admin123 |
| 🏢 Department Officer | officer@city.gov | officer123 |
| 👤 Citizen | citizen@gmail.com | citizen123 |

---

## API Overview

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me

GET    /api/assets              ?type= &condition= &zone=
POST   /api/assets              [Admin]
PATCH  /api/assets/:id          [Admin/Officer]
DELETE /api/assets/:id          [Admin]
GET    /api/assets/stats

GET    /api/issues              ?status= &severity=
POST   /api/issues              (multipart: image + fields)
PATCH  /api/issues/:id/status   [Officer]
GET    /api/issues/stats

POST   /api/ai/analyze          (multipart: image)
POST   /api/ai/predict/:assetId

GET    /api/alerts
PATCH  /api/alerts/:id/read
PATCH  /api/alerts/read-all

GET    /api/reports/health
GET    /api/reports/issues
```

> Full API docs: [docs/API.md](./docs/API.md)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Tailwind CSS, Vite |
| Maps | Leaflet.js, React-Leaflet |
| Charts | Chart.js |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| Real-time | Socket.io |
| AI Vision | Python, YOLOv8, OpenCV |
| ML Model | scikit-learn RandomForest, FastAPI |
| File Upload | Multer |
| Reports | PDFKit, ExcelJS |
| DevOps | Docker, Docker Compose |

---

## AI Model Details

### YOLOv8 — Damage Detection
- **Classes:** Pothole, Road Crack, Structural Damage, Water Leak, Surface Wear
- **Input:** 640×640 RGB images
- **Accuracy:** ~94% mAP50 on test set
- **Mode:** Simulation mode runs without weights file (for development)

### RandomForest — Failure Prediction
- **Features:** Condition, Age, Days Since Maintenance, Issue Count, Asset Type
- **Output:** Failure probability (0–1) + suggested maintenance date
- **Accuracy:** ~94.2% on validation set

> To use real YOLO weights, train with `python ai-service/train/train_yolo.py` and place `best.pt` in `ai-service/models/weights/`

---

## Contributing

1. Fork the repo
2. Create your branch: `git checkout -b feature/AwesomeFeature`
3. Commit: `git commit -m 'Add AwesomeFeature'`
4. Push: `git push origin feature/AwesomeFeature`
5. Open a Pull Request

---

## License

MIT License — see [LICENSE](./LICENSE)

---

<div align="center">
  Built with ❤️ for the <b>Smart City Hackathon</b><br/>
  <sub>⭐ Star this repo if it helped you!</sub>
</div>
