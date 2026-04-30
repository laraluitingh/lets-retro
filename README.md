# lets-retro

A retrospective board application with a **Django** REST API backend and a **React** (Vite) frontend.

## Project structure

```
lets-retro/
├── backend/          # Django project
│   ├── api/          # REST API app (health check, future retro endpoints)
│   ├── config/       # Django settings, URLs, WSGI/ASGI
│   ├── manage.py
│   └── requirements.txt
└── frontend/         # React + Vite app
    ├── src/
    │   ├── App.jsx   # Retro board UI
    │   └── main.jsx
    ├── package.json
    └── vite.config.js
```

## Getting started

### Backend

```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

The API is available at `http://localhost:8000/api/`.

| Endpoint        | Method | Description           |
|-----------------|--------|-----------------------|
| `/api/health/`  | GET    | Health check          |

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app is available at `http://localhost:5173/`. The Vite dev server proxies
`/api/*` requests to the Django backend on port `8000`, so both services need
to be running during development.

### Running tests

**Backend:**
```bash
cd backend
python manage.py test
```

**Frontend:**
```bash
cd frontend
npm run lint
```
