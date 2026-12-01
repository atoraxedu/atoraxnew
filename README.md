# Atorax Full-Stack Platform

Separate **Frontend (`atorax-react/`)** and **Backend (`backend/`)** folders connected via `.env` files.

---

## Folder Structure

```
new/
├── frontend/                  # Frontend (React + Vite on default port 5173)
│   ├── .env                   # VITE_API_URL=http://localhost:5000, VITE_PORT=5173
│   ├── package.json
│   ├── public/
│   └── src/
│       ├── App.jsx            # Redesigned UI + LegacyPortalApp fallback
│       ├── LegacyPortalApp.jsx# Admin, BDA (AdvTeam), Operation, HR, PC, Interviewer, LMS
│       ├── API.jsx            # Reads VITE_API_URL from .env
│       ├── axiosConfig.jsx    # Auth token & 401 session handling
│       ├── pages/             # Redesigned public UI pages
│       └── page/, Admin/, AdvTeam/, Operation/, HR/, User/, new_user/
└── backend/                   # Backend (Node.js + Express + MongoDB on port 5000)
    ├── .env                   # PORT=5000, FRONTEND_URL=http://localhost:5173, DB_NAME, etc.
    ├── server.js
    ├── package.json
    ├── config/
    ├── models/
    ├── routes/
    ├── controllers/
    └── services/
```

---

## Environment Configuration (`.env`)

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:5000
VITE_PORT=5173
VITE_RAZORPAY_KEY_ID=
```

### Backend (`backend/.env`)
```env
PORT=5000
FRONTEND_URL=http://localhost:5173
```

---

## Running Locally

### 1. Start Backend (`http://localhost:5000`)
```bash
cd backend
npm install
npm start
```

### 2. Start Frontend (`http://localhost:5173`)
```bash
cd frontend
npm install --legacy-peer-deps
npm run dev
```

---

## Key URLs
- **Frontend**: `http://localhost:5173/`
- **Backend Health**: `http://localhost:5000/api/health`
- **Student Login**: `http://localhost:5173/Login`
- **Admin Login**: `http://localhost:5173/AdminLogin`
- **BDA / AdvTeam Login**: `http://localhost:5173/AdvTeamLogin`
- **Operation Login**: `http://localhost:5173/OperationLogin`
- **HR Login**: `http://localhost:5173/hrlogin`
