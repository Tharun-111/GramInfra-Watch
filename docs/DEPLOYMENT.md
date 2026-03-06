# Deployment Guide

## Production with Docker Compose

```bash
# 1. Clone
git clone https://github.com/YOUR_USERNAME/infrawatch-ai.git
cd infrawatch-ai

# 2. Set production secrets
cp backend/.env.example backend/.env
# Edit backend/.env — change JWT_SECRET

# 3. Build & start
docker-compose up --build -d

# 4. Seed initial data
docker exec infrawatch-backend node src/config/seed.js
```

## Accessing the App
- Frontend: http://your-server:5173
- API: http://your-server:3001
- AI Service: http://your-server:8000/docs

## Environment Checklist
- [ ] JWT_SECRET changed from default
- [ ] MONGO_URI pointing to production MongoDB
- [ ] FRONTEND_URL set to your domain
- [ ] YOLO weights file placed at ai-service/models/weights/best.pt
