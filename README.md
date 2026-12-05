# Nuxt × Django Portfolio

**English** | [日本語](README.ja.md)

Site: https://nuxt-django-portfolio.vercel.app

| Top page | Latest projects |
|---|---|
| ![Top page](docs/screenshot-home.png) | ![Latest projects](docs/screenshot-works.png) |

A portfolio site with a Nuxt 4 (TypeScript) frontend and a Django REST Framework API.
Projects and skills are managed in the Django admin, and the site lists them with keyword search and skill filters.
When `API_BASE_URL` is not set, or the API cannot be reached, the site shows the fixed data in `frontend/app/data/projects.ts` instead, so the frontend also runs on its own.
The frontend and backend live together in this repository under `frontend/` and `backend/`.

| | Stack |
|---|---|
| frontend | Nuxt 4 (SSR) / Vue 3.5 / TypeScript / @nuxt/fonts |
| backend | Python 3.15 (uv) / Django 6 / Django REST Framework / djoser (token auth) / django-summernote / PostgreSQL |
| Deployment | Vercel (frontend) / gunicorn (backend) |

## Pages (frontend)

| Path | Content |
|---|---|
| `/` | Profile and the newest projects |
| `/projects` | Project list with keyword search and skill filters |
| `/projects/[id]` | Project detail: stack, description, site and GitHub links. With the API it also shows the frontend / backend stack and the body text. The ID is the Django ID (a number), or a slug for the fixed data |

## API (backend)

| Method | Path | Description |
|---|---|---|
| GET | `/api/v1/projects/?query=...&skills=1,2` | Projects filtered by title keyword and skill IDs |
| GET | `/api/v1/projects/newest/` | Newest 5 projects |
| GET | `/api/v1/projects/skills/` | Skill list |
| GET | `/api/v1/projects/{id}/` | Project detail |

Projects (title, description, images, demo and GitHub links, stack, rich-text content) and skills are edited in the Django admin with Summernote.

## Getting started

### backend

Requires [uv](https://docs.astral.sh/uv/). uv installs the Python version in `.python-version` (3.15) and the packages from `uv.lock`.
Create a PostgreSQL database (for local development, e.g. `docker run -d --name portfolio-postgres -e POSTGRES_PASSWORD=... -e POSTGRES_DB=portfolio -p 127.0.0.1:5432:5432 -v portfolio-pgdata:/var/lib/postgresql/data postgres:17`), then copy `backend/.env.example` to `backend/.env` and fill in the values. When you deploy, add the domain to `ALLOWED_HOSTS` and `CSRF_TRUSTED_ORIGINS`.

```bash
cd backend
uv sync
uv run python manage.py migrate
uv run python manage.py superuser   # creates the admin user from SUPERUSER_* in .env
uv run python manage.py seed_projects   # optional: loads the same projects as the frontend's fixed data (images go to media/)
uv run python manage.py runserver   # http://127.0.0.1:8000
```

In production, run `uv run python manage.py collectstatic --noinput` and start it with `uv run gunicorn portfolio_pj.wsgi`.
If your host needs a `requirements.txt`, generate one with `uv export --no-hashes --format requirements-txt > requirements.txt`.

Add skills and projects at `http://127.0.0.1:8000/admin/`. `seed_projects` leaves the body text (content) empty, so write it there.

### frontend

```bash
cd frontend
echo "API_BASE_URL=http://127.0.0.1:8000" > .env   # optional: without it, the fixed data is shown
yarn install
yarn dev   # http://localhost:3000
```

The fixed data (used when the API is unavailable) is in `frontend/app/data/projects.ts`, and its screenshots are in `frontend/public/works/`.

## Deployment

| | Settings |
|---|---|
| frontend (Vercel) | Root Directory `frontend`. Set `API_BASE_URL` to the backend URL. It is read at build time, so redeploy after you change it |
| backend | Run with gunicorn on any host that has Python and PostgreSQL. Add the frontend-facing domain to `ALLOWED_HOSTS` and `CSRF_TRUSTED_ORIGINS` in `.env` |

## History

This project started as separate `-Frontend` / `-Backend` repositories tied together with git submodules.
They were merged with `git subtree`, so the commit history from that period is preserved here.
