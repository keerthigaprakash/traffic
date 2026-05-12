# TRVIS Backend - Traffic Rule Violation Intelligence System

This is the backend system for the TRVIS project, built with Node.js, Express, and PostgreSQL.

## Features

- **JWT Authentication**: Secure login and registration with role-based access.
- **Violation Tracking**: Store and manage traffic violations detected by AI.
- **Driver Behavior Scoring**: Automatically track and score driver performance based on violations.
- **Real-time Alerts**: Integration with Firebase for push notifications.
- **Dashboard Analytics**: Real-time stats and heatmap data for traffic management.
- **AI Integration**: REST API endpoint ready for YOLO/OpenCV data.

## Tech Stack

- **Node.js & Express**: API framework
- **PostgreSQL**: Relational database
- **Sequelize**: ORM for database management
- **JWT**: Secure authentication
- **Express Validator**: Input validation
- **Firebase Admin**: Push notifications

## Getting Started

1. **Install Dependencies**:
   ```bash
   cd backend
   npm install
   ```

2. **Configure Environment**:
   Update `.env` with your PostgreSQL and Firebase credentials.

3. **Database Setup**:
   Ensure PostgreSQL is running and the database `trvis_db` exists.
   The models will auto-sync on first run.

4. **Run Server**:
   ```bash
   npm run dev
   ```

## API Documentation

### Auth
- `POST /api/v1/auth/register` - Register a new user
- `POST /api/v1/auth/login` - Login and receive JWT

### Violations
- `POST /api/v1/violations` - Submit a new violation (Used by AI script)
- `GET /api/v1/violations` - Fetch all violations (Admin/Police only)

### Dashboard
- `GET /api/v1/dashboard/stats` - Overall statistics
- `GET /api/v1/dashboard/heatmap` - Location-based violation intensity

## Python Integration

A sample script is provided in `backend/python/detect_sample.py`. This script simulates YOLO detection data being sent to the backend.

```bash
python backend/python/detect_sample.py
```
