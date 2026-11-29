# Nuxt × Django Portfolio

**English** | [日本語](README.ja.md)

| Top page | Projects filtered by "Django" |
|---|---|
| ![Top page](docs/screenshot-home.png) | ![Projects filtered by Django](docs/screenshot-projects-django.png) |

A portfolio site with a Nuxt 3 (TypeScript, Tailwind CSS) frontend and a Django REST Framework API.
Projects and skills are managed in the Django admin, and the site lists them with keyword search and skill filters.
The frontend and backend live together in this repository under `frontend/` and `backend/`.

| | Stack |
|---|---|
| frontend | Nuxt 3 (SSR) / Vue 3 / TypeScript / Tailwind CSS / Nuxt Image / axios |
| backend | Django 5 / Django REST Framework / djoser (token auth) / django-summernote / PostgreSQL |
| Deployment | Vercel (frontend) / gunicorn (backend) |

## Pages (frontend)

| Path | Content |
|---|---|
| `/` | Profile and the newest projects |
| `/projects` | Project list with keyword search and skill filters |
| `/projects/[id]` | Project detail: frontend / backend stack, description, demo and GitHub links |

## API (backend)

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/projects/?query=...&skills=1,2` | Projects filtered by title keyword and skill IDs |
| GET | `/api/v1/projects/newest/` | Newest projects |
| GET | `/api/v1/projects/skills/` | Skill list |
| GET | `/api/v1/projects/{id}/` | Project detail |

Projects (title, description, images, demo and GitHub links, stack, rich-text content) and skills are edited in the Django admin with Summernote.

## Getting started

### backend

Create a PostgreSQL database, then copy `backend/.env.example` to `backend/.env` and fill in the values.

```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py superuser   # creates the admin user from SUPERUSER_* in .env
python manage.py runserver   # http://127.0.0.1:8000
```

Add skills and projects at `http://127.0.0.1:8000/admin/`.

### frontend

```bash
cd frontend
echo "API_BASE_URL=http://127.0.0.1:8000" > .env
yarn install
yarn dev   # http://localhost:3000
```

## History

This project started as separate `-Frontend` / `-Backend` repositories tied together with git submodules.
They were merged with `git subtree`, so the commit history from that period is preserved here.
