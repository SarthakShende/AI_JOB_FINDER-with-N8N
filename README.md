
D:\job-finder-ai\README.md
# 🚀 JobFinder AI – Full Stack Job Recommendation Platform

JobFinder AI is a **full-stack, AI-assisted job recommendation system** that matches users with relevant jobs based on their skills and experience.

The system uses:
- **Firebase Google Authentication** for secure login
- **FastAPI (Python)** for backend APIs
- **PostgreSQL** for data storage
- **n8n** as a workflow-based AI / intelligence engine
- **HTML, CSS, Vanilla JavaScript** for a modern frontend UI
- **Docker** for local development (Postgres + n8n)

The project is designed **local-first**, then easily deployable to cloud platforms like Railway.

---

## 🧠 System Architecture

```

Browser (Frontend)
|
|  Firebase Google Login (ID Token)
|
FastAPI Backend (Python)
|
|  REST API
|
PostgreSQL  ←→  n8n Workflow Engine
|
|  Skill Scoring + Job Matching Logic
|
Ranked Job Results

```

---

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3 (modern UI, glassmorphism)
- Vanilla JavaScript (ES6)
- Firebase Authentication (Google Sign-In)

### Backend
- Python 3.9+
- FastAPI
- Firebase Admin SDK
- SQLAlchemy
- PostgreSQL

### Workflow / AI
- n8n (rule-based + workflow intelligence)

### DevOps
- Docker
- Docker Compose
- WSL (Windows Subsystem for Linux)

---

## 📁 Project Structure

```

job-finder-ai/
│
├── backend/
│   ├── main.py              # FastAPI entry point
│   ├── auth.py              # Firebase token verification
│   ├── database.py          # PostgreSQL connection
│   ├── models.py            # Database models
│   ├── crud.py              # DB operations
│   └── n8n_client.py        # n8n webhook client
│
├── frontend/
│   ├── index.html           # Login page
│   ├── dashboard.html       # Skill input page
│   ├── results.html         # Job results page
│   │
│   └── assets/
│       ├── css/
│       │   └── style.css
│       └── js/
│           ├── firebase.js
│           ├── auth.js
│           ├── dashboard.js
│           └── results.js
│
├── docker-compose.yml       # PostgreSQL + n8n services
├── requirements.txt
├── firebase_key.json        # Firebase service account key (DO NOT COMMIT)
└── README.md

````

---

## 🔐 Authentication Flow (Firebase)

1. User clicks **Login with Google**
2. Firebase popup authenticates user
3. Frontend receives **ID Token**
4. Token is sent to backend in `Authorization` header
5. Backend verifies token using Firebase Admin SDK
6. User is created (if new) in PostgreSQL

---

## 🤖 Job Matching Logic (n8n)

- n8n receives:
  - User skills
  - User experience
- Workflow calculates:
  - Skill match percentage
  - Experience relevance
- Returns ranked job list

This approach is **AI-assisted via workflow automation**, not fake ML claims.

---

## ▶️ Local Setup Instructions

### 1️⃣ Prerequisites
- Docker Desktop
- Python 3.9+
- Node.js (optional, only for Firebase SDK CDN)
- Firebase project with Google Auth enabled

---

### 2️⃣ Start PostgreSQL + n8n (Docker)

From project root:

```bash
docker compose up -d
````

Services:

* PostgreSQL → `localhost:5432`
* n8n UI → `http://localhost:5678`

---

### 3️⃣ Configure Firebase

1. Create Firebase project
2. Enable **Google Authentication**
3. Generate **Service Account Key**
4. Save it as:

```
firebase_key.json
```

⚠️ Never commit this file.

---

### 4️⃣ Install Backend Dependencies

```bash
pip install -r requirements.txt
```

---

### 5️⃣ Run Backend

```bash
uvicorn backend.main:app --reload
```

Backend runs at:

```
http://localhost:8000
```

---

### 6️⃣ Create n8n Workflow

1. Open `http://localhost:5678`
2. Login (admin / admin123)
3. Create workflow:

   * Webhook (POST `/job-match`)
   * Function node (job matching logic)
   * Respond to Webhook
4. Activate workflow

---

### 7️⃣ Access Frontend

Open in browser:

```
http://localhost:8000
```

Flow:

* Login → Dashboard → Enter skills → Job results

---

## 🧪 Example API Request

**POST** `/api/find-jobs`

Headers:

```
Authorization: Bearer <firebase_id_token>
Content-Type: application/json
```

Body:

```json
{
  "skills": ["Python", "AI"],
  "experience": 2
}
```

---

## 🔒 Security Notes

* `firebase_key.json` must stay private
* n8n UI protected with basic auth
* Backend validates all Firebase tokens
* No credentials stored in frontend

---

## 🚀 Deployment (Future)

This project is ready for deployment on:

* Railway (Backend + PostgreSQL + n8n)
* Firebase Auth (already cloud-based)

Local URLs can be replaced with hosted URLs without code changes.

---

## 🧠 Project Explanation (Viva / Interview Safe)

> “JobFinder AI is a workflow-driven job recommendation platform that uses Firebase for authentication, FastAPI for backend APIs, PostgreSQL for persistence, and n8n to implement intelligent job-matching logic based on skills and experience.”

---

## 📌 Author

**Sarthak Kumar**
AI / Full-Stack Project – JobFinder AI

---

## ✅ Status

✔ Fully working locally
✔ Clean architecture
✔ Secure authentication
✔ Cloud-ready

---

```

---

If you want, next I can:
1️⃣ Add **screenshots section**  
2️⃣ Write **project abstract** (for college submission)  
3️⃣ Create **deployment README**  
4️⃣ Add **API documentation**  
5️⃣ Make **ER diagram + architecture diagram**

Just tell me 👍
```
